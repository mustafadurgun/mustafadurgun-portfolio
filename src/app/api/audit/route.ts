import { NextResponse } from "next/server";
import dns from "node:dns/promises";
import {
  analyzeHtmlAndRobots,
  isPrivateOrUnsafeHost,
  normalizeAndValidateUrl,
} from "@/lib/geo-audit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_READ_BYTES = 5 * 1024 * 1024; // 5 MB safety cap so we can measure >2 MB HTML safely without OOM
const USER_AGENT =
  "Mozilla/5.0 (compatible; MustafaDurgun-GEO-Auditor/1.0; +https://mustafadurgun.dev/tools/geo-auditor)";

async function assertDnsIsPublic(hostname: string): Promise<void> {
  try {
    const records = await dns.lookup(hostname, { all: true });
    for (const rec of records) {
      if (isPrivateOrUnsafeHost(rec.address)) {
        throw new Error("Resolved IP belongs to a private or reserved network.");
      }
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes("private")) {
      throw err;
    }
    // Let fetch surface genuine DNS failure clearly
  }
}

async function readTextWithLimit(res: Response, maxBytes: number): Promise<string> {
  if (!res.body) return "";
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      total += value.byteLength;
      if (total > maxBytes) {
        const remaining = maxBytes - (total - value.byteLength);
        if (remaining > 0) chunks.push(value.subarray(0, remaining));
        await reader.cancel();
        break;
      }
      chunks.push(value);
    }
  }
  return Buffer.concat(chunks).toString("utf8");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as { url?: string } | null;
    if (!body?.url || typeof body.url !== "string") {
      return NextResponse.json(
        { error: "Please provide a valid URL in the request body." },
        { status: 400 }
      );
    }

    const targetUrl = normalizeAndValidateUrl(body.url);
    await assertDnsIsPublic(targetUrl.hostname);

    const start = Date.now();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10_000);

    let htmlRes: Response;
    try {
      htmlRes = await fetch(targetUrl.href, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
          "Accept-Language": "en-US,en;q=0.9",
        },
        cache: "no-store",
      });
    } finally {
      clearTimeout(timer);
    }

    const finalUrlObj = normalizeAndValidateUrl(htmlRes.url || targetUrl.href);
    const contentType = (htmlRes.headers.get("content-type") || "").toLowerCase();
    if (contentType && !contentType.includes("text/html") && !contentType.includes("application/xhtml")) {
      return NextResponse.json(
        { error: `URL returned non-HTML content (${contentType}). Please audit an HTML webpage.` },
        { status: 422 }
      );
    }

    const html = await readTextWithLimit(htmlRes, MAX_READ_BYTES);
    const fetchTimeMs = Date.now() - start;

    // Fetch /robots.txt on final origin
    const robotsUrl = `${finalUrlObj.origin}/robots.txt`;
    let robotsRaw: string | null = null;
    let robotsStatus: number | null = null;
    try {
      const rCtrl = new AbortController();
      const rTimer = setTimeout(() => rCtrl.abort(), 5_000);
      try {
        const rRes = await fetch(robotsUrl, {
          method: "GET",
          redirect: "follow",
          signal: rCtrl.signal,
          headers: { "User-Agent": USER_AGENT },
          cache: "no-store",
        });
        robotsStatus = rRes.status;
        if (rRes.ok) {
          robotsRaw = await readTextWithLimit(rRes, 512 * 1024);
        }
      } finally {
        clearTimeout(rTimer);
      }
    } catch {
      robotsRaw = null;
      robotsStatus = null;
    }

    const report = analyzeHtmlAndRobots({
      requestedUrl: targetUrl.href,
      finalUrl: finalUrlObj.href,
      httpStatus: htmlRes.status,
      html,
      xRobotsTag: htmlRes.headers.get("x-robots-tag"),
      robotsTxtRaw: robotsRaw,
      robotsTxtStatus: robotsStatus,
      robotsTxtUrl: robotsUrl,
      fetchTimeMs,
    });

    return NextResponse.json(report, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.name === "AbortError"
          ? "Target server timed out after 10 seconds."
          : err.message
        : "Unexpected error auditing this URL.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
