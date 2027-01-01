"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Radar,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import type { GeoAuditReport } from "@/lib/geo-audit";

const PRESETS = [
  { label: "karavanyapi.com (My Client Build)", url: "https://karavanyapi.com/" },
  { label: "karavanyapi.com/banyo-tadilati-rehberi/", url: "https://karavanyapi.com/banyo-tadilati-rehberi/" },
  { label: "vercel.com", url: "https://vercel.com/" },
  { label: "linear.app", url: "https://linear.app/" },
];

export default function GeoAuditorClient({ initialUrl }: { initialUrl?: string }) {
  const [url, setUrl] = useState(initialUrl || "https://karavanyapi.com/");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<GeoAuditReport | null>(null);
  const [copied, setCopied] = useState(false);

  async function runAudit(target: string) {
    const clean = target.trim();
    if (!clean) return;
    setUrl(clean);
    setLoading(true);
    setError(null);
    setCopied(false);

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: clean }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Audit failed. Please check the URL and try again.");
        setReport(null);
      } else {
        setReport(data as GeoAuditReport);
      }
    } catch {
      setError("Network error while contacting the audit endpoint.");
      setReport(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (initialUrl) {
      void runAudit(initialUrl);
    }
  }, [initialUrl]);

  async function handleCopyMarkdown() {
    if (!report) return;
    try {
      await navigator.clipboard.writeText(report.markdownTeardown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  const scoreColor =
    !report
      ? "text-[#111315]"
      : report.score >= 85
      ? "text-[#15803d]"
      : report.score >= 65
      ? "text-[#b45309]"
      : "text-[#b91c1c]";

  return (
    <div className="mt-8">
      {/* INPUT FORM */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runAudit(url);
        }}
        className="rounded-2xl border border-[#d6d2c7] bg-white p-5 shadow-xs sm:p-6"
      >
        <label htmlFor="audit-url" className="block text-xs font-semibold uppercase tracking-wider text-[#475059]">
          Target Webpage URL (Public HTTPS/HTTP)
        </label>
        <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
          <input
            id="audit-url"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://yourstartup.com/pricing"
            className="w-full rounded-lg border border-[#d6d2c7] bg-[#faf9f6] px-4 py-3 font-mono text-sm text-[#111315] outline-none transition-colors duration-150 focus:border-[#0066cc] focus:bg-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0066cc] px-6 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#0052a3] active:scale-[0.97] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Auditing...
              </>
            ) : (
              <>
                <Radar className="h-4 w-4" aria-hidden="true" />
                Run Audit
              </>
            )}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-[#59626c]">1-click presets:</span>
          {PRESETS.map((p) => (
            <button
              key={p.url}
              type="button"
              disabled={loading}
              onClick={() => void runAudit(p.url)}
              className="rounded-full border border-[#d6d2c7] bg-[#faf9f6] px-3 py-1 text-xs font-medium text-[#0066cc] transition-[border-color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#0066cc] hover:bg-[#eef5ff] active:scale-[0.97] disabled:opacity-50"
            >
              {p.label}
            </button>
          ))}
        </div>
      </form>

      {error ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl border border-[#fecaca] bg-[#fef2f2] p-4 text-sm text-[#991b1b]"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Audit could not complete</p>
            <p className="mt-0.5 text-xs">{error}</p>
          </div>
        </div>
      ) : null}

      {report ? (
        <div className="mt-8 space-y-6">
          {/* SCORE & SUMMARY BAR */}
          <div className="rounded-2xl border border-[#e4e1d9] bg-white p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-xs text-[#59626c]">
                  HTTP {report.httpStatus} · {report.fetchTimeMs} ms · Audited{" "}
                  {new Date(report.fetchedAt).toLocaleTimeString()}
                </p>
                <h2 className="mt-1 break-all font-[family-name:var(--font-jakarta)] text-lg font-bold text-[#111315]">
                  {report.finalUrl}
                </h2>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#59626c]">
                    Retrievability Score
                  </p>
                  <p className={`font-[family-name:var(--font-jakarta)] text-3xl font-extrabold ${scoreColor}`}>
                    {report.score}
                    <span className="text-base font-semibold text-[#94a3b8]">/100</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0066cc]/30 bg-[#eef5ff] px-3.5 py-2.5 text-xs font-semibold text-[#0066cc] transition-[border-color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#0066cc] hover:bg-[#dcebff] active:scale-[0.97]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#15803d]" aria-hidden="true" />
                      Copied Markdown
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Teardown
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 4 CORE DIAGNOSTIC METRICS */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-[#efede7] bg-[#faf9f6] p-3.5">
                <p className="text-[11px] font-medium text-[#59626c]">Raw HTML Size (2 MB Cap)</p>
                <p
                  className={`mt-1 font-mono text-lg font-bold ${
                    report.htmlSize.exceedsTwoMb ? "text-[#b91c1c]" : "text-[#111315]"
                  }`}
                >
                  {report.htmlSize.kb} KB
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#e4e1d9]">
                  <div
                    className={`h-full rounded-full ${
                      report.htmlSize.exceedsTwoMb
                        ? "bg-[#b91c1c]"
                        : report.htmlSize.percentOfTwoMbLimit >= 65
                        ? "bg-[#d97706]"
                        : "bg-[#15803d]"
                    }`}
                    style={{ width: `${Math.min(100, report.htmlSize.percentOfTwoMbLimit)}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-[#59626c]">
                  {report.htmlSize.percentOfTwoMbLimit}% of 2,048 KB · {report.htmlSize.inlineScriptPercent}% inline JS
                </p>
              </div>

              <div className="rounded-xl border border-[#efede7] bg-[#faf9f6] p-3.5">
                <p className="text-[11px] font-medium text-[#59626c]">Non-JS Visible Words</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#111315]">
                  {report.rawHtml.wordCount.toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] text-[#59626c]">
                  {report.rawHtml.h1Count} H1 · {report.rawHtml.emptyHeadingCount} empty H1–H3
                </p>
              </div>

              <div className="rounded-xl border border-[#efede7] bg-[#faf9f6] p-3.5">
                <p className="text-[11px] font-medium text-[#59626c]">JSON-LD in Raw HTML</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#111315]">
                  {report.structuredData.validCount}/{report.structuredData.blockCount} valid
                </p>
                <p className="mt-1 truncate text-[11px] text-[#59626c]">
                  {report.structuredData.allTypes.length > 0
                    ? report.structuredData.allTypes.join(", ")
                    : "No schema found"}
                </p>
              </div>

              <div className="rounded-xl border border-[#efede7] bg-[#faf9f6] p-3.5">
                <p className="text-[11px] font-medium text-[#59626c]">AI Search Bots Allowed</p>
                <p
                  className={`mt-1 font-mono text-lg font-bold ${
                    report.robotsTxt.blockedSearchBots.length > 0
                      ? "text-[#b91c1c]"
                      : "text-[#15803d]"
                  }`}
                >
                  {6 - report.robotsTxt.blockedSearchBots.length}/6
                </p>
                <p className="mt-1 text-[11px] text-[#59626c]">
                  {report.robotsTxt.blockedTrainingBots.length}/5 training bots blocked
                </p>
              </div>
            </div>
          </div>

          {/* PRIORITY FINDINGS */}
          <div className="rounded-2xl border border-[#e4e1d9] bg-white p-6">
            <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[#111315]">
              Deterministic Findings
            </h3>
            <ul className="mt-4 space-y-3">
              {report.findings.map((f, idx) => {
                const Icon =
                  f.severity === "critical"
                    ? XCircle
                    : f.severity === "warning"
                    ? AlertTriangle
                    : CheckCircle2;
                const style =
                  f.severity === "critical"
                    ? "border-[#fecaca] bg-[#fef2f2] text-[#991b1b]"
                    : f.severity === "warning"
                    ? "border-[#fde68a] bg-[#fffbeb] text-[#92400e]"
                    : "border-[#bbf7d0] bg-[#f0fdf4] text-[#166534]";

                return (
                  <li key={`${f.category}-${idx}`} className={`rounded-xl border p-4 ${style}`}>
                    <div className="flex items-start gap-2.5">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-bold">
                          <span className="mr-2 font-mono text-[11px] uppercase opacity-80">
                            [{f.category}]
                          </span>
                          {f.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed opacity-90">{f.detail}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* 11-BOT RFC 9309 ROBOTS.TXT MATRIX */}
          <div className="rounded-2xl border border-[#e4e1d9] bg-white p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[#111315]">
                AI Crawler Governance Matrix (RFC 9309 Precedence)
              </h3>
              <span className="font-mono text-xs text-[#59626c]">
                {report.robotsTxt.url} ({report.robotsTxt.status ?? "unreachable"})
              </span>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-[#e4e1d9] bg-[#faf9f6] text-[#111315]">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold">User-Agent</th>
                    <th className="px-3 py-2.5 font-semibold">Category</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                    <th className="px-3 py-2.5 font-semibold">Matched Group &amp; Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efede7]">
                  {report.robotsTxt.decisions.map((d) => (
                    <tr key={d.agent}>
                      <td className="px-3 py-2.5 font-mono text-xs font-semibold text-[#111315]">
                        {d.agent}
                        <span className="ml-1.5 font-sans font-normal text-[#64748b]">
                          ({d.owner})
                        </span>
                      </td>
                      <td className="px-3 py-2.5">
                        <span
                          className={
                            d.category === "search"
                              ? "rounded-md bg-[#eff6ff] px-2 py-0.5 text-[11px] font-semibold text-[#1d4ed8]"
                              : "rounded-md bg-[#f3f1ec] px-2 py-0.5 text-[11px] font-semibold text-[#475059]"
                          }
                        >
                          {d.category === "search" ? "Search / Citation" : "Model Training"}
                        </span>
                      </td>
                      <td className="px-3 py-2.5">
                        <span
                          className={
                            d.allowed
                              ? "inline-flex items-center gap-1 font-semibold text-[#15803d]"
                              : "inline-flex items-center gap-1 font-semibold text-[#b91c1c]"
                          }
                        >
                          {d.allowed ? "Allowed" : "Blocked"}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-[#475059]">
                        [{d.matchedGroup}] {d.matchedRule}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* RAW HTML METADATA & HEADING OUTLINE */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#e4e1d9] bg-white p-6">
              <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[#111315]">
                Raw HTML Metadata &amp; Crawl Signals
              </h3>
              <dl className="mt-4 space-y-3 text-xs">
                <div>
                  <dt className="font-semibold text-[#59626c]">Title ({report.rawHtml.titleLength} chars)</dt>
                  <dd className="mt-0.5 text-[#111315]">{report.rawHtml.title || "Missing"}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#59626c]">
                    Meta Description ({report.rawHtml.metaDescriptionLength} chars)
                  </dt>
                  <dd className="mt-0.5 text-[#111315]">
                    {report.rawHtml.metaDescription || "Missing"}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#59626c]">Canonical</dt>
                  <dd className="mt-0.5 break-all font-mono text-[#111315]">
                    {report.rawHtml.canonical || "Missing"}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <dt className="font-semibold text-[#59626c]">HTML Lang / OG</dt>
                    <dd className="mt-0.5 font-mono text-[#111315]">
                      {report.rawHtml.htmlLang || "unset"} · OG{" "}
                      {report.rawHtml.hasOpenGraph ? "present" : "missing"}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#59626c]">Images in Raw HTML</dt>
                    <dd className="mt-0.5 font-mono text-[#111315]">
                      {report.rawHtml.imagesTotal} total · {report.rawHtml.imagesMissingAlt} no alt
                    </dd>
                  </div>
                </div>
                <div>
                  <dt className="font-semibold text-[#59626c]">JSON-LD Entities Found</dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {report.structuredData.allTypes.length > 0 ? (
                      report.structuredData.allTypes.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-[#f3f1ec] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#111315]"
                        >
                          {t}
                        </span>
                      ))
                    ) : (
                      <span className="text-[#b91c1c]">None detected in initial HTML</span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[#e4e1d9] bg-white p-6">
              <h3 className="font-[family-name:var(--font-jakarta)] text-base font-bold text-[#111315]">
                Raw HTML Heading Outline (First 30 H1–H3)
              </h3>
              {report.rawHtml.headings.length === 0 ? (
                <p className="mt-4 text-xs text-[#b91c1c]">
                  Zero H1/H2/H3 tags found in initial HTML.
                </p>
              ) : (
                <ul className="mt-4 max-h-72 space-y-1.5 overflow-y-auto pr-1 text-xs">
                  {report.rawHtml.headings.map((h, i) => (
                    <li
                      key={`${h.level}-${i}`}
                      className="flex items-start gap-2 rounded-md px-2 py-1 odd:bg-[#faf9f6]"
                    >
                      <span className="shrink-0 rounded bg-[#111315] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                        H{h.level}
                      </span>
                      <span className={h.empty ? "italic text-[#b91c1c]" : "text-[#1f2937]"}>
                        {h.empty ? "(empty in raw HTML — possible client hydration gap)" : h.text}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
