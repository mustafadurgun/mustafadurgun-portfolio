import test from "node:test";
import assert from "node:assert/strict";
import {
  analyzeHtmlAndRobots,
  evaluateRobotsForAgent,
  normalizeAndValidateUrl,
  parseRobotsTxt,
  TRACKED_CRAWLERS,
  GOOGLEBOT_HTML_LIMIT_BYTES,
} from "./geo-audit.ts";

test("blocks localhost and private RFC1918 networks (SSRF protection)", () => {
  assert.throws(() => normalizeAndValidateUrl("http://localhost:3000"), /public domain|blocked/i);
  assert.throws(() => normalizeAndValidateUrl("http://127.0.0.1/admin"), /blocked/i);
  assert.throws(() => normalizeAndValidateUrl("http://169.254.169.254/latest/meta-data"), /blocked/i);
  assert.throws(() => normalizeAndValidateUrl("http://192.168.1.10/"), /blocked/i);
  assert.throws(() => normalizeAndValidateUrl("ftp://example.com"), /Only http/i);

  const valid = normalizeAndValidateUrl("karavanyapi.com");
  assert.equal(valid.href, "https://karavanyapi.com/");
});

test("enforces RFC 9309 precedence: specific agent overrides *, longest path wins, Allow beats Disallow on tie", () => {
  const robots = parseRobotsTxt(`
    User-agent: *
    Disallow: /

    User-agent: OAI-SearchBot
    Disallow: /private/
    Allow: /private/pricing
    Disallow: /pricing
    Allow: /pricing

    User-agent: GPTBot
    Disallow: /
  `);

  const oai = TRACKED_CRAWLERS.find((c) => c.agent === "OAI-SearchBot")!;
  const gpt = TRACKED_CRAWLERS.find((c) => c.agent === "GPTBot")!;
  const claudeSearch = TRACKED_CRAWLERS.find((c) => c.agent === "Claude-SearchBot")!;

  // Specific group overrides wildcard Disallow: /
  assert.equal(evaluateRobotsForAgent(robots, oai, "/").allowed, true);
  // Longest match wins (/private/pricing beats /private/)
  assert.equal(evaluateRobotsForAgent(robots, oai, "/private/pricing").allowed, true);
  assert.equal(evaluateRobotsForAgent(robots, oai, "/private/secret").allowed, false);
  // Exact tie: Allow wins over Disallow
  assert.equal(evaluateRobotsForAgent(robots, oai, "/pricing").allowed, true);
  // Training bot explicitly blocked
  assert.equal(evaluateRobotsForAgent(robots, gpt, "/").allowed, false);
  // Unlisted bot falls back to *
  assert.equal(evaluateRobotsForAgent(robots, claudeSearch, "/").allowed, false);
});

test("flags SPA shell, empty headings, raw noindex, and missing JSON-LD", () => {
  const spaHtml = `<!doctype html>
    <html lang="en">
      <head>
        <title>SaaS Pricing</title>
        <meta name="robots" content="noindex" />
      </head>
      <body>
        <div id="__next"><h1></h1><h2></h2></div>
        <script>window.__DATA__ = "${"x".repeat(5000)}";</script>
      </body>
    </html>`;

  const report = analyzeHtmlAndRobots({
    requestedUrl: "https://example.com/pricing",
    finalUrl: "https://example.com/pricing",
    httpStatus: 200,
    html: spaHtml,
    xRobotsTag: null,
    robotsTxtRaw: "User-agent: *\nAllow: /",
    robotsTxtStatus: 200,
    robotsTxtUrl: "https://example.com/robots.txt",
    fetchTimeMs: 120,
  });

  assert.equal(report.rawHtml.rawNoindexDetected, true);
  assert.equal(report.rawHtml.spaShellSuspected, true);
  assert.equal(report.rawHtml.emptyHeadingCount, 2);
  assert.equal(report.structuredData.blockCount, 0);
  assert.ok(report.score < 50);
});

test("flags HTML exceeding Googlebot 2 MB uncompressed cutoff and parses valid JSON-LD @graph", () => {
  const filler = "a".repeat(GOOGLEBOT_HTML_LIMIT_BYTES + 10_000);
  const bigHtml = `<!doctype html>
    <html lang="en">
      <head>
        <title>Heavy Page</title>
        <meta name="description" content="Testing 2MB limit" />
        <link rel="canonical" href="https://example.com/heavy" />
        <script type="application/ld+json">
          {"@context":"https://schema.org","@graph":[{"@type":"Organization","name":"Demo"},{"@type":"FAQPage"}]}
        </script>
      </head>
      <body>
        <h1>Heavy SSR Page</h1>
        <p>${"seo ".repeat(300)}</p>
        <!-- ${filler} -->
      </body>
    </html>`;

  const report = analyzeHtmlAndRobots({
    requestedUrl: "https://example.com/heavy",
    finalUrl: "https://example.com/heavy",
    httpStatus: 200,
    html: bigHtml,
    xRobotsTag: null,
    robotsTxtRaw: "User-agent: *\nAllow: /",
    robotsTxtStatus: 200,
    robotsTxtUrl: "https://example.com/robots.txt",
    fetchTimeMs: 250,
  });

  assert.equal(report.htmlSize.exceedsTwoMb, true);
  assert.deepEqual(report.structuredData.allTypes.sort(), ["FAQPage", "Organization"]);
  assert.ok(report.findings.some((f) => f.category === "2MB Limit" && f.severity === "critical"));
});
