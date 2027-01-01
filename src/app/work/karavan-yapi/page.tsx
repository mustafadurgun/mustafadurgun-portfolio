import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/SiteChrome";
import { PERSON, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Karavan Yapi: Production Next.js Website, Technical SEO/GEO & CRO Funnel",
  description:
    "SEAR case study: Building karavanyapi.com from scratch with Next.js App Router, multi-layer JSON-LD Schema, AI crawler policies, interactive 3-step WhatsApp quote calculator, and fixing a live SSR hydration heading bug.",
  alternates: { canonical: "/work/karavan-yapi" },
  openGraph: {
    type: "article",
    url: `${SITE_URL}/work/karavan-yapi`,
    title: "Karavan Yapi: Production Next.js Website, Technical SEO/GEO & CRO Funnel",
    description:
      "SEAR case study: Building karavanyapi.com with Next.js App Router SSR, 6-layer JSON-LD Schema, AI crawler policies, and a live hydration heading fix.",
  },
};

export default function KaravanYapiCaseStudyPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Karavan Yapi Technical SEO & GEO Case Study",
            item: `${SITE_URL}/work/karavan-yapi`,
          },
        ],
      },
      {
        "@type": "Article",
        headline:
          "Karavan Yapi: Shipping a Production Next.js App Router Site Built for Technical SEO, GEO & Conversion",
        author: { "@type": "Person", name: PERSON.name, url: SITE_URL },
        datePublished: "2026-12-28",
        dateModified: "2026-12-28",
        mainEntityOfPage: `${SITE_URL}/work/karavan-yapi`,
      },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-16">
      <JsonLd data={schema} />

      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0066cc] hover:text-[#004c99] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to all case studies
      </Link>

      <header className="mt-6 border-b border-[#e4e1d9] pb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#59626c]">
          SEAR Case Study · Technical SEO, GEO &amp; Next.js CRO
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-[#111315] sm:text-4xl">
          Karavan Yapi: Building a Full-Stack Next.js SEO/GEO &amp; WhatsApp Lead Engine From
          Scratch
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
          <span className="text-[#59626c]">Launched: Dec 2026 · Stack: Next.js App Router, Tailwind CSS</span>
          <a
            href="https://karavanyapi.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#0066cc] hover:text-[#004c99] hover:underline hover:underline-offset-4"
          >
            Inspect live site: karavanyapi.com
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-[#e4e1d9] bg-white p-3.5">
            <dt className="text-[11px] font-medium text-[#59626c]">Indexed Architecture</dt>
            <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-xl font-extrabold text-[#111315]">
              12 URLs
            </dd>
            <p className="text-[11px] text-[#59626c]">Regional + pillar hubs</p>
          </div>
          <div className="rounded-xl border border-[#e4e1d9] bg-white p-3.5">
            <dt className="text-[11px] font-medium text-[#59626c]">JSON-LD Entities</dt>
            <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-xl font-extrabold text-[#111315]">
              6 Types
            </dd>
            <p className="text-[11px] text-[#59626c]">Server-rendered Schema</p>
          </div>
          <div className="rounded-xl border border-[#e4e1d9] bg-white p-3.5">
            <dt className="text-[11px] font-medium text-[#59626c]">SSR Hydration Fix</dt>
            <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-xl font-extrabold text-[#111315]">
              21 Headings
            </dd>
            <p className="text-[11px] text-[#59626c]">Restored to raw HTML</p>
          </div>
          <div className="rounded-xl border border-[#e4e1d9] bg-white p-3.5">
            <dt className="text-[11px] font-medium text-[#59626c]">Lead Capture UX</dt>
            <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-xl font-extrabold text-[#111315]">
              3-Step Wizard
            </dd>
            <p className="text-[11px] text-[#59626c]">Pre-filled WhatsApp quotes</p>
          </div>
        </dl>
      </header>

      <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#2c333a]">
        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            1. Situation — Zero Search Presence &amp; High-Friction Lead Qualification
          </h2>
          <p className="mt-3">
            Karavan Yapi—a Tire, Izmir bathroom showroom and turnkey renovation contractor backed by
            architect and civil engineer supervision—had no dedicated commercial web platform.
            Potential homeowners searching for turnkey bathroom renovations across Tire, Odemis,
            Kusadasi, and Izmir had no transparent pricing tiers, no verifiable technical standards,
            and no fast way to scope their project before messaging on WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            2. Strategic Edge &amp; Alternatives Deliberately Rejected
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Rejected a bloated WordPress + Elementor theme:</strong> Typical local
              contractor sites ship heavy page-builder JavaScript, fail mobile INP/LCP, and break
              structured data across plugins. I engineered the site directly in{" "}
              <strong>Next.js App Router + Tailwind CSS</strong> using Claude Code, Codex, and
              Google Antigravity for full control over raw HTML, metadata, image sizing, and bundle
              size.
            </li>
            <li>
              <strong>Rejected generic &ldquo;Contact Us for a Quote&rdquo; forms:</strong> Home
              renovation buyers abandon opaque lead forms. Instead, I published transparent
              VAT-included starting tiers (Klasik, Modern, Luks) paired with an{" "}
              <strong>interactive 3-step scope recommender</strong> (m2, plumbing condition,
              district) that dynamically recommends the right tier and generates a pre-filled
              WhatsApp message with zero server-side PII storage friction (KVKK-clean).
            </li>
            <li>
              <strong>Built commercial local &amp; pillar intent hubs instead of thin city-swap
              spam:</strong> Rather than spinning up 50 empty district doorways, I launched a clean
              12-URL architecture anchored around core service corridors
              (<code>/tire-odemis-banyo-tadilati/</code>, <code>/kusadasi-banyo-tadilati/</code>,{" "}
              <code>/izmir-banyo-tadilati/</code>), a filterable 14-item brand PDF catalog hub
              (<code>/kataloglar/</code>), and a comprehensive 2026 m2 cost-guide pillar article
              (<code>/banyo-tadilati-rehberi/</code>).
            </li>
            <li>
              <strong>Skipped <code>llms.txt</code> hype in favor of real GEO mechanics:</strong>{" "}
              Implemented layered JSON-LD Schema (<code>HomeAndConstructionBusiness</code>,{" "}
              <code>OfferCatalog</code>, <code>FAQPage</code>, <code>Article</code>,{" "}
              <code>BreadcrumbList</code>, <code>ItemList</code>/<code>DigitalDocument</code>),
              comparison tables, modular FAQ answers, and explicit <code>robots.txt</code> policies
              for <code>OAI-SearchBot</code>, <code>Claude-SearchBot</code>,{" "}
              <code>PerplexityBot</code>, <code>Googlebot</code>, and <code>Clean-param</code>{" "}
              parameter hygiene.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            3. Adversity — The Client-Side Hydration Bug Caught in Raw HTML Audit
          </h2>
          <p className="mt-3">
            The most important technical catch happened <strong>after launch</strong> during a
            strict pre-scroll DOM and raw-HTML audit. Several mid-page homepage components (the
            3-tier package cards, before/after gallery, construction chemical specs, 24-hour water
            retention test standards, and showroom blocks) had been wrapped in client-side
            scroll-triggered mounting for visual reveal.
          </p>
          <p className="mt-3">
            Visually, the page looked polished to a human scrolling in Chrome. Under the hood,
            however, <strong>6 H2 headings and 15 H3 headings rendered completely empty</strong>{" "}
            before scroll—and the pricing/comparison body copy did not exist in the initial
            pre-scroll DOM. Because 2026 log studies confirm that ChatGPT, Claude, and Perplexity
            search crawlers read raw initial HTML without executing JavaScript or scrolling, that
            single animation pattern would have silently hidden our highest-value commercial copy
            from AI search citations.
          </p>
          <p className="mt-3">
            <strong>Fix:</strong> Refactored the deferred sections to render directly in server
            HTML so 100% of pricing tiers, headings, technical specs, and FAQs exist in initial
            raw HTML—verifiable via <code>View Source</code> or my live{" "}
            <Link href="/tools/geo-auditor" className="font-semibold text-[#0066cc] hover:text-[#004c99] underline underline-offset-2">
              GEO Auditor tool
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            4. Current Production State (Honest Early-Stage Anchor)
          </h2>
          <p className="mt-3">
            Because <strong>karavanyapi.com launched in December 2026</strong>, I do not inflate
            early organic traffic claims. What is live and verifiable today:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              12 clean canonical URLs in <code>/sitemap.xml</code> with self-referencing canonicals,
              complete Open Graph / Twitter cards, and explicit AI crawler policies in{" "}
              <code>/robots.txt</code>.
            </li>
            <li>
              WebP imagery with explicit <code>width</code>/<code>height</code> attributes (zero
              CLS), descriptive alt text, and zero horizontal overflow at 390px mobile width with a
              sticky Call + WhatsApp conversion bar.
            </li>
            <li>
              6 structured JSON-LD entity types across homepage, catalog, and guide templates, plus
              Google Analytics 4 (<code>GA4</code>) and Google Search Console connected.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            5. Reflection — Next 90-Day Technical Roadmap
          </h2>
          <p className="mt-3">
            Three concrete steps I am tracking next on this build: (1) wiring{" "}
            <strong>Google Tag Manager</strong> click events for every pre-filled WhatsApp wizard
            button and phone link into GA4 key events so we measure lead conversion rate by landing
            page; (2) monitoring GSC indexation and non-brand commercial query impressions over 30–90
            days; and (3) auditing mobile Core Web Vitals field data (CrUX) once traffic volume
            qualifies.
          </p>
        </section>
      </div>

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#e4e1d9] pt-8">
        <Link
          href="/work/geo-auditor-architecture"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066cc] hover:text-[#004c99] hover:underline hover:underline-offset-4"
        >
          Next Case Study: AI Crawler &amp; 2 MB HTML Auditor Architecture
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/tools/geo-auditor?url=https%3A%2F%2Fkaravanyapi.com%2F"
          className="rounded-lg bg-[#0066cc] px-4 py-2 text-xs font-semibold text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#0052a3] active:scale-[0.97]"
        >
          Audit karavanyapi.com Live
        </Link>
      </footer>
    </article>
  );
}
