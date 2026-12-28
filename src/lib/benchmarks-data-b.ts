import type { BenchmarkEntry } from "./benchmarks-types.ts";

export const BENCHMARKS_PART_B: BenchmarkEntry[] = [
  // =========================================================================
  // CLUSTER 4: Structured Data, Entities & International SEO (5 pages)
  // =========================================================================
  {
    slug: "json-ld-graph-entity-disambiguation",
    clusterId: "schema-international",
    title: "JSON-LD @graph Linking & Brand Entity Disambiguation",
    metaDescription:
      "Connect Organization, Person, WebSite, Service, and Article entities with stable @id URIs and disambiguatingDescription to prevent brand confusion.",
    badge: "JSON-LD @graph",
    riskLevel: "High",
    primaryMetric: "Unified @id Graph · 0 Schema Errors",
    directAnswer:
      "Disconnected JSON-LD snippets force search engines and LLMs to guess how a page's author, publisher, service, and brand relate. Consolidating structured data into a unified @graph with persistent @id anchors, sameAs profiles, and disambiguatingDescription eliminates brand-name collisions and establishes clear entity provenance.",
    failureModes: [
      "Using @type: Product on non-ecommerce catalog or service items without price offers triggers critical Search Console 'Either offers, review, or aggregateRating should be specified' errors.",
      "Emitting three separate Organization objects across layout and page templates without shared @id references fragments entity signals.",
      "Omitting disambiguatingDescription on brands whose names overlap with another industry (for example, 'Karavan Yapi' bathroom renovation vs. camping trailers) lets AI answers hallucinate the wrong category.",
    ],
    diagnosticChecklist: [
      {
        signal: "Persistent @id Anchors",
        target: "Canonical URIs like /#organization, /#person, /#website",
        verification: "Inspect @graph cross-references in Rich Results Test",
      },
      {
        signal: "Accurate Entity Types",
        target: "Use Service/Thing/DigitalDocument for non-priced catalog items",
        verification: "Zero Merchant/Product critical errors in GSC",
      },
      {
        signal: "Disambiguation & sameAs",
        target: "Verified LinkedIn, GBP, Wikidata & directory profiles linked",
        verification: "Audit sameAs array for broken or unverified URLs",
      },
      {
        signal: "Visible-Content Parity",
        target: "100% of schema claims match visible on-page text",
        verification: "Compare JSON-LD pricing, hours, and FAQs against UI",
      },
    ],
    codeSnippet: {
      label: "Unified JSON-LD @graph connecting Organization, WebSite & disambiguation",
      language: "json",
      code: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://example.com/#organization",
      "name": "Example Brand",
      "disambiguatingDescription": "B2B SaaS analytics platform (not Example Logistics).",
      "url": "https://example.com",
      "sameAs": ["https://www.linkedin.com/company/example"]
    },
    {
      "@type": "WebSite",
      "@id": "https://example.com/#website",
      "url": "https://example.com",
      "publisher": { "@id": "https://example.com/#organization" }
    }
  ]
}`,
    },
    faqs: [
      {
        q: "How did you resolve Google Search Console's Product schema errors on Karavan Yapi?",
        a: "Showroom building chemicals were initially marked as @type: Product without e-commerce prices. Switching those non-transactional items to @type: Thing inside an ItemList immediately cleared all 4 GSC critical errors on re-inspection.",
      },
      {
        q: "Can JSON-LD be injected client-side via Google Tag Manager?",
        a: "Avoid GTM injection for core entity schema. Non-JS AI crawlers never execute GTM scripts, and Google recommends emitting primary JSON-LD directly in initial server-rendered HTML.",
      },
    ],
    relatedCaseStudy: {
      href: "/work/karavan-yapi",
      label: "See the 6-layer Semantic Shield JSON-LD build on karavanyapi.com",
    },
  },
  {
    slug: "multilingual-hreflang-x-default-architecture",
    clusterId: "schema-international",
    title: "Multilingual Hreflang, x-default & Return-Tag Integrity",
    metaDescription:
      "Prevent international SEO cannibalization across 5–15 languages with reciprocal hreflang tags, self-referencing canonicals, and clean x-default routing.",
    badge: "International SEO",
    riskLevel: "Critical",
    primaryMetric: "100% Reciprocal Tags · Valid ISO Codes",
    directAnswer:
      "Multilingual SEO breaks fastest on broken hreflang reciprocity: if Page A declares Page B as its German alternate, Page B must link back to Page A and itself using valid ISO 639-1 language (and optional ISO 3166-1 Alpha-2 region) codes—with every locale pointing its canonical tag to itself, never to English.",
    failureModes: [
      "Localized pages (/de/pricing, /es/pricing) accidentally inherit a canonical pointing to /en/pricing, instructing Google to ignore every translated version.",
      "Using invalid region codes like en-UK (instead of en-GB) or mixing non-canonical redirected URLs inside hreflang annotations causes Google to discard the entire cluster.",
      "Auto-redirecting Googlebot (which crawls mainly from US IPs) via GeoIP forces search engines into the English version and blocks discovery of EU/EMEA pages.",
    ],
    diagnosticChecklist: [
      {
        signal: "Self-Referencing Locale Canonicals",
        target: "Each locale canonical points strictly to its own URL",
        verification: "Crawl all locales and assert canonical === current URL",
      },
      {
        signal: "Bidirectional Return Links",
        target: "100% symmetry across every language pair + self tag",
        verification: "Validate full hreflang matrix via Screaming Frog or script",
      },
      {
        signal: "Valid ISO Codes & x-default",
        target: "en-GB (not en-UK), tr, de, es + x-default fallback",
        verification: "Regex-check all hreflang attributes against BCP 47",
      },
      {
        signal: "No Forced GeoIP Redirects",
        target: "Dismissible locale banner instead of hard IP redirects",
        verification: "Fetch /de/ and /tr/ with US user-agent & check HTTP 200",
      },
    ],
    codeSnippet: {
      label: "Reciprocal hreflang HTML head links with valid BCP 47 codes & x-default",
      language: "html",
      code: `<link rel="canonical" href="https://example.com/de/preise" />
<link rel="alternate" hreflang="en" href="https://example.com/en/pricing" />
<link rel="alternate" hreflang="en-GB" href="https://example.com/en-gb/pricing" />
<link rel="alternate" hreflang="de" href="https://example.com/de/preise" />
<link rel="alternate" hreflang="tr" href="https://example.com/tr/fiyatlandirma" />
<link rel="alternate" hreflang="x-default" href="https://example.com/en/pricing" />`,
    },
    faqs: [
      {
        q: "Should hreflang live in HTML <head> or XML Sitemaps?",
        a: "For 2–10 languages, HTML <head> links are simple and immediately visible to crawlers. Beyond 10–15 languages (where 20+ alternate link lines repeat on every HTML page), moving hreflang to XML sitemaps reduces HTML byte bloat while preserving full signal parity.",
      },
      {
        q: "Can AI translate all 13 languages without keyword research per market?",
        a: "Literal translation misses local search demand—for instance, Turkish buyers search 'banyo tadilatı' far more than 'banyo yenileme'. Always validate target-language head terms in local search data before locking localized slugs and H1s.",
      },
    ],
  },
  {
    slug: "faq-comparison-tables-geo-answer-units",
    clusterId: "schema-international",
    title: "Modular Answer Units, Tables & Semantic HTML for GEO",
    metaDescription:
      "Structure commercial pages with self-contained 40–70 word answer blocks, clean HTML comparison tables, and DOM-visible FAQs for AI search citations.",
    badge: "GEO Content Pattern",
    riskLevel: "Medium",
    primaryMetric: "DOM-Visible FAQs · Semantic Tables",
    directAnswer:
      "Generative engines extract passages rather than whole pages. Pages win citations across Google AI Overviews, ChatGPT Search, and Perplexity when each major H2 opens with a self-contained 40–70 word factual answer, backs claims with clean HTML <table> comparisons, and keeps FAQ answers present in initial DOM markup.",
    failureModes: [
      "Rendering FAQ accordions with conditional React state ({isOpen && <p>{answer}</p>}) removes every answer from initial raw HTML until a user clicks.",
      "Designing comparison matrices out of nested Flexbox <div> cards instead of semantic <table>/<thead>/<th>/<td> elements strips column-to-row relationships.",
      "Writing long wind-up paragraphs full of filler ('In today's fast-paced digital landscape...') buries the quotable fact deep inside low-signal prose.",
    ],
    diagnosticChecklist: [
      {
        signal: "Answer-First Section Leads",
        target: "Direct, verifiable 2–3 sentence answer right under H1/H2",
        verification: "Read first paragraph of every section standalone",
      },
      {
        signal: "DOM-Present FAQ Answers",
        target: "Use native <details>/<summary> or CSS collapse (never unmount)",
        verification: "Confirm FAQ answer strings exist in raw curl HTML",
      },
      {
        signal: "Semantic Comparison Tables",
        target: "Proper <table>, <thead>, <th scope='col'>, and <tbody>",
        verification: "Inspect raw markup of pricing & feature comparisons",
      },
      {
        signal: "Anchored Concrete Data",
        target: "Explicit units, timeframes, budgets, and constraints",
        verification: "Eliminate vague adjectives lacking measurable scope",
      },
    ],
    codeSnippet: {
      label: "Zero-JS native <details> FAQ pattern: 100% present in initial HTML",
      language: "html",
      code: `<details class="rounded-xl border border-neutral-200 p-4">
  <summary class="cursor-pointer font-semibold">
    How fast does the live GEO Auditor check a URL?
  </summary>
  <p class="mt-2 text-sm text-neutral-600">
    It fetches raw HTML and robots.txt in parallel on the server and returns a full
    deterministic report—including 2 MB byte headroom and 11 AI bots—in under 3 seconds.
  </p>
</details>`,
    },
    faqs: [
      {
        q: "Does hidden CSS content inside <details> still get indexed by Google and AI bots?",
        a: "Yes. Both Googlebot and raw-HTML AI parsers read text inside native <details> elements and CSS-collapsed tabs because the content is fully present in the initial HTML DOM.",
      },
      {
        q: "Should every page include an FAQPage JSON-LD block?",
        a: "Only when genuine, non-repetitive Q&As appear visibly on the page. Even though Google narrowed visible FAQ rich results to select sectors, structured Q&A content remains one of the clearest passage formats for answer engines.",
      },
    ],
  },
  {
    slug: "canonical-tags-pagination-parameter-governance",
    clusterId: "schema-international",
    title: "Canonical Consistency, Pagination & Query Parameter Hygiene",
    metaDescription:
      "Prevent duplicate indexation caused by UTM tags, trailing-slash mismatches, HTTP/www splits, and broken pagination canonicals.",
    badge: "Canonical Governance",
    riskLevel: "High",
    primaryMetric: "Single-Hop 301 · Self-Canonicals",
    directAnswer:
      "Canonical tags are strong hints, not hard directives: if your sitemap, internal links, redirects, and <link rel='canonical'> disagree on protocol, www, trailing slash, or pagination, Google overrides your preference. Every indexable page should resolve via a single-hop 301 to one canonical URL pattern.",
    failureModes: [
      "Pointing /blog?page=2 canonical back to /blog tells Google to ignore page 2 and orphans older articles linked only from deeper pagination.",
      "Campaign tracking URLs (?utm_source=meta&fbclid=...) without clean self-referencing canonicals create duplicate parameterized entries in Search Console.",
      "Multi-hop redirect chains (http:// -> https://www. -> https://apex/) waste crawl budget and add 200–600ms to paid ad landing page loads.",
    ],
    diagnosticChecklist: [
      {
        signal: "Single-Hop Host Consolidation",
        target: "http, www, and alias domains 301 directly to canonical HTTPS",
        verification: "curl -IL http://www.domain.com/ (assert <= 1 redirect hop)",
      },
      {
        signal: "Clean Parameter-Stripped Canonicals",
        target: "?utm_* and ?fbclid=* pages canonicalize to clean path",
        verification: "Fetch URL with ?utm_source=test and inspect <link rel='canonical'>",
      },
      {
        signal: "Paginated Self-Canonicals",
        target: "Each paginated page canonicalizes to itself (?page=2 -> ?page=2)",
        verification: "Audit pagination templates on blog and catalog routes",
      },
      {
        signal: "Sitemap & Internal Link Alignment",
        target: "100% of internal hrefs match canonical trailing-slash style",
        verification: "Ensure zero 301 redirects on internal navigation links",
      },
    ],
    codeSnippet: {
      label: "Next.js App Router canonical alternate helper guaranteeing clean paths",
      language: "ts",
      code: `export function buildCanonicalMetadata(path: string, title: string, description: string) {
  const cleanPath = path === "/" ? "/" : path.replace(/\\/+$/, "");
  return {
    title,
    description,
    alternates: { canonical: cleanPath },
  };
}`,
    },
    faqs: [
      {
        q: "Does Google still use rel='prev' and rel='next' for pagination?",
        a: "Google no longer uses rel='prev/next' as an indexing signal, though other search engines and accessibility tools still respect them. The critical rule is giving each paginated page a self-referencing canonical and clean crawlable <a href> pagination links.",
      },
      {
        q: "How do I know if Google is ignoring my canonical tag?",
        a: "Check Google Search Console's Page Indexing report under 'Duplicate, Google chose different canonical than user'—it almost always points to conflicting internal links, redirects, or near-duplicate thin content.",
      },
    ],
  },
  {
    slug: "xml-sitemaps-lastmod-crawl-prioritization",
    clusterId: "schema-international",
    title: "XML Sitemaps, Accurate lastmod & Index Coverage Hygiene",
    metaDescription:
      "Build clean, dynamic XML sitemaps containing only HTTP 200 canonical URLs with truthful lastmod timestamps that earn Googlebot crawl trust.",
    badge: "XML Sitemaps",
    riskLevel: "Medium",
    primaryMetric: "100% HTTP 200 Canonical URLs",
    directAnswer:
      "An XML sitemap only accelerates indexing when search engines trust it. Including 301 redirects, 404s, noindex routes, or fake lastmod timestamps updated to new Date() on every build teaches Googlebot to ignore lastmod signals and slows crawl prioritization of genuinely updated pages.",
    failureModes: [
      "Setting lastModified: new Date() dynamically on every request or deploy causes every URL to claim it changed today—leading Google to disregard lastmod entirely.",
      "Leaving /thank-you, /404, parameterized filters, or redirected legacy slugs inside sitemap.xml pollutes Search Console coverage reports.",
      "Exceeding 50,000 URLs or 50 MB uncompressed in a single sitemap file without splitting into a sitemap index causes silent truncation.",
    ],
    diagnosticChecklist: [
      {
        signal: "100% HTTP 200 Indexable URLs",
        target: "Zero 3xx, 4xx, 5xx, or noindex URLs in sitemap.xml",
        verification: "Automated script verifying HTTP 200 for every <loc>",
      },
      {
        signal: "Truthful lastmod Dates",
        target: "Only update lastmod on substantive content/structural edits",
        verification: "Use explicit per-entry content dates instead of runtime now()",
      },
      {
        signal: "Robots.txt Sitemap Pointer",
        target: "Absolute HTTPS Sitemap: directive in /robots.txt",
        verification: "Inspect /robots.txt and verify submission in GSC + Bing",
      },
      {
        signal: "Split Index Scalability",
        target: "Partition by content type (/sitemap-work.xml, etc.) above 5K URLs",
        verification: "Monitor index coverage cleanly per section in GSC",
      },
    ],
    codeSnippet: {
      label: "Next.js sitemap.ts using truthful content dates (no fake runtime timestamps)",
      language: "ts",
      code: `import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";
import { BENCHMARKS } from "@/lib/benchmarks";

const LAST_CONTENT_UPDATE = new Date("2026-12-28");

export default function sitemap(): MetadataRoute.Sitemap {
  return BENCHMARKS.map((item) => ({
    url: \`\${SITE_URL}/benchmarks/\${item.slug}\`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
}`,
    },
    faqs: [
      {
        q: "Do <priority> and <changefreq> tags affect Google rankings?",
        a: "No—Google explicitly ignores <priority> and <changefreq> in XML sitemaps. Google primarily uses <loc> and genuinely accurate <lastmod> values.",
      },
      {
        q: "Should PDF downloads be listed inside sitemap.xml?",
        a: "Only if the PDF is a standalone target asset meant to rank in search results. For brochure or CV PDFs linked from HTML pages, let Google discover them naturally and keep sitemap.xml focused on canonical HTML routes.",
      },
    ],
  },

  // =========================================================================
  // CLUSTER 5: Paid Landing Pages, CWV & Conversion Engineering (5 pages)
  // =========================================================================
  {
    slug: "meta-ads-landing-page-lcp-conversion-lift",
    clusterId: "paid-cro-cwv",
    title: "Paid Social Landing Page LCP & Mobile Conversion Lift",
    metaDescription:
      "Why slow mobile landing pages quietly inflate Meta Ads CPA inside Instagram/Facebook in-app browsers—and how to cut click-to-lead drop-off.",
    badge: "Meta Ads + CRO",
    riskLevel: "Critical",
    primaryMetric: "<= 2.0s Mobile LCP · > 80% LPV/Click",
    directAnswer:
      "Paid social clicks open inside Meta's constrained in-app mobile browser, where a 4–6 second landing page load routinely drops 30–50% of paid clicks before the Meta Pixel even fires a Landing Page View. Engineering sub-2s mobile LCP, instant hero clarity, and single-tap CTAs lowers effective CPA without touching ad bids.",
    failureModes: [
      "Large gap between Meta 'Link Clicks' and 'Landing Page Views' (< 70% LPV/Click ratio) caused by redirect chains, unoptimized hero images, or heavy third-party chat widgets.",
      "Message mismatch: hyper-local single-service Meta ad (e.g., Double-Chin Laser in Bayrakli) sends traffic to a generic multi-service homepage instead of a matching offer block.",
      "Deferring primary CTA buttons below oversized carousels or loading Meta Pixel/GA4 synchronously blocks initial paint on mid-range Android devices.",
    ],
    diagnosticChecklist: [
      {
        signal: "Meta LPV / Outbound Click Ratio",
        target: ">= 80% Landing Page Views per Link Click",
        verification: "Compare Link Clicks vs. Landing Page Views in Meta Ads Manager",
      },
      {
        signal: "Mobile LCP on 4G Throttling",
        target: "<= 2.0s ideal (strictly <= 2.5s)",
        verification: "Run Lighthouse mobile audit with hero image preload check",
      },
      {
        signal: "Ad-to-Page Message Match",
        target: "H1 mirrors exact ad offer, treatment/product, and location",
        verification: "Side-by-side audit of top 5 ad creatives vs. above-the-fold mobile view",
      },
      {
        signal: "Zero Redirect Chains on Ad URLs",
        target: "Final canonical HTTPS URL used directly in Meta ad destination",
        verification: "Verify HTTP 200 direct load (no http->www->apex chain)",
      },
    ],
    codeSnippet: {
      label: "Preloading the hero LCP asset & keeping mobile tap targets >= 44px",
      language: "tsx",
      code: `export function LandingHero({ offerTitle }: { offerTitle: string }) {
  return (
    <section className="px-5 pt-8 pb-10">
      <h1 className="text-3xl font-extrabold tracking-tight">{offerTitle}</h1>
      <a
        href="#instant-quote"
        className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-emerald-800 px-6 font-semibold text-white sm:w-auto"
      >
        Get Your Exact Quote in 60 Seconds
      </a>
    </section>
  );
}`,
    },
    faqs: [
      {
        q: "How do I diagnose whether high Meta CPA is an ad problem or a landing page problem?",
        a: "Split the funnel metrics: low CTR (< 1%) points to creative hook or audience fatigue (like the 0.57% CTR Men's Laser campaign I paused in Dr. Well), whereas healthy CTR paired with low LPV/Click ratio or weak post-click conversion points straight to landing page speed or offer friction.",
      },
      {
        q: "Does improving landing page speed help Meta's ad auction algorithm?",
        a: "Yes. Faster pages convert more clicks into tracked events, feeding Meta's delivery algorithm higher signal volume so ad sets exit the Learning Phase faster at lower CPA.",
      },
    ],
    relatedCaseStudy: {
      href: "/work/dr-well-meta-ads",
      label: "Read the Dr. Well Barcelona -21.3% CPA consolidation case study",
    },
  },
  {
    slug: "whatsapp-click-to-chat-lead-tracking-ga4",
    clusterId: "paid-cro-cwv",
    title: "WhatsApp Click-to-Chat Lead Attribution & GA4 Events",
    metaDescription:
      "Track high-intent WhatsApp and phone leads cleanly in GA4 using structured custom events, pre-filled scope context, and lazyOnload performance.",
    badge: "GA4 & Lead Tracking",
    riskLevel: "High",
    primaryMetric: "100% Tracked CTA Context · 0 CWV Drag",
    directAnswer:
      "In service, clinic, and local B2C funnels, prospects strongly prefer WhatsApp or direct messaging over 10-field forms—yet uninstrumented wa.me links create a blind spot in analytics. Attaching structured GA4 click events plus pre-filled scope parameters inside the WhatsApp message closes attribution without adding form friction.",
    failureModes: [
      "Sending users to a blank wa.me link with no page/offer context leaves sales teams unable to tell which SEO landing page or ad set drove the inquiry.",
      "Loading gtag.js synchronously or with aggressive polling hurts mobile LCP and INP—deferring analytics via strategy='lazyOnload' preserves 99–100 Lighthouse scores.",
      "Flagging wa.me HTTP 429 responses in third-party SEO crawlers (like Semrush) as broken links—WhatsApp rate-limits automated crawlers while working normally for human browsers.",
    ],
    diagnosticChecklist: [
      {
        signal: "Structured GA4 Custom Events",
        target: "whatsapp_click, phone_click, calculator_submit with page_path & source_section",
        verification: "Verify live events inside GA4 DebugView before launch",
      },
      {
        signal: "Pre-Filled Context Message",
        target: "URL-encoded intent string identifying service/district/package",
        verification: "Test wa.me link on both iOS Safari and Android Chrome",
      },
      {
        signal: "Key Event Conversion Flag",
        target: "Mark whatsapp_click & form_submit as Key Events in GA4",
        verification: "Confirm attribution reports segment Organic vs. Paid Social",
      },
      {
        signal: "Non-Blocking Analytics Load",
        target: "GA4 script loaded via lazyOnload (zero LCP impact)",
        verification: "Check Main Thread blocking time in Lighthouse trace",
      },
    ],
    codeSnippet: {
      label: "Type-safe GA4 WhatsApp lead tracking helper with pre-filled context",
      language: "ts",
      code: `export function trackLeadClick(channel: "whatsapp_click" | "phone_click", placement: string) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", channel, {
      cta_placement: placement,
      page_path: window.location.pathname,
    });
  }
}

export function buildContextualWhatsAppUrl(phone: string, contextText: string): string {
  return \`https://wa.me/\${phone}?text=\${encodeURIComponent(contextText)}\`;
}`,
    },
    faqs: [
      {
        q: "Can a click on wa.me prove the user actually sent the WhatsApp message?",
        a: "A click tracks high-intent initiation, not final message delivery. Pairing pre-filled page/campaign reference text inside the WhatsApp draft with weekly CRM/sheet reconciliation gives true lead-to-sale attribution.",
      },
      {
        q: "Why do Semrush or Screaming Frog flag wa.me links as 429 errors?",
        a: "WhatsApp intentionally rate-limits non-browser bot requests to wa.me. That 429 is a known crawler false positive, not a broken user link.",
      },
    ],
  },
  {
    slug: "core-web-vitals-inp-cls-optimization-nextjs",
    clusterId: "paid-cro-cwv",
    title: "Core Web Vitals (LCP, INP, CLS) Engineering in Next.js",
    metaDescription:
      "Hit Google's 2026 Good thresholds (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1) in Next.js App Router using font swap, inlineCss, and lean client islands.",
    badge: "Core Web Vitals",
    riskLevel: "High",
    primaryMetric: "LCP <= 2.5s · INP <= 200ms · CLS <= 0.1",
    directAnswer:
      "Passing Core Web Vitals on real mobile devices requires eliminating three bottlenecks: unprioritized hero assets (hurting LCP), oversized React hydration bundles & synchronous handlers (hurting INP), and unsized images or late-loading web fonts (causing CLS layout shifts).",
    failureModes: [
      "Lazy-loading the above-the-fold hero image (loading='lazy') delays Largest Contentful Paint by 500ms–1,500ms on mobile connections.",
      "Shipping heavy animation or chart libraries to the entire page instead of small client islands locks the main thread and pushes mobile INP above 200ms.",
      "Omitting explicit width/height or CSS aspect-ratio on images and async banners triggers Cumulative Layout Shift (> 0.1) as assets stream in.",
    ],
    diagnosticChecklist: [
      {
        signal: "Largest Contentful Paint (LCP)",
        target: "<= 2.5s (field p75 & throttled mobile lab)",
        verification: "Preload hero image with fetchPriority='high'; never lazy-load LCP",
      },
      {
        signal: "Interaction to Next Paint (INP)",
        target: "<= 200ms across taps, filters & form inputs",
        verification: "Keep First Load JS lean; avoid blocking main thread on click",
      },
      {
        signal: "Cumulative Layout Shift (CLS)",
        target: "<= 0.1 (aim for 0.00)",
        verification: "Set next/font display: 'swap' + explicit image dimensions",
      },
      {
        signal: "Critical CSS Delivery",
        target: "Zero render-blocking third-party stylesheets",
        verification: "Enable Next.js inlineCss or minimal Tailwind purge bundle",
      },
    ],
    codeSnippet: {
      label: "next.config.ts performance baseline with inlineCss & modern image formats",
      language: "ts",
      code: `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  compress: true,
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;`,
    },
    faqs: [
      {
        q: "Why does Lighthouse lab score 99 while Search Console CrUX field data still shows 'Needs Improvement'?",
        a: "Lab tests run a single simulated cold load without real user interactions. CrUX field data aggregates 28 days of real mobile visitors—including mid-range Android phones, slower networks, and live taps that trigger INP spikes.",
      },
      {
        q: "Does speculationrules prerendering improve perceived navigation speed?",
        a: "Yes. Adding a moderate-eagerness <script type='speculationrules'> (excluding /api/* and downloads) lets Chromium prerender hovered internal links for near-instant page swaps without hurting initial load.",
      },
    ],
  },
  {
    slug: "http-security-headers-csp-seo-trust",
    clusterId: "paid-cro-cwv",
    title: "HTTP Security Headers (HSTS, CSP & Observatory B+/A)",
    metaDescription:
      "Configure production HSTS, CSP, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy in Next.js/Vercel without breaking GA4 or crawlers.",
    badge: "Security & Trust",
    riskLevel: "Medium",
    primaryMetric: "Mozilla Observatory B+ / A",
    directAnswer:
      "Clean HTTP security headers protect visitors against XSS, clickjacking, and MIME sniffing while reinforcing technical site quality—provided Content-Security-Policy explicitly permits required analytics endpoints (GA4/GTM) and never blocks search engines or legitimate same-origin embeds.",
    failureModes: [
      "Deploying a copy-pasted strict CSP that blocks https://www.googletagmanager.com or https://*.google-analytics.com silently kills all GA4 conversion tracking.",
      "Setting X-Frame-Options: DENY on a site that renders self-hosted PDFs in same-origin viewers breaks embedded catalog previews (use SAMEORIGIN + frame-ancestors 'self' instead).",
      "Forgetting Strict-Transport-Security (HSTS) or exposing X-Powered-By leaks stack details and drops Mozilla MDN HTTP Observatory grades to D/F.",
    ],
    diagnosticChecklist: [
      {
        signal: "HSTS Enforcement",
        target: "max-age=31536000; includeSubDomains; preload",
        verification: "curl -I https://domain.com | grep -i strict-transport",
      },
      {
        signal: "MIME & Clickjacking Guard",
        target: "X-Content-Type-Options: nosniff + X-Frame-Options: SAMEORIGIN",
        verification: "Verify response headers on HTML and API routes",
      },
      {
        signal: "Analytics-Safe CSP",
        target: "Explicit allowlist for 'self' + GA4/GTM domains + upgrade-insecure-requests",
        verification: "Open DevTools Console and confirm zero CSP violation errors",
      },
      {
        signal: "Stack Fingerprint Removal",
        target: "poweredByHeader: false (zero X-Powered-By header)",
        verification: "Confirm X-Powered-By is absent in production response headers",
      },
    ],
    codeSnippet: {
      label: "Production Next.js next.config.ts security headers targeting Observatory B+/A",
      language: "ts",
      code: `async headers() {
  return [
    {
      source: "/(.*)",
      headers: [
        { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    },
  ];
}`,
    },
    faqs: [
      {
        q: "Are HTTP security headers a direct Google ranking factor?",
        a: "HTTPS is a confirmed lightweight ranking signal, while CSP and Permissions-Policy are not direct ranking boosts. However, preventing injected spam, mixed-content warnings, and broken analytics protects organic trust and conversion integrity.",
      },
      {
        q: "Why does a .dev domain get an automatic HSTS advantage?",
        a: "Google Registry includes the entire .dev TLD on the browser HSTS preload list—meaning Chrome, Safari, and Firefox enforce HTTPS automatically before the very first connection.",
      },
    ],
  },
  {
    slug: "programmatic-seo-anti-thin-content-architecture",
    clusterId: "paid-cro-cwv",
    title: "Programmatic SEO That Passes Helpful Content Review",
    metaDescription:
      "How to architect scalable pSEO clusters with distinct datasets, unique diagnostics, and tight internal linking—without triggering Scaled Content Abuse.",
    badge: "Programmatic SEO",
    riskLevel: "Critical",
    primaryMetric: "100% Distinct Data · 0 Thin Swaps",
    directAnswer:
      "Google's Scaled Content Abuse policy penalizes programmatic SEO templates that merely swap a city or tool name across identical boilerplate paragraphs. Durable pSEO clusters succeed when every generated route brings unique structured data, domain-specific failure modes, actionable comparison tables, and purposeful internal cross-links.",
    failureModes: [
      "Publishing 500+ thin 'Best [Tool] for [Industry]' pages where >75% of copy is identical template text—leading to Crawled - currently not indexed stagnation or sitewide demotion.",
      "Orphaning programmatic pages inside sitemap.xml without hub pages, cluster navigation, or contextual sibling links.",
      "Auto-generating unreviewed LLM prose with fabricated metrics, outdated specifications, or duplicated meta titles/descriptions.",
    ],
    diagnosticChecklist: [
      {
        signal: "Unique Value Per Route",
        target: "Distinct diagnostics, real code/config, unique FAQs & checklists",
        verification: "Automated test asserting 0 duplicate titles, descriptions, or snippets",
      },
      {
        signal: "Hub-and-Spoke Internal Linking",
        target: "Every spoke links to hub, cluster siblings, and primary live tool",
        verification: "Max click depth <= 2 clicks from homepage",
      },
      {
        signal: "Search-Intent Differentiation",
        target: "Each slug answers a distinct technical question (no cannibalization)",
        verification: "Map 1 primary query intent per slug before build",
      },
      {
        signal: "Pilot Validation Before Scaling",
        target: "Ship 20–30 high-craft pages first; measure GSC indexing & CTR",
        verification: "Scale only after >= 85% pilot pages index cleanly",
      },
    ],
    codeSnippet: {
      label: "Automated CI anti-thin-content guard testing every pSEO entry before build",
      language: "ts",
      code: `import assert from "node:assert/strict";
import { BENCHMARKS } from "./benchmarks.ts";

const slugs = new Set(BENCHMARKS.map((b) => b.slug));
const titles = new Set(BENCHMARKS.map((b) => b.title));
const snippets = new Set(BENCHMARKS.map((b) => b.codeSnippet.code));

assert.equal(slugs.size, BENCHMARKS.length, "Duplicate pSEO slug detected");
assert.equal(titles.size, BENCHMARKS.length, "Duplicate pSEO title detected");
assert.equal(snippets.size, BENCHMARKS.length, "Duplicate code snippet detected");`,
    },
    faqs: [
      {
        q: "Why did you build a 25-page pilot cluster on this portfolio instead of 500 pages?",
        a: "A 25-page pilot proves programmatic App Router architecture (generateStaticParams, dynamic sitemap, typed cluster linking, automated QA tests) while keeping every single page genuinely researched, non-thin, and audit-worthy for hiring managers.",
      },
      {
        q: "What indexation rate signals a healthy pSEO pilot in Google Search Console?",
        a: "Within 3–6 weeks of launch, aim for >= 80–90% of pilot pages indexed cleanly. If >30% sit in 'Crawled - currently not indexed', pause scaling and upgrade per-page unique data and internal link prominence first.",
      },
    ],
  },
];
