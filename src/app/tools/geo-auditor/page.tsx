import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GeoAuditorClient from "@/components/GeoAuditorClient";
import { JsonLd } from "@/components/SiteChrome";
import { PERSON, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Free AI Crawler Retrievability & Googlebot 2 MB HTML Limit Auditor",
  description:
    "Test any public URL in 3 seconds: check uncompressed HTML size against Googlebot's 2 MB cap, raw-HTML retrievability for non-JS AI bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot), JSON-LD entities, and RFC 9309 robots.txt rules.",
  alternates: { canonical: "/tools/geo-auditor" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/tools/geo-auditor`,
    title: "Free AI Crawler Retrievability & Googlebot 2 MB HTML Limit Auditor",
    description:
      "Deterministic 1-click audit checking uncompressed HTML against Googlebot's 2 MB cap, non-JS AI bot visibility, JSON-LD entities, and RFC 9309 robots.txt across 11 crawlers.",
  },
};

export default async function GeoAuditorPage({
  searchParams,
}: {
  searchParams: Promise<{ url?: string }>;
}) {
  const params = await searchParams;

  const toolSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "AI Crawler Retrievability & 2 MB HTML Limit Auditor",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        url: `${SITE_URL}/tools/geo-auditor`,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author: { "@type": "Person", name: PERSON.name, url: SITE_URL },
        description:
          "Deterministic technical SEO & GEO audit tool checking uncompressed HTML size against Googlebot's 2 MB limit, raw-HTML visibility for non-JS AI search crawlers, JSON-LD extraction, and RFC 9309 robots.txt policies.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "AI Crawler & 2 MB HTML Auditor",
            item: `${SITE_URL}/tools/geo-auditor`,
          },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <JsonLd data={toolSchema} />

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0066cc] hover:text-[#004c99] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Portfolio
      </Link>

      <header className="mt-5 max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#59626c]">
          Live Technical SEO &amp; GEO Diagnostic Tool
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-[#111315] sm:text-4xl">
          AI Crawler Retrievability &amp; Googlebot 2 MB HTML Limit Auditor
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#475059] sm:text-base">
          Paste any public URL to inspect what non-JavaScript AI search bots (
          <code>OAI-SearchBot</code>, <code>Claude-SearchBot</code>, <code>PerplexityBot</code>)
          actually see in raw initial HTML, check uncompressed size against Googlebot&apos;s 2 MB
          HTML cutoff, validate JSON-LD entities, and test RFC 9309 <code>robots.txt</code>{" "}
          governance across 11 AI crawlers.
        </p>
      </header>

      <GeoAuditorClient initialUrl={params.url} />

      {/* SERVER-RENDERED TECHNICAL METHODOLOGY (For both humans & search crawlers) */}
      <section className="mt-14 grid gap-6 border-t border-[#e4e1d9] pt-10 md:grid-cols-3">
        <div>
          <h2 className="font-[family-name:var(--font-jakarta)] text-sm font-bold text-[#111315]">
            1. Googlebot 2 MB HTML Cap
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#475059]">
            Googlebot fetches up to 2 MB of uncompressed HTML per document. Heavy inline hydration
            payloads or inline SVGs can push pricing, links, or JSON-LD past the cutoff—silently
            dropping them from indexation.
          </p>
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-jakarta)] text-sm font-bold text-[#111315]">
            2. Non-JS AI Bot Retrievability
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#475059]">
            Unlike Googlebot, live AI search crawlers (ChatGPT Search, Claude, Perplexity) read raw
            initial HTML without executing client-side JavaScript. Empty headings or SPA shells
            erase your commercial answer blocks from AI citations.
          </p>
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-jakarta)] text-sm font-bold text-[#111315]">
            3. RFC 9309 Search vs. Training Split
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#475059]">
            Evaluates exact RFC 9309 precedence (specific agent overrides wildcard, longest path
            wins, Allow beats Disallow on ties) so teams can optionally block training scrapers
            without accidentally cutting off AI Search citations.
          </p>
        </div>
      </section>
    </div>
  );
}
