import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Radar,
} from "lucide-react";
import { JsonLd } from "@/components/SiteChrome";
import {
  BENCHMARK_LAST_MODIFIED,
  BENCHMARKS,
  getBenchmarkBySlug,
  getBenchmarksByCluster,
  getClusterById,
} from "@/lib/benchmarks";
import { PERSON, SITE_URL } from "@/lib/site-config";

export function generateStaticParams() {
  return BENCHMARKS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const benchmark = getBenchmarkBySlug(slug);
  if (!benchmark) {
    return { title: "Benchmark Not Found" };
  }

  return {
    title: benchmark.title,
    description: benchmark.metaDescription,
    alternates: { canonical: `/benchmarks/${benchmark.slug}` },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/benchmarks/${benchmark.slug}`,
      title: benchmark.title,
      description: benchmark.metaDescription,
    },
  };
}

export default async function BenchmarkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const benchmark = getBenchmarkBySlug(slug);
  if (!benchmark) {
    notFound();
  }

  const cluster = getClusterById(benchmark.clusterId);
  const siblings = getBenchmarksByCluster(benchmark.clusterId).filter(
    (item) => item.slug !== benchmark.slug
  );
  const currentIndex = BENCHMARKS.findIndex((b) => b.slug === benchmark.slug);
  const prevItem = currentIndex > 0 ? BENCHMARKS[currentIndex - 1] : null;
  const nextItem =
    currentIndex < BENCHMARKS.length - 1 ? BENCHMARKS[currentIndex + 1] : null;

  const pageUrl = `${SITE_URL}/benchmarks/${benchmark.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        headline: benchmark.title,
        description: benchmark.metaDescription,
        url: pageUrl,
        datePublished: BENCHMARK_LAST_MODIFIED,
        dateModified: BENCHMARK_LAST_MODIFIED,
        inLanguage: "en",
        author: { "@id": `${SITE_URL}/#person` },
        publisher: { "@id": `${SITE_URL}/#person` },
        articleSection: cluster.name,
        about: benchmark.badge,
      },
      {
        "@type": "FAQPage",
        mainEntity: benchmark.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Benchmarks",
            item: `${SITE_URL}/benchmarks`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: benchmark.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <JsonLd data={structuredData} />

      {/* BREADCRUMB */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-[#59626c]"
      >
        <Link href="/" className="text-[#0066cc] hover:underline">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href="/benchmarks"
          className="text-[#0066cc] hover:underline"
        >
          Benchmarks
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={`/benchmarks#${cluster.id}`}
          className="font-medium text-[#0066cc] hover:underline"
        >
          {cluster.shortName}
        </Link>
      </nav>

      {/* HEADER */}
      <header className="mt-5 border-b border-[#e4e1d9] pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[#f3f1ec] px-2.5 py-1 font-mono text-xs font-semibold text-[#111315]">
            {benchmark.badge}
          </span>
          <span className="rounded-md border border-[#d6d2c7] bg-white px-2.5 py-1 font-mono text-xs font-semibold text-[#111315]">
            Target: {benchmark.primaryMetric}
          </span>
          <span className="font-mono text-xs text-[#59626c]">
            Updated {BENCHMARK_LAST_MODIFIED} · By {PERSON.name}
          </span>
        </div>

        <h1 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-[#111315] sm:text-4xl">
          {benchmark.title}
        </h1>

        {/* MODULAR GEO DIRECT ANSWER */}
        <div className="mt-6 rounded-2xl border border-[#0066cc]/20 bg-[#eef5ff]/70 p-5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0066cc]">
            Direct Engineering Answer
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#111315] sm:text-base">
            {benchmark.directAnswer}
          </p>
        </div>
      </header>

      {/* FAILURE MODES */}
      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
          <AlertTriangle
            className="h-5 w-5 text-amber-700"
            aria-hidden="true"
          />
          Common Production Failure Modes
        </h2>
        <ul className="mt-4 space-y-3">
          {benchmark.failureModes.map((mode) => (
            <li
              key={mode}
              className="rounded-xl border border-[#e4e1d9] bg-white p-4 text-sm leading-relaxed text-[#374151]"
            >
              {mode}
            </li>
          ))}
        </ul>
      </section>

      {/* DIAGNOSTIC CHECKLIST TABLE */}
      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
          <CheckCircle2 className="h-5 w-5 text-[#111315]" aria-hidden="true" />
          Pass / Fail Diagnostic Checklist
        </h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-[#e4e1d9] bg-white">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead className="border-b border-[#e4e1d9] bg-[#f3f1ec] text-xs font-bold uppercase tracking-wide text-[#374151]">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Technical Signal
                </th>
                <th scope="col" className="px-4 py-3">
                  Production Target
                </th>
                <th scope="col" className="px-4 py-3">
                  Verification Method
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0ede6] text-xs sm:text-sm">
              {benchmark.diagnosticChecklist.map((row) => (
                <tr key={row.signal}>
                  <td className="px-4 py-3.5 font-semibold text-[#111315]">
                    {row.signal}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-[#111315]">
                    {row.target}
                  </td>
                  <td className="px-4 py-3.5 text-[#475059]">
                    {row.verification}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CODE / CONFIG SNIPPET */}
      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
          <Code2 className="h-5 w-5 text-[#111315]" aria-hidden="true" />
          Reference Implementation
        </h2>
        <div className="mt-4 overflow-hidden rounded-2xl border border-[#1f2426] bg-[#111315] text-[#faf9f6]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-xs text-[#cbd5e1]">
            <span>{benchmark.codeSnippet.label}</span>
            <span className="uppercase text-[#4da3ff]">
              {benchmark.codeSnippet.language}
            </span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#f3f4f6]">
            <code>{benchmark.codeSnippet.code}</code>
          </pre>
        </div>
      </section>

      {/* LIVE TOOL + OPTIONAL CASE STUDY CTA */}
      <section className="mt-10 rounded-2xl border border-[#e4e1d9] bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[#111315]">
              Verify your own domain against these checks
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#475059]">
              Inspect raw uncompressed HTML size, non-JS heading extraction,
              JSON-LD entities, and 11 AI crawler rules in under 3 seconds.
            </p>
          </div>
          <Link
            href="/tools/geo-auditor"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0066cc] px-4 py-2.5 text-xs font-semibold text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#0052a3] active:scale-[0.97]"
          >
            <Radar className="h-4 w-4" aria-hidden="true" />
            Open Live GEO Auditor
          </Link>
        </div>
        {benchmark.relatedCaseStudy ? (
          <div className="mt-4 border-t border-[#f0ede6] pt-4">
            <Link
              href={benchmark.relatedCaseStudy.href}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0066cc] hover:text-[#004c99] hover:underline hover:underline-offset-4"
            >
              {benchmark.relatedCaseStudy.label}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : null}
      </section>

      {/* DOM-VISIBLE FAQ SECTION */}
      <section className="mt-10">
        <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
          Frequently Asked Technical Questions
        </h2>
        <div className="mt-4 space-y-3">
          {benchmark.faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-xl border border-[#e4e1d9] bg-white p-5"
            >
              <h3 className="text-sm font-bold text-[#111315]">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475059]">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CLUSTER SIBLING LINKS (HUB-AND-SPOKE INTERNAL LINKING) */}
      <section className="mt-12 border-t border-[#e4e1d9] pt-8">
        <h2 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[#111315]">
          More in {cluster.name}
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {siblings.map((item) => (
            <Link
              key={item.slug}
              href={`/benchmarks/${item.slug}`}
              className="group rounded-xl border border-[#e4e1d9] bg-white p-4 transition-colors duration-150 hover:border-[#0066cc]/60"
            >
              <span className="font-mono text-[11px] font-semibold text-[#0066cc]">
                {item.badge}
              </span>
              <p className="mt-1 text-sm font-bold text-[#111315]">
                {item.title}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* PREV / NEXT NAVIGATION */}
      <nav
        aria-label="Adjacent benchmarks"
        className="mt-10 flex flex-col gap-3 border-t border-[#e4e1d9] pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        {prevItem ? (
          <Link
            href={`/benchmarks/${prevItem.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#0066cc] hover:text-[#004c99] hover:underline"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{prevItem.title}</span>
          </Link>
        ) : (
          <Link
            href="/benchmarks"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#0066cc] hover:underline"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>All 25 Benchmarks</span>
          </Link>
        )}

        {nextItem ? (
          <Link
            href={`/benchmarks/${nextItem.slug}`}
            className="inline-flex items-center justify-end gap-2 text-xs font-semibold text-[#0066cc] hover:text-[#004c99] hover:underline sm:text-right"
          >
            <span>{nextItem.title}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        ) : (
          <Link
            href="/benchmarks"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#0066cc] hover:underline"
          >
            <span>Back to Benchmarks Hub</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  );
}
