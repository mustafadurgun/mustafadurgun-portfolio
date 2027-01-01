import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Radar } from "lucide-react";
import { JsonLd } from "@/components/SiteChrome";
import { PERSON, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Building a Deterministic AI Crawler & 2 MB HTML Limit Auditor",
  description:
    "Engineering case study: Why I built a 1-click deterministic Technical SEO & GEO auditor testing Googlebot's 2 MB HTML cap, non-JS AI bot raw HTML retrievability, JSON-LD extraction, and RFC 9309 robots.txt rules.",
  alternates: { canonical: "/work/geo-auditor-architecture" },
  openGraph: {
    type: "article",
    url: `${SITE_URL}/work/geo-auditor-architecture`,
    title: "Building a Deterministic AI Crawler & 2 MB HTML Limit Auditor",
    description:
      "Engineering case study behind my deterministic Technical SEO & GEO audit tool testing Googlebot's 2 MB cap and 11 AI crawlers.",
  },
};

export default function GeoAuditorArchitecturePage() {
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
            name: "GEO Auditor Engineering Case Study",
            item: `${SITE_URL}/work/geo-auditor-architecture`,
          },
        ],
      },
      {
        "@type": "Article",
        headline:
          "Engineering a Deterministic AI Crawler Retrievability & Googlebot 2 MB HTML Auditor",
        author: { "@type": "Person", name: PERSON.name, url: SITE_URL },
        datePublished: "2026-12-28",
        dateModified: "2026-12-28",
        mainEntityOfPage: `${SITE_URL}/work/geo-auditor-architecture`,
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
          SEAR Case Study · Technical SEO Tooling &amp; GEO Diagnostics
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-[#111315] sm:text-4xl">
          Why I Built a 1-Click Deterministic AI Crawler &amp; 2 MB HTML Limit Auditor Instead of an
          LLM Wrapper
        </h1>
        <div className="mt-5">
          <Link
            href="/tools/geo-auditor"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0066cc] px-4 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#0052a3] active:scale-[0.97]"
          >
            <Radar className="h-4 w-4" aria-hidden="true" />
            Launch the Live Auditor
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#2c333a]">
        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            1. Situation — Two Silent 2026 Failure Modes Standard SEO Tools Gloss Over
          </h2>
          <p className="mt-3">
            Modern React and Next.js marketing sites frequently look flawless in Chrome DevTools and
            even inside Google Search Console&apos;s rendered screenshot—yet fail silently in two
            places that matter directly to 2026 organic and AI-search acquisition:
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            <li>
              <strong>Non-JS AI Crawler Blindness:</strong> While Googlebot executes JavaScript,
              large-scale crawler log studies show that live AI search/citation crawlers
              (<code>OAI-SearchBot</code>, <code>Claude-SearchBot</code>,{" "}
              <code>PerplexityBot</code>) fetch raw server HTML without executing client-side JS.
              Pricing tiers, comparison tables, or JSON-LD injected client-side simply disappear.
            </li>
            <li>
              <strong>Googlebot&apos;s 2 MB Uncompressed HTML Cap (Feb 2026 documentation):</strong>{" "}
              Googlebot truncates HTML files past 2 MB uncompressed. Heavy inline hydration payloads
              (<code>__NEXT_DATA__</code>, serialized RSC chunks, inline SVGs) can silently push
              body copy, internal links, or JSON-LD past the cutoff.
            </li>
          </ol>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            2. Strategic Edge &amp; Alternatives Deliberately Rejected
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Rejected building a local-only CLI script:</strong> Nobody evaluating a
              candidate at 10 PM clones a repo and configures a Python virtual environment. Shipping
              the auditor directly as a fast Next.js Route Handler lets anyone paste their own
              URL and get deterministic output in under 3 seconds.
            </li>
            <li>
              <strong>Rejected an LLM &ldquo;AI SEO grader&rdquo; wrapper:</strong> Asking an LLM to
              opine on a webpage produces unrepeatable scores and hallucinations. Every check in
              this engine—uncompressed byte sizing, inline script ratio, empty heading detection,
              JSON-LD parsing, and RFC 9309 <code>robots.txt</code> evaluation—is 100% deterministic
              TypeScript backed by automated unit tests.
            </li>
            <li>
              <strong>Separated AI Search bots from AI Training scrapers:</strong> Many teams
              accidentally block <code>OAI-SearchBot</code> or <code>PerplexityBot</code> while
              trying to block training scrapers like <code>GPTBot</code> or <code>CCBot</code>. The
              matrix evaluates 11 distinct user agents under strict RFC 9309 precedence (specific
              agent group overrides <code>*</code>, longest path match wins, <code>Allow</code>{" "}
              beats <code>Disallow</code> on exact ties).
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            3. Adversity — Hardening a Public Server-Side URL Fetcher
          </h2>
          <p className="mt-3">
            Exposing a server-side URL fetcher to the public internet introduces real engineering
            failure modes: Server-Side Request Forgery (SSRF) against cloud metadata endpoints
            (<code>169.254.169.254</code>) or loopback addresses, multi-hundred-megabyte downloads
            causing memory exhaustion, and infinite redirect or stalled TCP connections.
          </p>
          <p className="mt-3">
            To harden the endpoint, I added strict protocol/domain validation, pre-fetch DNS
            resolution filtering against private/RFC1918/link-local IPs, streaming byte-cap
            termination at 5 MB (high enough to accurately diagnose &gt;2 MB HTML violations without
            OOM risk), and hard <code>AbortController</code> timeouts (10s HTML / 5s robots.txt),
            verified with automated Node test assertions.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            4. Practical Output &amp; Real Workflow Utility
          </h2>
          <p className="mt-3">
            Beyond demonstrating technical SEO depth, the tool powers my own pre-audit workflow:
            every report generates a structured <strong>1-click Markdown Teardown</strong> summarizing
            exact byte counts, raw HTML word count, empty headings, JSON-LD entities, and blocked AI
            search crawlers so engineering and growth teams can turn findings into tickets
            immediately.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            5. Reflection — Known Limitations &amp; Next Iteration
          </h2>
          <p className="mt-3">
            Because this live hosted tool runs without a headless browser to keep response times
            under 3 seconds on serverless hosting, it audits <strong>raw initial HTML</strong>{" "}
            rather than diffing raw HTML against a full Chromium rendered DOM. For full raw-vs-JS
            rendered diffs at scale, I pair this workflow with Screaming Frog (configured with
            Googlebot Smartphone user-agent and extended AJAX timeout) or headless Playwright
            locally. Next planned upgrade: adding a bulk URL batch mode and GSC{" "}
            <code>scope=&quot;generativeAi&quot;</code> connector.
          </p>
        </section>
      </div>

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#e4e1d9] pt-8">
        <Link
          href="/work/dr-well-meta-ads"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066cc] hover:text-[#004c99] hover:underline hover:underline-offset-4"
        >
          Read Next: Dr. Well Barcelona Meta Ads (-21.3% CPA)
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/tools/geo-auditor"
          className="rounded-lg bg-[#0066cc] px-4 py-2 text-xs font-semibold text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#0052a3] active:scale-[0.97]"
        >
          Run Live Audit Now
        </Link>
      </footer>
    </article>
  );
}
