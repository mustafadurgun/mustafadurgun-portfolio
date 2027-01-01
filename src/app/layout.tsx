import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Footer, JsonLd, Navbar } from "@/components/SiteChrome";
import { PERSON, SITE_URL } from "@/lib/site-config";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: true,
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-jakarta",
  display: "swap",
  adjustFontFallback: true,
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "optional",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#111315" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mustafa Durgun | Technical SEO, GEO & AI-Native Growth Marketer",
    template: "%s | Mustafa Durgun",
  },
  description:
    "Portfolio of Mustafa Durgun — Technical SEO & GEO Specialist and Growth Marketer. $200K+ Meta Ads spend (-21.3% CPA), Next.js SSR & JSON-LD builds, 25 Technical SEO/GEO benchmarks, and a live AI Crawler & 2 MB HTML Limit Auditor.",
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest?v=7",
  icons: {
    icon: [
      { url: "/favicon-96.png?v=7", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png?v=7", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico?v=7", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon.svg?v=7", type: "image/svg+xml", sizes: "any" },
    ],
    shortcut: [{ url: "/favicon.ico?v=7", type: "image/x-icon" }],
  },
  openGraph: {
    type: "website",
    siteName: "Mustafa Durgun",
    title: "Mustafa Durgun | Technical SEO, GEO & AI-Native Growth Marketer",
    description:
      "$200K+ Meta Ads performance track record, production Next.js SSR & JSON-LD builds, SEAR case studies, 25 technical benchmarks, and a live 1-click AI Crawler & 2 MB HTML Auditor.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mustafa Durgun | Technical SEO, GEO & AI-Native Growth Marketer",
    description:
      "Technical SEO/GEO, $200K+ Meta Ads growth systems, Next.js App Router SSR builds, 25 technical benchmarks, and a free live GEO auditor.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  const personAndSiteSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PERSON.name,
        jobTitle: "Technical SEO & GEO Specialist | Growth Marketer",
        url: SITE_URL,
        email: `mailto:${PERSON.email}`,
        sameAs: [PERSON.linkedin, PERSON.github, PERSON.liveClientBuild],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Izmir",
          addressCountry: "TR",
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: "EF SET English Certificate 63/100 (C1 Advanced)",
          credentialCategory: "certificate",
          url: PERSON.efSetCertUrl,
          recognizedBy: {
            "@type": "Organization",
            name: "EF SET",
            url: "https://www.efset.org/",
          },
        },
        knowsAbout: [
          "Technical SEO",
          "Generative Engine Optimization (GEO)",
          "Answer Engine Optimization (AEO)",
          "Next.js App Router SSR",
          "JSON-LD Structured Data",
          "Meta Ads Performance Marketing",
          "Conversion Rate Optimization (CRO)",
          "Google Search Console",
          "Google Analytics 4",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Mustafa Durgun Portfolio",
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en",
      },
    ],
  };

  const speculationRules = {
    prerender: [
      {
        where: {
          and: [
            { href_matches: "/*" },
            { not: { href_matches: "/api/*" } },
            { not: { href_matches: "/cv/*" } },
            { not: { href_matches: "/*.pdf" } },
            { not: { selector_matches: "[download]" } },
            { not: { selector_matches: "[target='_blank']" } },
          ],
        },
        eagerness: "moderate",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${mono.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <JsonLd data={personAndSiteSchema} />
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(speculationRules) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#111315] focus:px-4 py-2.5 text-xs font-semibold text-[#faf9f6] shadow-md"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="lazyOnload"
            />
            <Script id="ga4-init" strategy="lazyOnload">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
