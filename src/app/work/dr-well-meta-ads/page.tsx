import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/SiteChrome";
import { PERSON, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Dr. Well Barcelona & 13-Account Meta Ads Consolidation (-21.3% CPA)",
  description:
    "SEAR case study: How killing fragmented remarketing (TRY 244.92/msg) and generic urgency ads across 27 Meta campaigns—and concentrating spend into 5 hyper-local & high-hook winners—cut cost per lead by 21.3% while generating 1,465 monthly conversations.",
  alternates: { canonical: "/work/dr-well-meta-ads" },
  openGraph: {
    type: "article",
    url: `${SITE_URL}/work/dr-well-meta-ads`,
    title: "Dr. Well Barcelona & 13-Account Meta Ads Consolidation (-21.3% CPA)",
    description:
      "SEAR case study: Consolidating 27 Meta campaigns into 5 hyper-local & pattern-interrupt winners to cut cost per lead by 21.3% across 1,465 monthly conversations.",
  },
};

const CAMPAIGN_TABLE = [
  {
    name: "Native Pattern-Interrupt Hook ('Cat Food / Kedi Mamasi')",
    role: "Winner — Scaled",
    cpa: "TRY 34.18",
    note: "High thumb-stop hook broke ad fatigue and drove top volume at less than half account avg.",
  },
  {
    name: "Bayrakli +7 km — Single-Treatment Double-Chin Laser",
    role: "Winner — Scaled",
    cpa: "TRY 36.32",
    note: "Hyper-local branch radius matched single high-intent treatment offer.",
  },
  {
    name: "Bostanli +10 km — Single-Treatment Solarium",
    role: "Winner — Scaled",
    cpa: "TRY 58.80",
    note: "Tight local proximity eliminated irrelevant city-wide impression waste.",
  },
  {
    name: "Classic 'Last Days' Urgency Promo",
    role: "Killed",
    cpa: "TRY 155.21",
    note: "Generic discount/urgency framing suffered severe audience skepticism.",
  },
  {
    name: "Men's Laser & Broad General-Service ABO",
    role: "Killed / Audited",
    cpa: "TRY 167.88",
    note: "0.57% CTR signaled weak offer-audience fit; dragged blended efficiency down.",
  },
  {
    name: "'Gift Treatment' Remarketing (1 of 5 competing RM campaigns)",
    role: "Killed",
    cpa: "TRY 244.92",
    note: "3.5x blended CPA; overlapped small local remarketing pools and cannibalized spend.",
  },
];

export default function DrWellCaseStudyPage() {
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
            name: "Dr. Well Barcelona Meta Ads Case Study",
            item: `${SITE_URL}/work/dr-well-meta-ads`,
          },
        ],
      },
      {
        "@type": "Article",
        headline: "Cutting Aesthetics Clinic Meta Ads Cost per Lead by 21.3% Through Consolidation",
        author: { "@type": "Person", name: PERSON.name, url: SITE_URL },
        datePublished: "2026-12-28",
        dateModified: "2026-12-28",
        mainEntityOfPage: `${SITE_URL}/work/dr-well-meta-ads`,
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
          SEAR Case Study · Paid Social &amp; Account Architecture
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-[#111315] sm:text-4xl">
          Dr. Well Barcelona: Cutting Cost per Conversation by -21.3% by Killing Fragmented
          Remarketing &amp; 22 Underperforming Campaigns
        </h1>
        <p className="mt-3 text-sm text-[#59626c]">
          Period: Feb – Mar 2025 (part of 13-account, $200K+ Meta Ads portfolio, Jan 2024 – Aug 2026)
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-[#e4e1d9] bg-white p-3.5">
            <dt className="text-[11px] font-medium text-[#59626c]">Cost / Conversation</dt>
            <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-xl font-extrabold text-[#111315]">
              -21.3%
            </dd>
            <p className="text-[11px] text-[#59626c]">TRY 89.86 to 70.73</p>
          </div>
          <div className="rounded-xl border border-[#e4e1d9] bg-white p-3.5">
            <dt className="text-[11px] font-medium text-[#59626c]">Monthly Lead Volume</dt>
            <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-xl font-extrabold text-[#111315]">
              1,465
            </dd>
            <p className="text-[11px] text-[#59626c]">Messaging conversations</p>
          </div>
          <div className="rounded-xl border border-[#e4e1d9] bg-white p-3.5">
            <dt className="text-[11px] font-medium text-[#59626c]">Impression Waste Cut</dt>
            <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-xl font-extrabold text-[#111315]">
              -20%
            </dd>
            <p className="text-[11px] text-[#59626c]">Higher intent per reach</p>
          </div>
          <div className="rounded-xl border border-[#e4e1d9] bg-white p-3.5">
            <dt className="text-[11px] font-medium text-[#59626c]">Top-5 Concentration</dt>
            <dd className="mt-1 font-[family-name:var(--font-jakarta)] text-xl font-extrabold text-[#111315]">
              ~50%
            </dd>
            <p className="text-[11px] text-[#59626c]">Of total monthly leads</p>
          </div>
        </dl>
      </header>

      <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#2c333a]">
        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            1. Situation — A 27-Campaign Account Starving Its Own Delivery
          </h2>
          <p className="mt-3">
            Dr. Well Barcelona (a multi-branch aesthetics clinic operating in Izmir) relied on Meta
            Ads messaging conversations as its primary booking pipeline. Entering March 2025,
            blended cost per messaging conversation sat at <strong>TRY 89.86</strong> across a
            sprawling structure of <strong>27 active campaigns</strong>—including{" "}
            <strong>five separate remarketing campaigns</strong> competing against each other for
            the same local audience pool, broad ABO general-service campaigns, and generic discount
            pushes.
          </p>
          <p className="mt-3">
            Because budget was splintered into dozens of thin buckets, ad sets struggled to
            accumulate consistent conversion signals while frequency spiked on exhausted local
            remarketing audiences. Impressions were high, but commercial booking intent per
            impression was bleeding margin.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            2. Strategic Edge &amp; Alternatives Deliberately Rejected
          </h2>
          <p className="mt-3">
            When local service accounts see rising CPA, the textbook agency reflex is to either
            launch deeper discount banners ("Last Days!"), add more interest-stacking ad sets, or
            pour more budget into remarketing because platform dashboards make warm pools look
            busy. I deliberately rejected all three:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Rejected aggressive remarketing expansion:</strong> Five concurrent
              remarketing campaigns inside a finite clinic catchment area were inflating CPMs and
              paying <strong>TRY 244.92/message</strong> for incremental noise.
            </li>
            <li>
              <strong>Rejected city-wide general-service ABO campaigns:</strong> Aesthetics buyers
              rarely cross an entire metropolitan area for a routine laser or solarium session;
              broad multi-service ads diluted relevance and pushed CTR down to 0.57%.
            </li>
            <li>
              <strong>Bet on hyper-local branch radius + single-treatment intent + native creative
              hooks:</strong> Instead of buying maximum impressions, I reduced total impressions by{" "}
              <strong>20%</strong> and concentrated spend on branch-radius single-treatment
              campaigns (<strong>Bayrakli +7 km Double-Chin Laser</strong>,{" "}
              <strong>Bostanli +10 km Solarium</strong>) alongside a pattern-interrupt native
              creative concept (<strong>&ldquo;Cat Food / Kedi Mamasi&rdquo;</strong>) that
              stopped scrolling without looking like a clinic flyer.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            3. Adversity — What Failed in Production &amp; Got Cut
          </h2>
          <p className="mt-3">
            Not every hypothesis worked, and keeping losing concepts running out of sunk-cost bias
            would have erased the month&apos;s gains. Three distinct segments broke efficiency and
            required hard stop-loss calls:
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#e4e1d9] bg-white">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-[#e4e1d9] bg-[#f3f1ec] text-[#111315]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Campaign / Concept</th>
                  <th className="px-4 py-3 font-semibold">Decision</th>
                  <th className="px-4 py-3 font-semibold">Cost / Msg</th>
                  <th className="px-4 py-3 font-semibold">Diagnostic Signal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efede7]">
                {CAMPAIGN_TABLE.map((row) => (
                  <tr key={row.name}>
                    <td className="px-4 py-3 font-medium text-[#111315]">{row.name}</td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          row.role.startsWith("Winner")
                            ? "rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800"
                            : "rounded-full bg-[#fef2f2] px-2.5 py-0.5 text-[11px] font-semibold text-[#b91c1c]"
                        }
                      >
                        {row.role}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold text-[#111315]">
                      {row.cpa}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#475059]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-[#475059]">
            The biggest surprise was how badly classic promotional urgency (&ldquo;Last Days&rdquo;,
            TRY 155.21) and &ldquo;Gift Treatment&rdquo; remarketing (TRY 244.92) performed compared
            to the non-promotional &ldquo;Cat Food&rdquo; pattern-interrupt hook (TRY 34.18)—a{" "}
            <strong>7.1x cost gap</strong> inside the exact same ad account.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            4. Anchored Results &amp; Portfolio Replication
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Blended efficiency:</strong> Cost per messaging conversation fell{" "}
              <strong>21.3%</strong> month-over-month (<strong>TRY 89.86 → TRY 70.73</strong>).
            </li>
            <li>
              <strong>Volume without impression bloat:</strong> Generated{" "}
              <strong>1,465 messaging conversations</strong> in March 2025 while cutting total
              impressions by <strong>20%</strong>.
            </li>
            <li>
              <strong>Pareto concentration:</strong> The top <strong>5 focused campaigns</strong>{" "}
              delivered nearly half of all 1,465 conversations.
            </li>
            <li>
              <strong>Replicated across 13 client accounts ($200K+ lifetime spend):</strong> Applied
              the same consolidation and monthly KPI audit framework to home/furniture retail
              accounts—delivering <strong>1,824 monthly messaging leads</strong> in August 2026
              across Yatas Bedding Kalkan (769 at TRY 77.84), Tire Home Mobilya (513 at TRY 64.61),
              and Fethiye Mobilya Dunyasi (542 at TRY 91.08) across 728K+ impressions, plus scaling
              niche retailer Nur Dogaltas to $1.9K/month spend.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#111315]">
            5. Reflection — What I Would Do Differently Next Time
          </h2>
          <p className="mt-3">
            Two honest gaps I would tighten immediately on a SaaS or DTC growth team today:
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            <li>
              <strong>Close the CRM revenue loop, not just conversation cost:</strong> Messaging
              conversations are a leading proxy; in a clinic or high-ticket B2C account, passing
              offline booked-appointment status back via Meta Conversions API (CAPI) with clean
              event deduplication prevents the algorithm from optimizing for cheap inquiries that
              never book.
            </li>
            <li>
              <strong>Enforce tighter learning-phase consolidation upfront:</strong> In higher-CPM
              US/UK auctions ($20–$28 CPM vs. Turkey&apos;s $3.50–$9 range), letting 27 campaigns
              fragment spend burns cash 3–5x faster. Starting consolidated (2–4 core campaigns with
              distinct creative angles) and running pre-defined stop-loss thresholds from week one
              protects contribution margin.
            </li>
          </ol>
        </section>
      </div>

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#e4e1d9] pt-8">
        <Link
          href="/work/karavan-yapi"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066cc] hover:text-[#004c99] hover:underline hover:underline-offset-4"
        >
          Next Case Study: Karavan Yapi Next.js Technical SEO &amp; GEO
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/tools/geo-auditor"
          className="rounded-lg bg-[#0066cc] px-4 py-2 text-xs font-semibold text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#0052a3] active:scale-[0.97]"
        >
          Try Live GEO Auditor
        </Link>
      </footer>
    </article>
  );
}
