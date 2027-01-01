import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Radar } from "lucide-react";
import { JsonLd } from "@/components/SiteChrome";
import {
  BENCHMARK_CLUSTERS,
  BENCHMARKS,
  getBenchmarksByCluster,
} from "@/lib/benchmarks";
import { PERSON, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "25 Technical SEO & GEO Engineering Benchmarks (pSEO Pilot)",
  description:
    "Explore 25 hand-crafted Technical SEO, GEO, AI crawler, JSON-LD, hreflang, and Paid CRO benchmarks across 5 clusters—built as a zero-thin-content Next.js App Router pSEO pilot.",
  alternates: { canonical: "/benchmarks" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/benchmarks`,
    title: "25 Technical SEO & GEO Engineering Benchmarks (pSEO Pilot)",
    description:
      "25 zero-thin-content Technical SEO, GEO, AI crawler, JSON-LD, hreflang, and Paid CRO benchmarks across 5 clusters.",
  },
};

const RISK_STYLES: Record<"Critical" | "High" | "Medium", string> = {
  Critical: "border-red-200 bg-red-50 text-red-800",
  High: "border-amber-200 bg-amber-50 text-amber-900",
  Medium: "border-emerald-200 bg-emerald-50 text-emerald-900",
};

export default function BenchmarksHubPage() {
  const hubSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/benchmarks#collection`,
        name: "25 Technical SEO & GEO Engineering Benchmarks",
        url: `${SITE_URL}/benchmarks`,
        description:
          "25 structured technical benchmarks covering Next.js/SPA SSR, headless CMS SEO, RFC 9309 AI crawlers, Googlebot's 2 MB HTML limit, JSON-LD entities, multilingual hreflang, and Paid CRO.",
        author: { "@id": `${SITE_URL}/#person` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: BENCHMARKS.length,
          itemListElement: BENCHMARKS.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.title,
            url: `${SITE_URL}/benchmarks/${item.slug}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Technical SEO & GEO Benchmarks",
            item: `${SITE_URL}/benchmarks`,
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-[#faf9f6]">
      <JsonLd data={hubSchema} />

      {/* HEADER */}
      <section className="border-b border-[#e4e1d9] bg-white">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d6d2c7] bg-[#faf9f6] px-3 py-1 font-mono text-xs font-semibold text-[#111315]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Programmatic SEO Pilot · 25 Pages · 5 Clusters</span>
          </div>

          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-[#111315] sm:text-4xl">
            Technical SEO, GEO &amp; Paid CRO Engineering Benchmarks
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475059] sm:text-base">
            A 25-page statically generated Next.js App Router cluster built by{" "}
            {PERSON.name} to demonstrate anti-thin-content programmatic SEO:
            every page ships distinct failure modes, a diagnostic checklist
            table, production code/config, server-rendered FAQs, and automated
            CI uniqueness tests.
          </p>

          {/* CLUSTER JUMP LINKS */}
          <nav
            aria-label="Benchmark topic clusters"
            className="mt-7 flex flex-wrap gap-2"
          >
            {BENCHMARK_CLUSTERS.map((cluster) => (
              <a
                key={cluster.id}
                href={`#${cluster.id}`}
                className="rounded-full border border-[#0066cc]/25 bg-[#eef5ff] px-3.5 py-1.5 text-xs font-semibold text-[#0066cc] transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#0066cc] hover:bg-[#0066cc] hover:text-white active:scale-[0.97]"
              >
                {cluster.shortName} (5)
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* CLUSTERS */}
      <div className="mx-auto max-w-5xl space-y-14 px-5 py-12 sm:px-8 sm:py-16">
        {BENCHMARK_CLUSTERS.map((cluster) => {
          const items = getBenchmarksByCluster(cluster.id);
          return (
            <section
              key={cluster.id}
              id={cluster.id}
              className="scroll-mt-24"
            >
              <div className="max-w-3xl">
                <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-extrabold tracking-tight text-[#111315] sm:text-2xl">
                  {cluster.name}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475059]">
                  {cluster.description}
                </p>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {items.map((item) => (
                  <article
                    key={item.slug}
                    className="group flex flex-col justify-between rounded-2xl border border-[#e4e1d9] bg-white p-5 transition-colors duration-150 hover:border-[#0066cc]/60"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-[#f3f1ec] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#374151]">
                          {item.badge}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${RISK_STYLES[item.riskLevel]}`}
                        >
                          {item.riskLevel} Impact
                        </span>
                      </div>

                      <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-base font-bold leading-snug text-[#111315] transition-colors duration-150 group-hover:text-[#0066cc]">
                        <Link href={`/benchmarks/${item.slug}`}>
                          {item.title}
                        </Link>
                      </h3>

                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#475059]">
                        {item.directAnswer}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#f0ede6] pt-3.5">
                      <span className="font-mono text-[11px] font-medium text-[#59626c]">
                        {item.primaryMetric}
                      </span>
                      <Link
                        href={`/benchmarks/${item.slug}`}
                        aria-label={`Read benchmark: ${item.title}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0066cc] transition-colors duration-150 hover:text-[#004c99] hover:underline hover:underline-offset-4"
                      >
                        Read guide
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        {/* LIVE DIAGNOSTIC CTA */}
        <section className="rounded-2xl bg-[#111315] p-6 text-[#faf9f6] sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold">
              Test these exact checks live on any public URL
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
              Run my server-side AI Crawler &amp; Googlebot 2 MB HTML Limit
              Auditor to measure raw uncompressed HTML bytes, non-JS heading
              visibility, JSON-LD blocks, and RFC 9309 policies across 11 bots.
            </p>
          </div>
          <Link
            href="/tools/geo-auditor"
            className="mt-5 inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0071e3] px-5 py-3 text-sm font-bold text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#1a82eb] active:scale-[0.97] sm:mt-0"
          >
            <Radar className="h-4 w-4" aria-hidden="true" />
            Launch GEO Auditor
          </Link>
        </section>
      </div>
    </div>
  );
}
