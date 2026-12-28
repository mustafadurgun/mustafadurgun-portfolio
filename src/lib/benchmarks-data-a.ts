import type { BenchmarkEntry } from "./benchmarks-types.ts";

export const BENCHMARKS_PART_A: BenchmarkEntry[] = [
  // =========================================================================
  // CLUSTER 1: Frontend Frameworks & SSR / GEO Architecture (5 pages)
  // =========================================================================
  {
    slug: "nextjs-app-router-geo-seo",
    clusterId: "frameworks-ssr",
    title: "Next.js App Router Technical SEO & GEO Benchmark",
    metaDescription:
      "Ensure Next.js App Router pages ship 100% SSR headings, stay below Googlebot's 2 MB HTML limit, and avoid RSC hydration payload bloat for AI crawlers.",
    badge: "Next.js App Router",
    riskLevel: "High",
    primaryMetric: "< 200 KB Raw HTML · 100% SSR H1–H3",
    directAnswer:
      "Next.js App Router delivers strong Technical SEO and GEO readiness out of the box when primary copy, headings, tables, and JSON-LD render in Server Components—but wrapping below-the-fold sections in client-side animation mounts or serializing giant RSC props can hide headings from non-JS AI crawlers and bloat initial HTML toward Googlebot's 2 MB limit.",
    failureModes: [
      "Client-side scroll triggers (IntersectionObserver / whileInView with initial opacity: 0 or conditional mount) leave headings absent or invisible in raw initial HTML fetched by OAI-SearchBot and PerplexityBot.",
      "Passing unpruned CMS arrays or full product catalogs into 'use client' components duplicates massive JSON payloads inside self.__next_f.push() scripts, silently inflating uncompressed HTML past 2 MB.",
      "Using dynamic metadata routes without canonical alternates or trailing-slash discipline creates duplicate indexable variants across /page and /page/.",
    ],
    diagnosticChecklist: [
      {
        signal: "Initial HTML H1–H3 Completeness",
        target: "100% of visible headings present without JS",
        verification: "curl -s URL | grep -i '<h[1-3]' or run /tools/geo-auditor",
      },
      {
        signal: "Uncompressed HTML + RSC Flight Payload",
        target: "< 250 KB ideal; hard ceiling < 2 MB",
        verification: "Measure UTF-8 byte length of decoded HTML response",
      },
      {
        signal: "Client Boundary Hygiene",
        target: "Only interactive islands marked 'use client'",
        verification: "Inspect RSC serialized payload size in raw HTML scripts",
      },
      {
        signal: "Structured Data Placement",
        target: "Server-rendered <script type='application/ld+json'>",
        verification: "Verify JSON-LD exists in initial response before hydration",
      },
    ],
    codeSnippet: {
      label: "Server-first App Router page with lean props & canonical metadata",
      language: "tsx",
      code: `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise Pricing & Plans",
  description: "Compare transparent seat pricing, SLA tiers, and SOC2 coverage.",
  alternates: { canonical: "/pricing" },
};

export default async function PricingPage() {
  const tiers = await getLeanPricingTiers(); // Pass only rendered fields
  return (
    <main>
      <h1>Transparent Pricing for Remote Growth Teams</h1>
      {/* Static SSR table visible to Googlebot, OAI-SearchBot & PerplexityBot */}
      <PricingComparisonTable tiers={tiers} />
    </main>
  );
}`,
    },
    faqs: [
      {
        q: "Does Next.js Streaming SSR hurt AI search crawlers?",
        a: "If critical commercial copy or headings sit inside a slow <Suspense> boundary that streams after the initial shell, non-JS crawlers with tight timeouts may capture the fallback skeleton instead of the answer block. Keep primary H1, summary, and comparison tables outside deferred Suspense boundaries.",
      },
      {
        q: "Why did Karavan Yapi lose 21 headings in raw HTML despite using Next.js?",
        a: "Even in Next.js, mounting a Framer Motion scroll reveal with conditional client rendering or initial hidden states causes bots inspecting raw HTML to miss headings or flag invisible text. Rendering headings directly in Server Components immediately restored all 21 headings.",
      },
    ],
    relatedCaseStudy: {
      href: "/work/karavan-yapi",
      label: "See how I fixed 21 hidden SSR headings on karavanyapi.com",
    },
  },
  {
    slug: "react-spa-client-side-rendering-ai-crawlers",
    clusterId: "frameworks-ssr",
    title: "Client-Side React SPA (Vite / CRA) AI Crawler Blind Spots",
    metaDescription:
      "Why client-side React SPAs return empty <div id='root'> shells to OAI-SearchBot, Claude-SearchBot, and PerplexityBot—and how to migrate or pre-render cleanly.",
    badge: "React SPA / CSR",
    riskLevel: "Critical",
    primaryMetric: "0 Empty Shell Pages · > 300 Raw Words",
    directAnswer:
      "Pure client-side React SPAs built with Vite or Create React App serve an empty <div id='root'></div> HTML shell until JavaScript executes. While Googlebot runs a deferred Web Rendering Service queue, live AI search crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot) fetch raw HTML without executing JS—making CSR marketing pages effectively invisible in AI citations.",
    failureModes: [
      "Raw HTTP 200 responses contain fewer than 50 words and zero H1/H2 tags, causing AI search bots to skip citation entirely and slowing Google's two-wave indexing.",
      "Client-side route transitions update document.title in memory only, leaving every deep URL sharing the homepage's static <title>, meta description, and canonical tag.",
      "Soft-404 catch-all rewrites return HTTP 200 on invalid URLs, wasting crawl budget and polluting Search Console index coverage reports.",
    ],
    diagnosticChecklist: [
      {
        signal: "Raw HTML Word Count",
        target: ">= 300 meaningful body words pre-JS",
        verification: "Disable JavaScript or inspect via /tools/geo-auditor",
      },
      {
        signal: "Root Shell Detection",
        target: "Rendered semantic markup inside <main>",
        verification: "Check that <div id='root'> is populated in raw response",
      },
      {
        signal: "Unique Route Metadata",
        target: "Distinct <title> and canonical per URL",
        verification: "Compare raw <head> across 5 distinct deep routes",
      },
      {
        signal: "Real HTTP 404 Status",
        target: "HTTP 404 returned for nonexistent slugs",
        verification: "curl -I https://domain.com/nonexistent-check-404",
      },
    ],
    codeSnippet: {
      label: "Fastest migration guard: pre-render marketing routes or move to SSR",
      language: "ts",
      code: `// Quick pre-deployment check: fail CI if raw HTML looks like an empty SPA shell
const html = await fetch("https://staging.example.com/pricing").then((r) => r.text());
const hasH1 = /<h1[^>]*>\\s*\\S+/i.test(html);
const strippedWords = html
  .replace(/<script[\\s\\S]*?<\\/script>/gi, " ")
  .replace(/<[^>]+>/g, " ")
  .trim()
  .split(/\\s+/).length;

if (!hasH1 || strippedWords < 150) {
  throw new Error(\`CSR shell detected: hasH1=\${hasH1}, rawWords=\${strippedWords}\`);
}`,
    },
    faqs: [
      {
        q: "Can dynamic rendering middleware (like Prerender.io) fix a React SPA?",
        a: "Bot-only pre-rendering works as a temporary bridge for legacy enterprise SPAs, but Google classifies it as a workaround rather than a long-term solution and misconfigured user-agent allowlists often forget newer AI bots like OAI-SearchBot or Claude-SearchBot. True SSR/SSG serves identical fast HTML to humans and every crawler.",
      },
      {
        q: "Should authenticated app dashboards also be SSR?",
        a: "No—keep logged-in SaaS workspaces behind /app/* as CSR and disallow them in robots.txt. Only public acquisition, docs, pricing, comparison, and programmatic pages need full SSR/SSG HTML.",
      },
    ],
  },
  {
    slug: "astro-static-islands-technical-seo",
    clusterId: "frameworks-ssr",
    title: "Astro Static & Islands Architecture for SEO & GEO Speed",
    metaDescription:
      "Benchmarking Astro's zero-JS-by-default HTML output for sub-second LCP, minimal HTML byte weight, and maximum AI crawler extractability.",
    badge: "Astro Islands",
    riskLevel: "Medium",
    primaryMetric: "< 60 KB HTML · 0 KB Default Client JS",
    directAnswer:
      "Astro is one of the cleanest frameworks for content-heavy SEO and GEO sites because it compiles templates to pure semantic HTML with zero client JavaScript by default, hydrating interactive calculators or filters only through explicit Islands directives (client:visible or client:idle).",
    failureModes: [
      "Overusing client:load on interactive charts or React components recreates SPA hydration overhead and slows mobile INP.",
      "Missing site configuration in astro.config.mjs breaks canonical URL generation and produces relative links in @astrojs/sitemap outputs.",
      "Embedding large unoptimized inline SVG illustrations directly inside Astro templates bloats uncompressed HTML and pushes content closer to Googlebot's 2 MB threshold.",
    ],
    diagnosticChecklist: [
      {
        signal: "Default Shipped JS",
        target: "0 KB on editorial pages; < 50 KB on island pages",
        verification: "Inspect Network JS transfer in Lighthouse mobile trace",
      },
      {
        signal: "Absolute Canonical & Sitemap URLs",
        target: "site option pinned to canonical HTTPS origin",
        verification: "Inspect /sitemap-index.xml and <link rel='canonical'>",
      },
      {
        signal: "Hydration Directive Discipline",
        target: "client:visible / client:idle for below-fold widgets",
        verification: "Audit all client:* directives across src/pages",
      },
      {
        signal: "HTML Byte Efficiency",
        target: "< 100 KB uncompressed HTML per article",
        verification: "Run /tools/geo-auditor on longest guide page",
      },
    ],
    codeSnippet: {
      label: "astro.config.mjs configured for canonical SEO & lean static output",
      language: "mjs",
      code: `import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://example.com",
  trailingSlash: "never",
  compressHTML: true,
  integrations: [sitemap()],
});`,
    },
    faqs: [
      {
        q: "When should a team pick Astro over Next.js App Router for SEO?",
        a: "Pick Astro for pure editorial blogs, documentation hubs, and static programmatic sites where zero client JS matters most. Pick Next.js App Router when you also need dynamic server API routes, interactive diagnostic tools, or shared React components with a SaaS web app.",
      },
      {
        q: "Do Astro Islands hurt crawlability if interactive tabs use React?",
        a: "Astro still server-renders the initial HTML of a React island by default (unless you explicitly specify client:only). Never use client:only on SEO-critical tables, FAQs, or pricing comparisons.",
      },
    ],
  },
  {
    slug: "nuxt-vue-ssr-crawlability-audit",
    clusterId: "frameworks-ssr",
    title: "Nuxt 3 / Vue SSR Crawlability & Payload Budget Audit",
    metaDescription:
      "How to audit Nuxt 3 universal SSR rendering, trim __NUXT_DATA__ hydration bloat, and enforce clean head metadata for Googlebot and AI bots.",
    badge: "Nuxt 3 / Vue SSR",
    riskLevel: "High",
    primaryMetric: "Universal SSR · Lean __NUXT_DATA__",
    directAnswer:
      "Nuxt 3 renders full HTML on the server when ssr: true is active, making it strong for SEO and GEO—provided teams avoid wrapping primary content in <ClientOnly>, keep useAsyncData responses pruned so __NUXT_DATA__ does not bloat HTML past 2 MB, and set useSeoMeta on the server pass.",
    failureModes: [
      "Placing pricing grids, reviews, or localized FAQ accordions inside <ClientOnly> strips them completely from the raw HTML seen by AI crawlers.",
      "Returning raw database rows from useFetch without a transform/pick filter dumps huge unused JSON objects into the inline <script id='__NUXT_DATA__'> block.",
      "Calling useSeoMeta inside onMounted() instead of setup() causes empty or default titles in server-rendered HTML.",
    ],
    diagnosticChecklist: [
      {
        signal: "SSR Mode Enabled",
        target: "ssr: true (or routeRules prerender/ISR)",
        verification: "Confirm rendered body copy in raw curl response",
      },
      {
        signal: "__NUXT_DATA__ Script Size",
        target: "< 150 KB serialized payload per route",
        verification: "Measure byte size of #__NUXT_DATA__ script tag",
      },
      {
        signal: "Server-Side Head Execution",
        target: "useSeoMeta / useHead called in top-level setup",
        verification: "Verify route-specific <title> and OG tags pre-JS",
      },
      {
        signal: "<ClientOnly> Restrictions",
        target: "Zero indexable headings or copy inside ClientOnly",
        verification: "Grep codebase for <ClientOnly and review children",
      },
    ],
    codeSnippet: {
      label: "Nuxt 3 payload pruning with pick + server-side useSeoMeta",
      language: "ts",
      code: `const { data: guide } = await useFetch(\`/api/guides/\${slug}\`, {
  pick: ["title", "description", "summary", "sections", "updatedAt"],
});

useSeoMeta({
  title: () => guide.value?.title ?? "Technical SEO Guide",
  description: () => guide.value?.description ?? "",
  ogType: "article",
});`,
    },
    faqs: [
      {
        q: "Can Nuxt routeRules mix static pre-rendering with dynamic SSR?",
        a: "Yes. Using Nitro routeRules (e.g., '/guides/**': { prerender: true } and '/tools/**': { ssr: true }) gives static CDN speed on editorial clusters while keeping live API tools dynamic.",
      },
      {
        q: "How do I check if __NUXT_DATA__ is pushing my page near Googlebot's 2 MB limit?",
        a: "Run the URL through the live GEO Auditor on this site—it measures total uncompressed HTML bytes alongside script weight so you can spot hydration bloat immediately.",
      },
    ],
  },
  {
    slug: "wordpress-block-theme-html-bloat-2mb",
    clusterId: "frameworks-ssr",
    title: "WordPress DOM Bloat & Googlebot 2 MB HTML Limit Audit",
    metaDescription:
      "How heavy WordPress page builders, inline base64 assets, and bloated plugin markup push HTML toward Googlebot's 2 MB cutoff and degrade mobile INP.",
    badge: "WordPress / PHP",
    riskLevel: "High",
    primaryMetric: "< 1,500 DOM Nodes · < 300 KB HTML",
    directAnswer:
      "WordPress natively outputs server-rendered HTML that AI crawlers can read, but heavy drag-and-drop page builders, redundant schema plugins, and inline base64 images routinely bloat HTML documents past 500 KB–2 MB—causing truncated crawling, duplicate JSON-LD graphs, and slow mobile Core Web Vitals.",
    failureModes: [
      "Page builders nest 8–12 wrapper <div> elements per widget, pushing DOM counts over 3,000 nodes and hurting mobile Interaction to Next Paint (INP).",
      "Running multiple SEO/review plugins emits conflicting Organization, Product, or FAQPage JSON-LD blocks with disconnected @id references.",
      "Inline base64 SVG icons, serialized builder state attributes, and uncached WooCommerce fragments push uncompressed HTML dangerously close to Googlebot's 2 MB truncation ceiling.",
    ],
    diagnosticChecklist: [
      {
        signal: "Uncompressed HTML Weight",
        target: "< 300 KB ideal; strictly < 2 MB",
        verification: "Check uncompressed byte count via /tools/geo-auditor",
      },
      {
        signal: "Single Clean Schema Graph",
        target: "1 unified @graph without conflicting plugins",
        verification: "Count and validate all application/ld+json blocks",
      },
      {
        signal: "DOM Node Count",
        target: "< 1,500 DOM elements on landing pages",
        verification: "Lighthouse DOM size audit on mobile viewport",
      },
      {
        signal: "Parameter & Archive Index Bloat",
        target: "Tag, author, and ?s= search archives noindexed",
        verification: "Inspect Search Console Excluded/Indexed ratio",
      },
    ],
    codeSnippet: {
      label: "WordPress robots.txt baseline blocking crawl traps without harming rendering",
      language: "text",
      code: `User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
Disallow: /?s=
Disallow: /search/
Disallow: /cart/
Disallow: /checkout/
Disallow: /my-account/

Sitemap: https://example.com/sitemap_index.xml`,
    },
    faqs: [
      {
        q: "Does WordPress hurt SEO compared to Next.js?",
        a: "WordPress itself does not hurt SEO—lean block themes with full-page edge caching rank exceptionally well. Problems come from unmaintained plugin stacks that inject bloated DOM wrappers, render-blocking scripts, and broken schema.",
      },
      {
        q: "Why shouldn't robots.txt block /wp-content/ or /wp-includes/ JS/CSS?",
        a: "Blocking CSS or JavaScript assets prevents Googlebot from rendering the mobile layout accurately, which triggers mobile usability errors and hurts Core Web Vitals assessment.",
      },
    ],
  },

  // =========================================================================
  // CLUSTER 2: E-Commerce & Headless CMS Platforms (5 pages)
  // =========================================================================
  {
    slug: "shopify-liquid-hydrogen-technical-seo",
    clusterId: "platforms-cms",
    title: "Shopify Liquid vs. Hydrogen Technical SEO & Faceted URLs",
    metaDescription:
      "Fix Shopify's duplicate /collections/.../products/... URLs, tagged filter crawl bloat, and Product Offer JSON-LD gaps across Liquid and Hydrogen.",
    badge: "Shopify / Hydrogen",
    riskLevel: "High",
    primaryMetric: "Clean Canonical Products · Valid Offer Schema",
    directAnswer:
      "Shopify Liquid themes serve fast server-rendered HTML suitable for Googlebot and AI shopping crawlers, but default collection-scoped product links, unlimited /collections/all/tag combinations, and incomplete Offer JSON-LD (missing shippingDetails or returnPolicy) leak crawl equity and reduce rich result eligibility.",
    failureModes: [
      "Internal collection links point to /collections/{handle}/products/{slug} instead of the canonical /products/{slug}, splitting internal link signals.",
      "Uncontrolled filter query parameters (?sort_by=, ?filter.v.price=, ?page=) and tag URLs generate thousands of near-duplicate crawlable paths.",
      "Hydrogen (Remix/React) storefronts accidentally defer product description tabs or reviews to client fetches, stripping specification data from non-JS AI bots.",
    ],
    diagnosticChecklist: [
      {
        signal: "Internal Product Link Canonicals",
        target: "All collection cards link directly to /products/{slug}",
        verification: "Inspect product-card.liquid href attribute ({{ product.url }})",
      },
      {
        signal: "Faceted Parameter Governance",
        target: "Sort/filter URLs disallowed in robots.txt.liquid or canonicalized",
        verification: "Audit Google Search Console Crawl Stats by URL pattern",
      },
      {
        signal: "Merchant Listing Product Schema",
        target: "price, priceCurrency, availability, sku, and valid image",
        verification: "Validate live PDP in Rich Results Test",
      },
      {
        signal: "Collection Description Placement",
        target: "Concise semantic intro in SSR HTML (no JS-hidden copy)",
        verification: "Check raw HTML word count on top 10 collections",
      },
    ],
    codeSnippet: {
      label: "Shopify product-card.liquid fix: remove redundant | within: collection filter",
      language: "liquid",
      code: `{%- comment -%} Avoid: {{ product.url | within: collection }} {%- endcomment -%}
<a href="{{ product.url }}" class="product-card__link">
  {{ product.title | escape }}
</a>`,
    },
    faqs: [
      {
        q: "Should e-commerce stores migrate from Shopify Liquid to Hydrogen for SEO?",
        a: "Rarely for SEO alone. Liquid already ships fast SSR HTML without React hydration weight; Hydrogen only makes sense when bespoke interactive storefronts justify dedicated frontend engineering and strict SSR/CWV governance.",
      },
      {
        q: "How should out-of-stock Shopify products be handled?",
        a: "Keep permanently popular or restocking products live at HTTP 200 with OutOfStock schema and related alternatives. Only 301-redirect permanently discontinued SKUs that have an exact replacement, or return 410 if no equivalent exists.",
      },
    ],
  },
  {
    slug: "webflow-technical-seo-ai-bot-controls",
    clusterId: "platforms-cms",
    title: "Webflow Technical SEO, CMS Limits & AI Crawler Controls",
    metaDescription:
      "Auditing Webflow sites for clean heading hierarchy, staging subdomain noindex leaks, manual JSON-LD injection, and explicit AI search bot rules.",
    badge: "Webflow CMS",
    riskLevel: "Medium",
    primaryMetric: "0 Staging Leaks · Clean H1–H3 Tree",
    directAnswer:
      "Webflow compiles clean static HTML on a fast CDN—strong for raw-HTML AI retrievability—but common operational mistakes include leaving *.webflow.io staging sites indexed, styling visual text with H1/H2 classes out of order, and forgetting dynamic Collection Page JSON-LD.",
    failureModes: [
      "Leaving webflow.io subdomain indexing enabled causes Google to index duplicate staging URLs alongside the custom production domain.",
      "Designers pick H2/H4 tags for visual font sizing instead of semantic structure, breaking document outlines for screen readers and AI answer parsers.",
      "Large Webflow CMS sites embed raw unescaped text into custom JSON-LD scripts, causing syntax errors whenever a CMS title contains quotes.",
    ],
    diagnosticChecklist: [
      {
        signal: "Staging Subdomain Lock",
        target: "Disable Webflow subdomain indexing turned ON",
        verification: "site:*.webflow.io brand check + verify X-Robots-Tag",
      },
      {
        signal: "Global Canonical Tag",
        target: "Production origin set under Site Settings -> SEO",
        verification: "Confirm self-referencing canonical on CMS collection pages",
      },
      {
        signal: "Heading Semantic Integrity",
        target: "Single H1 per page; visual styles via utility classes",
        verification: "Inspect heading outline in /tools/geo-auditor",
      },
      {
        signal: "Explicit AI Search Bot Policy",
        target: "Custom robots.txt explicitly governs AI Search vs. Training",
        verification: "Test live /robots.txt against RFC 9309 matrix",
      },
    ],
    codeSnippet: {
      label: "Safe Webflow Collection JSON-LD pattern (avoid unescaped quotes in fields)",
      language: "html",
      code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Use a dedicated plain-text SEO title field without double quotes",
  "datePublished": "2026-12-01",
  "author": { "@type": "Organization", "name": "Brand Name" }
}
</script>`,
    },
    faqs: [
      {
        q: "Can Webflow handle programmatic SEO clusters?",
        a: "Yes up to Webflow's CMS item tier (typically 2,000–10,000 items depending on plan), provided each collection item stores genuinely unique structured fields rather than thin swapped variables.",
      },
      {
        q: "Does Webflow automatically serve clean HTML to OAI-SearchBot and PerplexityBot?",
        a: "Yes—Webflow publishes static HTML at the edge, so content is immediately readable without JS execution as long as it is not hidden behind Webflow Interactions that start at display:none or unloaded tabs.",
      },
    ],
  },
  {
    slug: "framer-sites-hydration-geo-readiness",
    clusterId: "platforms-cms",
    title: "Framer Sites SSR Behavior, Semantics & GEO Readiness",
    metaDescription:
      "Technical SEO & GEO checklist for SaaS marketing teams running Framer: verifying semantic HTML tags, heading levels, hreflang, and JSON-LD.",
    badge: "Framer",
    riskLevel: "Medium",
    primaryMetric: "Semantic Landmarks · Verified JSON-LD",
    directAnswer:
      "Framer pre-renders static HTML at publish time, which makes pages crawlable by Googlebot and AI search bots—yet Framer projects frequently fail technical SEO audits when visual frames default to generic <div> tags, animations ship opacity: 0 defaults, or localized collections miss reciprocal hreflang tags.",
    failureModes: [
      "Nested Framer stacks default to plain <div> containers unless Accessibility semantic tags (<main>, <article>, <nav>, <section>, <h1>–<h3>) are explicitly assigned.",
      "Scroll-appear effects baked into Framer layers can render initial HTML elements with opacity: 0 or deferred transforms, hurting LCP and raising hidden-content flags.",
      "Multi-language Framer localization plans require careful canonical + hreflang audits to confirm reciprocal links across every locale slug.",
    ],
    diagnosticChecklist: [
      {
        signal: "Explicit Semantic Tags",
        target: "<main>, <header>, <footer>, single <h1>, logical <h2>/<h3>",
        verification: "Audit DOM outline in raw HTML source",
      },
      {
        signal: "Above-the-Fold Hero LCP",
        target: "Zero appear delay or opacity: 0 on hero H1 & primary image",
        verification: "Check raw inline styles + mobile Lighthouse LCP trace",
      },
      {
        signal: "Structured Data Validation",
        target: "Valid SoftwareApplication / Organization / FAQPage JSON-LD",
        verification: "Inspect JSON-LD count and parse status in /tools/geo-auditor",
      },
      {
        signal: "Locale Hreflang Reciprocity",
        target: "Every localized URL links to all siblings + x-default",
        verification: "Crawl all locale sitemaps and verify bidirectional tags",
      },
    ],
    codeSnippet: {
      label: "Framer robots.txt policy allowing AI Search bots while keeping utility paths clean",
      language: "text",
      code: `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: https://example.com/sitemap.xml`,
    },
    faqs: [
      {
        q: "Is Framer suitable for fast-growing international SaaS SEO teams?",
        a: "Yes for marketing landing pages, localized product pages, and editorial blogs—many global startups pair Framer with a headless CMS like Contentful. The key is enforcing a semantic-tag and JSON-LD checklist before publishing new templates.",
      },
      {
        q: "How do Framer's auto-generated sitemaps behave on localized sites?",
        a: "Framer generates a sitemap automatically, but whenever you unpublish drafts, change locale prefixes, or move pages to a separate docs subdomain, verify that no 301/404 URLs remain inside sitemap.xml.",
      },
    ],
  },
  {
    slug: "contentful-headless-cms-multilingual-hreflang",
    clusterId: "platforms-cms",
    title: "Contentful Headless CMS, Multilingual SEO & Hreflang",
    metaDescription:
      "Designing Contentful content models for 10+ language SEO rollouts: localized slugs, fallback-locale canonical traps, and modular GEO answer fields.",
    badge: "Contentful Headless",
    riskLevel: "High",
    primaryMetric: "0 Fallback Duplication · 100% Hreflang Sync",
    directAnswer:
      "Contentful excels at 10+ language SEO operations when the content model treats SEO metadata, localized URL slugs, and GEO answer blocks as explicit structured fields—and prevents Contentful's locale fallback feature from silently publishing untranslated English text under /de/ or /fr/ URLs.",
    failureModes: [
      "Enabling automatic locale fallback publishes identical English copy on /es/, /de/, and /tr/ routes, triggering duplicate-content canonical overrides in Google.",
      "Storing FAQ sections or comparison tables inside unstructured Rich Text blobs prevents reliable automated JSON-LD extraction and inconsistent formatting across locales.",
      "Rebuilding localized pages on every webhook without incremental revalidation slows publishing or causes stale hreflang maps when a new locale launches.",
    ],
    diagnosticChecklist: [
      {
        signal: "Untranslated Fallback Guard",
        target: "Only publish / emit hreflang for fully localized entries",
        verification: "Compare lang attribute vs. rendered body language per locale",
      },
      {
        signal: "Dedicated SEO & GEO Fields",
        target: "seoTitle, metaDescription, canonicalSlug, directAnswer, faqRefs",
        verification: "Audit Contentful Content Type schema before localization",
      },
      {
        signal: "Localized Slug Discipline",
        target: "ASCII-safe, hyphenated localized slugs with 301 redirect map",
        verification: "Verify redirect table whenever a localized slug changes",
      },
      {
        signal: "Reciprocal Hreflang Matrix",
        target: "100% return tags + x-default across active locales",
        verification: "Cross-check generated <link rel='alternate' hreflang> tags",
      },
    ],
    codeSnippet: {
      label: "Prevent untranslated Contentful fallback locales from leaking into hreflang",
      language: "ts",
      code: `interface LocalizedEntry {
  locale: string;
  slug: string;
  isTranslated: boolean;
}

export function buildHreflangAlternates(entries: LocalizedEntry[], origin: string) {
  const published = entries.filter((e) => e.isTranslated && e.slug);
  const languages: Record<string, string> = {};
  for (const item of published) {
    languages[item.locale] = \`\${origin}/\${item.locale}/\${item.slug}\`;
  }
  const en = published.find((e) => e.locale === "en");
  if (en) languages["x-default"] = \`\${origin}/en/\${en.slug}\`;
  return { languages };
}`,
    },
    faqs: [
      {
        q: "How should AI localization workflows integrate with Contentful?",
        a: "Never machine-translate blindly into production. Use structured glossaries, locale-specific keyword research (search intent differs by country even within the same language), and a human QA gate before toggling isTranslated to true.",
      },
      {
        q: "Should comparison tables be stored as structured Contentful entries?",
        a: "Yes. Storing comparison rows as typed entries lets your frontend render clean semantic <table> HTML across every language while keeping numbers, units, and currencies synced from a single source of truth.",
      },
    ],
  },
  {
    slug: "woocommerce-faceted-navigation-crawl-budget",
    clusterId: "platforms-cms",
    title: "WooCommerce Faceted Navigation & Crawl Budget Control",
    metaDescription:
      "Stop WooCommerce filter combinations (?filter_color=, ?orderby=, ?add-to-cart=) from exhausting crawl budget and fragmenting category rankings.",
    badge: "WooCommerce",
    riskLevel: "High",
    primaryMetric: "< 5% Parameter Crawl Waste",
    directAnswer:
      "Default WooCommerce stores expose millions of crawlable URL permutations through attribute filters, sort queries, pagination, and add-to-cart links. Containing crawl waste requires converting add-to-cart links to POST/nofollow, blocking low-value filter parameters, and indexing only curated high-demand category + attribute landing pages.",
    failureModes: [
      "GET-based ?add-to-cart=1234 links on every product grid card trick crawlers into requesting thousands of duplicate cart-action URLs.",
      "Multi-select attribute filters (?filter_size=l&filter_color=black&min_price=50) create infinite combinatorial crawl traps with thin or zero-result pages.",
      "Unoptimized WooCommerce cart-fragment AJAX calls (wc-ajax=get_refreshed_fragments) stall mobile main-thread execution on informational blog posts.",
    ],
    diagnosticChecklist: [
      {
        signal: "Add-to-Cart Crawl Containment",
        target: "Disallow /*?add-to-cart=* + rel='nofollow' on cart action links",
        verification: "Check server access logs & robots.txt rules",
      },
      {
        signal: "Filter Indexation Policy",
        target: "noindex + canonical to base category for multi-facet combos",
        verification: "Inspect ?filter_ URLs in GSC Page Indexing report",
      },
      {
        signal: "Curated Demand Facets",
        target: "Clean static URLs (/shoes/waterproof/) only for proven search demand",
        verification: "Map keyword volume before opening any facet to indexation",
      },
      {
        signal: "Schema Price & Stock Sync",
        target: "Accurate availability + currency matching rendered page",
        verification: "Test variable product pages in Google Rich Results Test",
      },
    ],
    codeSnippet: {
      label: "WooCommerce crawl-trap containment directives in robots.txt",
      language: "text",
      code: `User-agent: *
Disallow: /*?add-to-cart=*
Disallow: /*?orderby=*
Disallow: /*?min_price=*
Disallow: /*?max_price=*
Disallow: /*?filter_*
Disallow: /cart/
Disallow: /checkout/
Disallow: /my-account/`,
    },
    faqs: [
      {
        q: "Should I use robots.txt Disallow or meta noindex for already-indexed WooCommerce filters?",
        a: "If Google has already indexed thousands of ?filter_ URLs, apply meta noindex first and wait for Google to recrawl and drop them. Once de-indexed, add robots.txt Disallow to stop future crawl waste—blocking in robots.txt immediately prevents Google from seeing the noindex tag.",
      },
      {
        q: "Do WooCommerce variable products need separate URLs per color or size?",
        a: "Only when users actively search by that attribute (e.g., color variants in fashion or capacity in hardware) and you have unique imagery/copy. Otherwise keep variations consolidated under one canonical product URL with Offer/ProductGroup schema.",
      },
    ],
  },

  // =========================================================================
  // CLUSTER 3: AI Crawlers, Robots.txt & Discovery Protocols (5 pages)
  // =========================================================================
  {
    slug: "oai-searchbot-vs-gptbot-robots-policy",
    clusterId: "ai-crawlers",
    title: "OAI-SearchBot vs. GPTBot: Splitting AI Search & Training",
    metaDescription:
      "How to configure robots.txt under RFC 9309 so ChatGPT Search (OAI-SearchBot) can cite your site while optionally governing GPTBot model training.",
    badge: "OpenAI Crawlers",
    riskLevel: "Critical",
    primaryMetric: "OAI-SearchBot Allowed · Clear Policy",
    directAnswer:
      "OpenAI operates distinct user-agents: OAI-SearchBot crawls pages for live ChatGPT Search citations, ChatGPT-User fetches pages on direct user prompt requests, and GPTBot crawls for foundation model training. Blocking GPTBot alone does NOT block ChatGPT Search—unless you accidentally block OAI-SearchBot via a blanket rule or CDN WAF.",
    failureModes: [
      "Copy-pasting an aggressive 'block all AI bots' robots.txt snippet accidentally disallows OAI-SearchBot and erases the brand from ChatGPT Search answers.",
      "Cloudflare or WAF bot-fight rules challenge or 403-block OAI-SearchBot IP ranges even though robots.txt says Allow: /.",
      "Relying on an unproven /llms.txt file as a substitute for clean robots.txt governance and server-rendered HTML (2026 empirical studies show near-zero organic crawler adoption of llms.txt).",
    ],
    diagnosticChecklist: [
      {
        signal: "Explicit OAI-SearchBot Group",
        target: "Allow: / on public commercial & educational paths",
        verification: "Test live URL in /tools/geo-auditor RFC 9309 matrix",
      },
      {
        signal: "Intentional GPTBot Governance",
        target: "Explicit Allow or Disallow matching legal/editorial policy",
        verification: "Confirm specific GPTBot group overrides wildcard cleanly",
      },
      {
        signal: "WAF / CDN Verification",
        target: "HTTP 200 (not 403/429) for verified OpenAI search IPs",
        verification: "Inspect CDN firewall logs for OAI-SearchBot status codes",
      },
      {
        signal: "Non-JS HTML Completeness",
        target: "Full answer blocks & citations visible pre-hydration",
        verification: "Verify extracted words and headings without JS execution",
      },
    ],
    codeSnippet: {
      label: "RFC 9309 robots.txt separating AI Search visibility from model training",
      language: "text",
      code: `# Allow live AI Search & user-triggered citation crawlers
User-agent: OAI-SearchBot
Allow: /
Disallow: /api/

User-agent: ChatGPT-User
Allow: /
Disallow: /api/

# Optional: restrict foundation model training crawlers separately
User-agent: GPTBot
Disallow: /

User-agent: *
Allow: /
Disallow: /api/`,
    },
    faqs: [
      {
        q: "Does adding /llms.txt improve ChatGPT Search rankings?",
        a: "No controlled evidence shows llms.txt acting as a ranking factor—large-scale 2026 domain studies found over 95% of llms.txt files received zero verified AI search hits, and Google explicitly ignores it. Focus engineering effort on raw-HTML SSR, clean robots.txt, Bing/IndexNow indexing, and authoritative content.",
      },
      {
        q: "How long does it take OAI-SearchBot to reflect a robots.txt update?",
        a: "OpenAI notes robots.txt updates generally propagate within ~24 hours. Pair robots.txt fixes with Bing Webmaster Tools and IndexNow pings to accelerate discovery.",
      },
    ],
    relatedCaseStudy: {
      href: "/work/geo-auditor-architecture",
      label: "Read the deterministic AI Crawler Auditor architecture write-up",
    },
  },
  {
    slug: "perplexitybot-crawling-citation-architecture",
    clusterId: "ai-crawlers",
    title: "PerplexityBot Crawling & Citation Architecture Benchmark",
    metaDescription:
      "Technical requirements for PerplexityBot and Perplexity-User: fast raw HTML responses, explicit timestamps, structured tables, and zero WAF false blocks.",
    badge: "PerplexityBot",
    riskLevel: "High",
    primaryMetric: "< 800ms TTFB · Direct Answer Units",
    directAnswer:
      "Perplexity relies on real-time web retrieval (PerplexityBot and Perplexity-User) to ground answers with inline source links. Pages earn higher citation reliability when they return fast HTTP 200 raw HTML, front-load concise factual answers and comparison tables, and display clear last-updated dates.",
    failureModes: [
      "Aggressive edge bot protection returns CAPTCHA or 403 challenges to Perplexity's fetching agents despite an open robots.txt.",
      "Burying core product specs, pricing ranges, or geographic service areas inside interactive JavaScript tabs or PDF downloads prevents extraction.",
      "Vague marketing slogans without anchored numbers, units, or dates give answer engines no verifiable claim to cite.",
    ],
    diagnosticChecklist: [
      {
        signal: "PerplexityBot & Perplexity-User Access",
        target: "Allowed in robots.txt + HTTP 200 at CDN edge",
        verification: "Check /tools/geo-auditor bot matrix + WAF logs",
      },
      {
        signal: "Server TTFB Speed",
        target: "< 800ms global response time on key pages",
        verification: "Verify CDN edge cache HIT on HTML documents",
      },
      {
        signal: "Self-Contained Answer Blocks",
        target: "40–70 word factual summary directly below H1/H2",
        verification: "Inspect raw HTML extraction order without CSS/JS",
      },
      {
        signal: "Explicit Freshness Metadata",
        target: "Visible updated date synced with dateModified JSON-LD",
        verification: "Match UI date string against TechArticle/Article schema",
      },
    ],
    codeSnippet: {
      label: "Semantic GEO answer block structure directly parseable from raw HTML",
      language: "html",
      code: `<article>
  <h1>Technical SEO Audit Pricing & Deliverables (2026)</h1>
  <p data-summary="true">
    A full technical SEO and GEO audit covers crawlability, Googlebot's 2 MB HTML limit,
    non-JS AI crawler retrievability, JSON-LD entity graphs, and Core Web Vitals—delivered
    with prioritized engineering tickets in 5 business days.
  </p>
  <table>
    <thead><tr><th>Audit Layer</th><th>Verification Method</th><th>Target</th></tr></thead>
    <tbody><tr><td>Raw HTML Payload</td><td>Uncompressed byte check</td><td>&lt; 2 MB</td></tr></tbody>
  </table>
</article>`,
    },
    faqs: [
      {
        q: "Does PerplexityBot execute client-side JavaScript?",
        a: "Assume no for reliable citation extraction. While search stacks evolve, serving complete text, headings, and tables in initial SSR HTML guarantees PerplexityBot and every other non-JS retriever captures 100% of your claims.",
      },
      {
        q: "Why do comparison tables get cited so often in Perplexity and AI Overviews?",
        a: "Clean HTML <table> elements with explicit <thead> headers and concise cell values minimize entity ambiguity, making it trivial for retrieval-augmented models to ground comparative answers accurately.",
      },
    ],
  },
  {
    slug: "claudebot-claude-searchbot-directives",
    clusterId: "ai-crawlers",
    title: "ClaudeBot, Claude-SearchBot & Claude-User RFC 9309 Rules",
    metaDescription:
      "Configure Anthropic's three distinct web crawlers properly using RFC 9309 precedence so Claude Search cites your docs without ambiguity.",
    badge: "Anthropic Crawlers",
    riskLevel: "High",
    primaryMetric: "RFC 9309 Precedence Verified",
    directAnswer:
      "Anthropic separates web access into three user-agents: Claude-SearchBot (search indexing for Claude web search), Claude-User (on-demand user link fetching), and ClaudeBot (model training). Under RFC 9309, declaring an explicit User-agent group overrides wildcard (*) rules completely—so never assume a wildcard Allow applies if a narrower rule exists.",
    failureModes: [
      "Assuming User-agent: * Allow: / rescues a page when a separate User-agent: Claude-SearchBot block has a conflicting Disallow.",
      "Writing non-standard directives (like Clean-param or Crawl-delay in wrong sections) that trigger validator warnings or inconsistent parser behavior.",
      "Forgetting that under RFC 9309, a longer path match wins over a shorter one, and Allow beats Disallow only on an exact path-length tie.",
    ],
    diagnosticChecklist: [
      {
        signal: "Specific Agent Separation",
        target: "Distinct rules for Claude-SearchBot, Claude-User, ClaudeBot",
        verification: "Evaluate with RFC 9309 engine at /tools/geo-auditor",
      },
      {
        signal: "Longest-Match Precedence Check",
        target: "No unintended longer Disallow overriding Allow",
        verification: "Unit test critical paths (/pricing, /work, /benchmarks)",
      },
      {
        signal: "Clean Syntax Compliance",
        target: "Zero malformed directives; UTF-8 plain text HTTP 200",
        verification: "Inspect Content-Type: text/plain and status 200",
      },
      {
        signal: "API & Private Path Protection",
        target: "Disallow /api/, /admin/, /app/ across all bot groups",
        verification: "Verify every agent group repeats necessary Disallow rules",
      },
    ],
    codeSnippet: {
      label: "Explicit Anthropic crawler governance respecting RFC 9309 isolation",
      language: "text",
      code: `User-agent: Claude-SearchBot
Allow: /
Disallow: /api/

User-agent: Claude-User
Allow: /
Disallow: /api/

# Separate training policy (set Allow or Disallow per legal preference)
User-agent: ClaudeBot
Disallow: /`,
    },
    faqs: [
      {
        q: "If I create a Claude-SearchBot group with Allow: /, does it still inherit Disallow: /api/ from User-agent: *?",
        a: "No! Under RFC 9309, once a crawler matches a specific User-agent group, it ignores the wildcard (*) group entirely. Always repeat critical Disallow rules like /api/ inside every explicit User-agent block.",
      },
      {
        q: "Why does the live GEO Auditor test 11 different crawlers?",
        a: "Modern websites face three separate crawler classes: classic search (Googlebot, Bingbot), AI Search/Citation (OAI-SearchBot, Claude-SearchBot, PerplexityBot), and AI Training (GPTBot, ClaudeBot, Google-Extended, CCBot). Auditing all three together prevents silent visibility regressions.",
      },
    ],
  },
  {
    slug: "googlebot-2mb-html-truncation-limit",
    clusterId: "ai-crawlers",
    title: "Googlebot 2 MB Uncompressed HTML Limit & Payload Budget",
    metaDescription:
      "Understand Googlebot's Feb 2026 2 MB uncompressed HTML cutoff: how truncation silently drops footer links & JSON-LD, and how to measure exact bytes.",
    badge: "Googlebot 2 MB Cap",
    riskLevel: "Critical",
    primaryMetric: "< 2,097,152 Bytes Uncompressed HTML",
    directAnswer:
      "Googlebot truncates HTML documents after fetching 2 MB (2,097,152 bytes) of uncompressed HTML—even if Brotli or Gzip transfer size looks small in DevTools. Anything positioned after the 2 MB mark (frequently footer internal links, FAQ accordions, or bottom-injected JSON-LD scripts) is silently discarded before indexing.",
    failureModes: [
      "Checking compressed network transfer size (e.g., 380 KB Brotli) instead of decoded UTF-8 byte length (which can exceed 2.4 MB uncompressed).",
      "Inline hydration blobs (__NEXT_DATA__, RSC flight chunks, Redux state) or embedded base64 images/SVGs consume 1.5+ MB before the main body or footer finishes.",
      "Placing JSON-LD structured data at the bottom of <body> causes it to be sliced off first if a catalog or directory page exceeds 2 MB.",
    ],
    diagnosticChecklist: [
      {
        signal: "Decoded UTF-8 HTML Byte Size",
        target: "< 500 KB healthy · < 1.5 MB warn · < 2 MB hard cap",
        verification: "Buffer.byteLength(html, 'utf8') or /tools/geo-auditor",
      },
      {
        signal: "Inline Script Ratio",
        target: "< 30% of total HTML bytes spent on inline scripts",
        verification: "Compare total <script> bytes against document byte weight",
      },
      {
        signal: "JSON-LD Head Placement",
        target: "Emit critical schema inside <head> or top of <body>",
        verification: "Verify byte offset of application/ld+json blocks",
      },
      {
        signal: "Inline SVG & Data URI Hygiene",
        target: "Externalize heavy SVGs/images; zero base64 photos",
        verification: "Search raw HTML for data:image/ and oversized <svg>",
      },
    ],
    codeSnippet: {
      label: "Node.js CI assertion enforcing Googlebot's 2 MB uncompressed HTML ceiling",
      language: "ts",
      code: `const GOOGLEBOT_LIMIT_BYTES = 2 * 1024 * 1024; // 2,097,152 bytes
const res = await fetch("https://example.com/catalog");
const html = await res.text(); // Automatically decompressed by fetch()
const uncompressedBytes = Buffer.byteLength(html, "utf8");

console.log({ uncompressedKB: +(uncompressedBytes / 1024).toFixed(1) });
if (uncompressedBytes >= GOOGLEBOT_LIMIT_BYTES) {
  throw new Error(\`HTML exceeds Googlebot 2 MB cutoff (\${uncompressedBytes} bytes)\`);
}`,
    },
    faqs: [
      {
        q: "Does Brotli or Gzip compression increase how much HTML Googlebot will read?",
        a: "No. Googlebot applies the 2 MB limit to the uncompressed HTML document size after decompression. Compression speeds up network transfer, not the parser's 2 MB truncation ceiling.",
      },
      {
        q: "Does the 2 MB limit apply to external CSS, JS, and images too?",
        a: "External resources are fetched separately with their own caps; the 2 MB cap specifically governs the HTML document itself—which is why moving bulky inline CSS/SVG/JSON payloads out of HTML immediately restores headroom.",
      },
    ],
    relatedCaseStudy: {
      href: "/work/geo-auditor-architecture",
      label: "Inspect how my live tool measures Googlebot 2 MB headroom",
    },
  },
  {
    slug: "indexnow-bing-chatgpt-search-discovery",
    clusterId: "ai-crawlers",
    title: "IndexNow Protocol for Bing & ChatGPT Search Discovery",
    metaDescription:
      "How IndexNow pings accelerate crawling across Bing, Copilot, Yandex, and ChatGPT Search—plus a zero-dependency Node.js submission script.",
    badge: "IndexNow Protocol",
    riskLevel: "Medium",
    primaryMetric: "HTTP 200/202 Push · Minutes to Crawl",
    directAnswer:
      "Because ChatGPT Search and Microsoft Copilot draw heavily from Bing's search index, implementing IndexNow lets you notify Bing and Yandex within seconds of publishing or updating URLs—cutting discovery latency from days to minutes without waiting for passive recrawls.",
    failureModes: [
      "Deploying the IndexNow key file at the wrong path or with trailing HTML/redirect wrappers instead of a clean HTTP 200 UTF-8 text file matching the exact key string.",
      "Submitting non-canonical, redirected, or noindex URLs in the IndexNow payload, which wastes host trust and causes Bing Webmaster errors.",
      "Running IndexNow automatically on every tiny CSS tweak instead of real content updates or new page launches.",
    ],
    diagnosticChecklist: [
      {
        signal: "Public Key Verification File",
        target: "https://domain.com/{32-hex-key}.txt returns exact key (HTTP 200)",
        verification: "curl -s https://domain.com/{key}.txt",
      },
      {
        signal: "Canonical URL Payload",
        target: "URLs match live sitemap.xml canonical host & protocol",
        verification: "Run npm run indexnow:dry before live POST",
      },
      {
        signal: "Bing Webmaster Verification",
        target: "Site imported from GSC + sitemap submitted in Bing WMT",
        verification: "Confirm IndexNow submissions appear in Bing dashboard",
      },
      {
        signal: "API Response Verification",
        target: "HTTP 200 or 202 from https://api.indexnow.org/indexnow",
        verification: "Check script stdout status code on release",
      },
    ],
    codeSnippet: {
      label: "Minimal production IndexNow ping payload (Bing, Copilot & Yandex)",
      language: "ts",
      code: `const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: "mustafadurgun.dev",
    key: "8f4c2b91e7a04d53b619c8e2a50f1d74",
    keyLocation: "https://mustafadurgun.dev/8f4c2b91e7a04d53b619c8e2a50f1d74.txt",
    urlList: ["https://mustafadurgun.dev/", "https://mustafadurgun.dev/benchmarks"],
  }),
});`,
    },
    faqs: [
      {
        q: "Does Google support IndexNow?",
        a: "No—Google relies on XML sitemaps with accurate lastmod timestamps, internal links, and Search Console inspection. IndexNow specifically accelerates Bing, Microsoft Copilot, Yandex, and downstream AI search experiences powered by Bing's index.",
      },
      {
        q: "How many URLs can a single IndexNow POST request include?",
        a: "A single JSON batch request accepts up to 10,000 URLs on the verified host, making it ideal right after launching a new programmatic SEO cluster or site migration.",
      },
    ],
  },
];
