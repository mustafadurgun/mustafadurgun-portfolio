import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  Globe,
  Mail,
  Radar,
  TrendingDown,
} from "lucide-react";
import { JsonLd } from "@/components/SiteChrome";
import { BENCHMARK_CLUSTERS, getBenchmarksByCluster } from "@/lib/benchmarks";
import { PERSON, SITE_URL } from "@/lib/site-config";

const CASE_STUDIES = [
  {
    slug: "/work/dr-well-meta-ads",
    tag: "Performance Marketing & Paid Consolidation",
    metric: "-21.3% CPA",
    metricSub: "1,465 leads/mo · -20% impressions",
    title: "Dr. Well Barcelona & 13-Account Meta Ads Consolidation ($200K+ Spend)",
    summary:
      "How killing fragmented remarketing (TRY 244.92/msg) and generic urgency ads across 27 campaigns—and concentrating spend into 5 hyper-local single-treatment + pattern-interrupt hook winners—cut blended cost per conversation from TRY 89.86 to TRY 70.73.",
    highlights: [
      "$200K+ lifetime Meta Ads spend across 13 client accounts",
      "Top 5 consolidated campaigns delivered nearly 50% of 1,465 monthly leads",
      "Replicated reporting discipline across 1,824 monthly home/furniture leads (Aug 2026)",
    ],
  },
  {
    slug: "/work/karavan-yapi",
    tag: "Technical SEO, GEO & Full-Stack Next.js CRO",
    metric: "100% SSR HTML",
    metricSub: "12 local/pillar URLs · 6 JSON-LD types",
    title: "Karavan Yapi: Zero-to-Production Next.js Platform, GEO Architecture & WhatsApp Funnel",
    summary:
      "Built a production Next.js App Router + Tailwind CSS renovation showroom site from scratch—complete with a 3-step interactive scope calculator, layered JSON-LD entities, AI crawler policies, and a live SSR hydration fix that restored 21 hidden headings to raw HTML.",
    highlights: [
      "Audited and resolved client-side scroll-mounting that hid 6 H2s & 15 H3s from non-JS bots",
      "HomeAndConstructionBusiness, OfferCatalog, FAQPage, Article, BreadcrumbList & ItemList Schema",
      "Explicit robots.txt rules for OAI-SearchBot, Claude-SearchBot, PerplexityBot & Googlebot",
    ],
  },
  {
    slug: "/work/geo-auditor-architecture",
    tag: "Technical SEO Engineering & Live Tooling",
    metric: "11 AI Bots",
    metricSub: "RFC 9309 + 2 MB Googlebot Cap",
    title: "AI Crawler Retrievability & Googlebot 2 MB HTML Limit Auditor",
    summary:
      "Why I built a deterministic server-side audit tool instead of another LLM wrapper—checking uncompressed HTML against Googlebot's Feb 2026 2 MB cap, non-JS AI bot retrievability, JSON-LD extraction, and RFC 9309 robots.txt precedence in under 3 seconds.",
    highlights: [
      "Separates AI Search/Citation bots from AI Training scrapers under strict RFC 9309 rules",
      "Catches SPA empty shells, raw-HTML noindex traps, and inline hydration bloat",
      "1-click live demo with SSRF protections, automated Node unit tests, and Markdown export",
    ],
  },
];

const FAQ_ITEMS = [
  {
    q: "How do time zone overlap and remote collaboration work from Izmir, Turkey (UTC+3)?",
    a: "I operate on an 11:00–20:00 TRT schedule, giving 8–9 hours of live daily overlap with UK/EU teams and 3–4 hours of daily live meeting overlap with US East Coast (ET) teams—paired with crisp async documentation for distributed teams.",
  },
  {
    q: "How can US, UK, or EU startups onboard and pay you?",
    a: "I am flexible on both paths: B2B contractor invoicing via a compliant Turkish sole proprietorship (Form W-8BEN for US entities with 0% US withholding; 0% VAT export invoices with EU Article 44 Reverse Charge notation; paid via Deel, Remote, or direct USD/EUR SWIFT wire) or full-time local payroll via EOR (Deel, Remote, Oyster).",
  },
  {
    q: "Why does your background include an architectural studio exit (2019–2024)?",
    a: "I co-founded and ran Co-Office Architecture for 4+ years—owning B2B client acquisition, P&L delivery, WordPress infrastructure, and Meta Ads—before completing a planned equity exit in Jan 2024 to move full-time into digital growth and web systems. After two+ years full-time across 13 client accounts, I am focused on a long-term specialist seat inside a remote product or growth team.",
  },
];

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* HERO */}
      <section className="border-b border-[#e4e1d9] bg-[#faf9f6]">
        <div className="mx-auto max-w-5xl px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#d6d2c7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#374151]">
            <span className="h-2 w-2 rounded-full bg-[#15803d]" aria-hidden="true" />
            <span>Open to Full-Time Remote Roles</span>
            <span className="text-[#cbd5e1]">|</span>
            <span>UTC+3 (EMEA/UK + 3–4h US ET)</span>
            <span className="text-[#cbd5e1]">|</span>
            <span>EOR or B2B (W-8BEN)</span>
          </div>

          <h1 className="mt-6 max-w-3xl font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-[#111315] sm:text-5xl sm:leading-[1.1]">
            Technical SEO, GEO &amp; Paid Growth—backed by production{" "}
            <span className="underline decoration-[#c8c3b8] decoration-[3px] underline-offset-[6px]">
              Next.js
            </span>{" "}
            shipping.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475059] sm:text-lg">
            I manage conversion-focused Meta Ads (<strong>$200K+</strong> spend across{" "}
            <strong>13 accounts</strong>, cutting cost per lead by <strong>-21.3%</strong>) and
            ship server-rendered Next.js pages, JSON-LD entity architectures, and CRO funnels
            end-to-end without waiting weeks on dev queues.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/tools/geo-auditor"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0066cc] px-5 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#0052a3] active:scale-[0.97]"
            >
              <Radar className="h-4 w-4" aria-hidden="true" />
              Test My Live GEO Auditor
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg border border-[#d6d2c7] bg-white px-5 py-3 text-sm font-semibold text-[#111315] transition-[border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#0066cc] hover:text-[#0066cc] active:scale-[0.97]"
            >
              Read 3 SEAR Case Studies
            </Link>
            <a
              href={PERSON.liveClientBuild}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[#0066cc] transition-colors duration-150 hover:text-[#004c99] hover:underline hover:underline-offset-4"
            >
              Live Client Build: karavanyapi.com
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* PROOF METRICS STRIP (W3C-Valid SSR <dl>/<dt>/<dd> Grid) */}
          <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-xl border border-[#e4e1d9] bg-white p-4">
              <dt className="text-xs font-medium text-[#59626c]">Managed Meta Ads Spend</dt>
              <dd className="mt-1">
                <span className="block font-[family-name:var(--font-jakarta)] text-2xl font-bold tabular-nums text-[#111315]">
                  $200K+
                </span>
                <span className="mt-0.5 block text-xs text-[#59626c]">
                  13 active client accounts
                </span>
              </dd>
            </div>
            <div className="rounded-xl border border-[#e4e1d9] bg-white p-4">
              <dt className="text-xs font-medium text-[#59626c]">Dr. Well Barcelona CPA</dt>
              <dd className="mt-1">
                <span className="block font-[family-name:var(--font-jakarta)] text-2xl font-bold tabular-nums text-[#111315]">
                  -21.3%
                </span>
                <span className="mt-0.5 block text-xs text-[#59626c]">
                  1,465 leads · -20% impressions
                </span>
              </dd>
            </div>
            <div className="rounded-xl border border-[#e4e1d9] bg-white p-4">
              <dt className="text-xs font-medium text-[#59626c]">Production Web &amp; GEO</dt>
              <dd className="mt-1">
                <span className="block font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[#111315]">
                  Next.js SSR
                </span>
                <span className="mt-0.5 block text-xs text-[#59626c]">
                  12 URLs · 6 JSON-LD types
                </span>
              </dd>
            </div>
            <div className="rounded-xl border border-[#e4e1d9] bg-white p-4">
              <dt className="text-xs font-medium text-[#59626c]">English (EF SET Verified)</dt>
              <dd className="mt-1">
                <span className="block font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[#111315]">
                  C1 Advanced
                </span>
                <a
                  href={PERSON.efSetCertUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-0.5 text-xs font-medium text-[#0066cc] transition-colors duration-150 hover:text-[#004c99] hover:underline hover:underline-offset-2"
                >
                  63/100 · C2 Listening
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* LIVE TOOL CALLOUT */}
      <section className="border-b border-[#e4e1d9] bg-[#111315] text-[#faf9f6]">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4da3ff]">
              Live Deterministic Tool · No Cloning Required
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-xl font-bold sm:text-2xl">
              Paste your own startup&apos;s URL into my AI Crawler &amp; 2 MB HTML Limit Auditor
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
              Test what non-JS AI bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot) actually
              extract from your raw HTML, check uncompressed HTML size against Googlebot&apos;s
              2 MB cap, validate JSON-LD entities, and inspect RFC 9309 robots.txt rules in 3 seconds.
            </p>
          </div>
          <Link
            href="/tools/geo-auditor"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0071e3] px-5 py-3 text-sm font-bold text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#1a82eb] active:scale-[0.97]"
          >
            Run a Free Audit
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* CASE STUDIES (SEAR FORMAT) */}
      <section id="work" className="border-b border-[#e4e1d9] bg-[#faf9f6] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#59626c]">
              Proof of Work · SEAR Case Studies
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-extrabold tracking-tight text-[#111315] sm:text-3xl">
              Decisions, rejected alternatives, real failures—and anchored outcomes.
            </h2>
            <p className="mt-2 text-sm text-[#475059]">
              Every write-up documents the concrete bottleneck, what we deliberately chose not to
              do, what broke mid-execution, and what I would change next.
            </p>
          </div>

          <div className="mt-10 grid gap-6">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.slug}
                className="group rounded-2xl border border-[#e4e1d9] bg-white p-6 transition-colors duration-150 hover:border-[#0066cc]/60 sm:p-8"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-2xl">
                    <span className="inline-block rounded-md bg-[#f3f1ec] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#374151]">
                      {cs.tag}
                    </span>
                    <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315] transition-colors duration-150 group-hover:text-[#0066cc]">
                      <Link href={cs.slug}>{cs.title}</Link>
                    </h3>
                  </div>

                  <div className="shrink-0 rounded-xl border border-[#e4e1d9] bg-[#faf9f6] px-4 py-2.5 sm:text-right">
                    <p className="font-[family-name:var(--font-jakarta)] text-lg font-extrabold text-[#111315]">
                      {cs.metric}
                    </p>
                    <p className="text-[11px] font-medium text-[#59626c]">{cs.metricSub}</p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#475059]">{cs.summary}</p>

                <ul className="mt-5 grid gap-2 border-t border-[#f0ede6] pt-4 sm:grid-cols-3 sm:gap-4">
                  {cs.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#374151]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111315]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <Link
                    href={cs.slug}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066cc] transition-colors duration-150 hover:text-[#004c99] hover:underline hover:underline-offset-4"
                  >
                    Read full SEAR case study
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMMATIC SEO PILOT SHOWCASE (25 BENCHMARKS) */}
      <section className="border-b border-[#e4e1d9] bg-white py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#59626c]">
                Programmatic SEO Pilot · 25 Static SSR Guides
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-extrabold tracking-tight text-[#111315]">
                Technical SEO &amp; GEO Engineering Benchmarks
              </h2>
              <p className="mt-2 text-sm text-[#475059]">
                25 zero-thin-content benchmark pages across 5 clusters—each with unique failure
                modes, diagnostic tables, production snippets, and CI uniqueness guards.
              </p>
            </div>
            <Link
              href="/benchmarks"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#0066cc]/30 bg-[#eef5ff] px-4 py-2.5 text-xs font-semibold text-[#0066cc] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#0066cc] hover:bg-[#dcebff] active:scale-[0.97]"
            >
              <BookOpen className="h-4 w-4 text-[#0066cc]" aria-hidden="true" />
              Browse all 25 benchmarks
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {BENCHMARK_CLUSTERS.map((cluster) => {
              const firstItem = getBenchmarksByCluster(cluster.id)[0];
              return (
                <div
                  key={cluster.id}
                  className="group flex flex-col justify-between rounded-xl border border-[#e4e1d9] bg-[#faf9f6] p-4 transition-colors duration-150 hover:border-[#0066cc]/50"
                >
                  <div>
                    <span className="font-mono text-[11px] font-semibold text-[#59626c]">
                      5 Guides
                    </span>
                    <h3 className="mt-1 font-[family-name:var(--font-jakarta)] text-sm font-bold text-[#111315]">
                      <Link
                        href={`/benchmarks#${cluster.id}`}
                        className="transition-colors duration-150 hover:text-[#0066cc]"
                      >
                        {cluster.shortName}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#475059]">
                      e.g.{" "}
                      <Link
                        href={`/benchmarks/${firstItem.slug}`}
                        className="font-medium text-[#0066cc] hover:text-[#004c99] hover:underline hover:underline-offset-2"
                      >
                        {firstItem.badge}
                      </Link>
                    </p>
                  </div>
                  <Link
                    href={`/benchmarks#${cluster.id}`}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0066cc] transition-colors duration-150 hover:text-[#004c99] hover:underline hover:underline-offset-4"
                  >
                    Explore cluster
                    <ArrowRight className="h-3 w-3 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="border-b border-[#e4e1d9] bg-white py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-extrabold tracking-tight text-[#111315]">
            Core Capabilities &amp; Production Stack
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-[#e4e1d9] bg-[#faf9f6] p-6">
              <div className="flex items-center gap-2 text-[#111315]">
                <Globe className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[#111315]">
                  Technical SEO &amp; GEO/AEO
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#475059]">
                Next.js App Router SSR/SSG crawlability, raw-HTML retrievability for non-JS AI
                search crawlers, multi-layer JSON-LD entity modeling, XML sitemaps, canonical
                hygiene, RFC 9309 robots.txt governance, Core Web Vitals, and Google Search Console.
              </p>
            </div>

            <div className="rounded-xl border border-[#e4e1d9] bg-[#faf9f6] p-6">
              <div className="flex items-center gap-2 text-[#111315]">
                <TrendingDown className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[#111315]">
                  Performance Marketing &amp; CRO
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#475059]">
                Meta Ads Manager ($200K+ across 13 client accounts), account consolidation for
                learning-phase efficiency, creative hook diagnostics, hyper-local &amp; B2C lead
                funnels, interactive pricing/quote calculators, GA4 measurement, and monthly KPI
                reporting.
              </p>
            </div>

            <div className="rounded-xl border border-[#e4e1d9] bg-[#faf9f6] p-6">
              <div className="flex items-center gap-2 text-[#111315]">
                <Radar className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[#111315]">
                  AI-Native Web Shipping
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#475059]">
                Shipping production Next.js + Tailwind CSS pages, automated audit utilities, and
                competitor research workflows using Claude Code, Codex, and Google Antigravity—with
                strict raw-HTML, Schema, and mobile CWV verification on every deploy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REMOTE LOGISTICS FAQ + CV DOWNLOADS */}
      <section id="contact" className="bg-[#faf9f6] py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#59626c]">
              Resumes &amp; Direct Contact
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-extrabold tracking-tight text-[#111315]">
              Ready to join a remote growth or search team.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475059]">
              Download the single-page ATS resume tailored to your open role, or reach out directly
              for a quick 15-minute intro or live teardown of your site.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href="/cv/Mustafa_Durgun_CV_Technical_SEO_GEO.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[#d6d2c7] bg-white px-4 py-3.5 text-sm font-semibold text-[#111315] transition-[border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#0066cc] hover:text-[#0066cc] active:scale-[0.98]"
              >
                <span className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-[#0066cc]" aria-hidden="true" />
                  CV — Technical SEO &amp; GEO Specialist (PDF)
                </span>
                <Download className="h-4 w-4 text-[#0066cc]" aria-hidden="true" />
              </a>

              <a
                href="/cv/Mustafa_Durgun_CV_Growth_CRO_AI.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[#d6d2c7] bg-white px-4 py-3.5 text-sm font-semibold text-[#111315] transition-[border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#0066cc] hover:text-[#0066cc] active:scale-[0.98]"
              >
                <span className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-[#0066cc]" aria-hidden="true" />
                  CV — Growth Marketer &amp; AI-Native CRO (PDF)
                </span>
                <Download className="h-4 w-4 text-[#0066cc]" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${PERSON.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0066cc] px-4 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#0052a3] active:scale-[0.97]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {PERSON.email}
              </a>
              <a
                href={PERSON.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6d2c7] bg-white px-4 py-2.5 text-sm font-semibold text-[#0066cc] transition-[border-color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#0066cc] hover:bg-[#eef5ff] active:scale-[0.97]"
              >
                LinkedIn Profile
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[#111315]">
              Remote Hiring &amp; Contracting FAQ
            </h3>
            <div className="mt-4 space-y-4">
              {FAQ_ITEMS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-[#e4e1d9] bg-white p-5"
                >
                  <h4 className="text-sm font-bold text-[#111315]">{item.q}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#475059]">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
