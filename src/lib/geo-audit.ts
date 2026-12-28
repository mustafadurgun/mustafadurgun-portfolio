import * as cheerio from "cheerio";

export const GOOGLEBOT_HTML_LIMIT_BYTES = 2 * 1024 * 1024; // 2 MB uncompressed HTML cap (Feb 2026 spec)

export type CrawlerCategory = "search" | "training";

export interface TrackedCrawler {
  agent: string;
  owner: string;
  category: CrawlerCategory;
  purpose: string;
}

export const TRACKED_CRAWLERS: TrackedCrawler[] = [
  { agent: "Googlebot", owner: "Google", category: "search", purpose: "Core Search & AI Overviews" },
  { agent: "OAI-SearchBot", owner: "OpenAI", category: "search", purpose: "ChatGPT Search indexing" },
  { agent: "ChatGPT-User", owner: "OpenAI", category: "search", purpose: "Live ChatGPT user fetches" },
  { agent: "Claude-SearchBot", owner: "Anthropic", category: "search", purpose: "Claude Search indexing" },
  { agent: "Claude-User", owner: "Anthropic", category: "search", purpose: "Live Claude user fetches" },
  { agent: "PerplexityBot", owner: "Perplexity", category: "search", purpose: "Perplexity AI search citations" },
  { agent: "GPTBot", owner: "OpenAI", category: "training", purpose: "Model training crawler" },
  { agent: "Google-Extended", owner: "Google", category: "training", purpose: "Gemini model training token" },
  { agent: "ClaudeBot", owner: "Anthropic", category: "training", purpose: "Model training crawler" },
  { agent: "Applebot-Extended", owner: "Apple", category: "training", purpose: "Apple Intelligence training" },
  { agent: "CCBot", owner: "Common Crawl", category: "training", purpose: "Open dataset training corpus" },
];

export interface CrawlerDecision {
  agent: string;
  owner: string;
  category: CrawlerCategory;
  purpose: string;
  allowed: boolean;
  matchedGroup: string;
  matchedRule: string;
}

export interface HeadingNode {
  level: number;
  text: string;
  empty: boolean;
}

export interface SchemaItem {
  types: string[];
  rawLength: number;
  valid: boolean;
  withinTwoMb: boolean;
  error?: string;
}

export interface AuditFinding {
  severity: "critical" | "warning" | "pass";
  category: "2MB Limit" | "Raw HTML" | "Structured Data" | "AI Crawlers" | "Crawl Hygiene";
  title: string;
  detail: string;
}

export interface GeoAuditReport {
  requestedUrl: string;
  finalUrl: string;
  httpStatus: number;
  fetchedAt: string;
  fetchTimeMs: number;
  score: number;
  htmlSize: {
    bytes: number;
    kb: number;
    mb: number;
    percentOfTwoMbLimit: number;
    exceedsTwoMb: boolean;
    inlineScriptBytes: number;
    inlineScriptPercent: number;
    hydrationBloatBytes: number;
    titleWithinTwoMb: boolean;
    h1WithinTwoMb: boolean;
  };
  rawHtml: {
    wordCount: number;
    title: string | null;
    titleLength: number;
    metaDescription: string | null;
    metaDescriptionLength: number;
    canonical: string | null;
    metaRobots: string | null;
    xRobotsTag: string | null;
    rawNoindexDetected: boolean;
    htmlLang: string | null;
    hasOpenGraph: boolean;
    h1Count: number;
    emptyHeadingCount: number;
    headings: HeadingNode[];
    spaShellSuspected: boolean;
    imagesTotal: number;
    imagesMissingAlt: number;
    imagesMissingDimensions: number;
  };
  structuredData: {
    blockCount: number;
    validCount: number;
    allTypes: string[];
    blocks: SchemaItem[];
  };
  robotsTxt: {
    url: string;
    status: number | null;
    found: boolean;
    sitemaps: string[];
    cleanParams: string[];
    decisions: CrawlerDecision[];
    blockedSearchBots: string[];
    blockedTrainingBots: string[];
  };
  findings: AuditFinding[];
  markdownTeardown: string;
}

const PRIVATE_HOST_PATTERNS = [
  /^localhost$/i,
  /\.local$/i,
  /\.internal$/i,
  /^0\.0\.0\.0$/,
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^169\.254\./,
  /^172\.(1[6-9]|2\d|3[0-1])\./,
  /^::1$/,
  /^\[?fe80:/i,
  /^\[?fc00:/i,
  /^\[?fd/i,
];

export function normalizeAndValidateUrl(input: string): URL {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new Error("Please enter a URL to audit.");
  }
  const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed);
  const withProto = hasScheme ? trimmed : `https://${trimmed}`;
  let parsed: URL;
  try {
    parsed = new URL(withProto);
  } catch {
    throw new Error("Invalid URL format. Example: https://karavanyapi.com/");
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Only http:// and https:// URLs are supported.");
  }

  if (!parsed.hostname || !parsed.hostname.includes(".")) {
    throw new Error("Please enter a public domain name (e.g., karavanyapi.com).");
  }

  if (isPrivateOrUnsafeHost(parsed.hostname)) {
    throw new Error("Private, local, and internal network addresses are blocked.");
  }

  return parsed;
}

export function isPrivateOrUnsafeHost(host: string): boolean {
  const cleaned = host.replace(/^\[|\]$/g, "").toLowerCase();
  return PRIVATE_HOST_PATTERNS.some((re) => re.test(cleaned));
}

interface RobotsGroup {
  agents: string[];
  rules: Array<{ type: "allow" | "disallow"; path: string }>;
}

interface ParsedRobots {
  groups: RobotsGroup[];
  sitemaps: string[];
  cleanParams: string[];
}

export function parseRobotsTxt(raw: string): ParsedRobots {
  const lines = raw.split(/\r?\n/);
  const groups: RobotsGroup[] = [];
  const sitemaps: string[] = [];
  const cleanParams: string[] = [];

  let currentGroup: RobotsGroup | null = null;
  let lastDirectiveWasAgent = false;

  for (const originalLine of lines) {
    const noComment = originalLine.split("#")[0].trim();
    if (!noComment) continue;

    const colonIdx = noComment.indexOf(":");
    if (colonIdx === -1) continue;

    const key = noComment.slice(0, colonIdx).trim().toLowerCase();
    const val = noComment.slice(colonIdx + 1).trim();

    if (key === "sitemap" && val) {
      sitemaps.push(val);
      continue;
    }
    if (key === "clean-param" && val) {
      cleanParams.push(val);
      continue;
    }

    if (key === "user-agent") {
      const agent = val.toLowerCase();
      if (!agent) continue;
      if (!currentGroup || !lastDirectiveWasAgent) {
        currentGroup = { agents: [agent], rules: [] };
        groups.push(currentGroup);
      } else {
        currentGroup.agents.push(agent);
      }
      lastDirectiveWasAgent = true;
    } else if ((key === "allow" || key === "disallow") && currentGroup) {
      lastDirectiveWasAgent = false;
      currentGroup.rules.push({ type: key, path: val });
    }
  }

  return { groups, sitemaps, cleanParams };
}

function robotsPatternMatches(pattern: string, targetPath: string): boolean {
  if (pattern === "") return false;
  const endsWithAnchor = pattern.endsWith("$");
  const core = endsWithAnchor ? pattern.slice(0, -1) : pattern;
  const escaped = core
    .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*");
  const regex = new RegExp(`^${escaped}${endsWithAnchor ? "$" : ""}`);
  return regex.test(targetPath);
}

/**
 * RFC 9309 compliant evaluation:
 * 1. Exact/specific User-agent group completely overrides User-agent: *
 * 2. Within matching group(s), longest matching rule path wins
 * 3. On exact tie in length, Allow wins over Disallow
 * 4. Empty Disallow: means allow all
 */
export function evaluateRobotsForAgent(
  parsed: ParsedRobots,
  crawler: TrackedCrawler,
  targetPathWithQuery: string
): CrawlerDecision {
  const targetAgent = crawler.agent.toLowerCase();
  const specificGroups = parsed.groups.filter((g) =>
    g.agents.some((a) => a === targetAgent)
  );
  const wildcardGroups = parsed.groups.filter((g) => g.agents.includes("*"));

  const activeGroups = specificGroups.length > 0 ? specificGroups : wildcardGroups;
  const matchedGroup =
    specificGroups.length > 0
      ? crawler.agent
      : wildcardGroups.length > 0
      ? "*"
      : "none (default allow)";

  if (activeGroups.length === 0) {
    return {
      ...crawler,
      allowed: true,
      matchedGroup,
      matchedRule: "No matching group (default allow)",
    };
  }

  const allRules = activeGroups.flatMap((g) => g.rules);
  let bestRule: { type: "allow" | "disallow"; path: string } | null = null;
  let bestLen = -1;

  for (const rule of allRules) {
    if (rule.type === "disallow" && rule.path === "") {
      // Empty Disallow does not block anything
      continue;
    }
    if (!robotsPatternMatches(rule.path, targetPathWithQuery)) continue;

    const len = rule.path.length;
    if (len > bestLen || (len === bestLen && rule.type === "allow" && bestRule?.type === "disallow")) {
      bestLen = len;
      bestRule = rule;
    }
  }

  if (!bestRule) {
    return {
      ...crawler,
      allowed: true,
      matchedGroup,
      matchedRule: "No blocking rule matched (allow)",
    };
  }

  return {
    ...crawler,
    allowed: bestRule.type === "allow",
    matchedGroup,
    matchedRule: `${bestRule.type === "allow" ? "Allow" : "Disallow"}: ${bestRule.path}`,
  };
}

function collectJsonLdTypes(node: unknown, out: Set<string>): void {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const item of node) collectJsonLdTypes(item, out);
    return;
  }
  const obj = node as Record<string, unknown>;
  if (typeof obj["@type"] === "string") {
    out.add(obj["@type"]);
  } else if (Array.isArray(obj["@type"])) {
    for (const t of obj["@type"]) {
      if (typeof t === "string") out.add(t);
    }
  }
  if (Array.isArray(obj["@graph"])) {
    collectJsonLdTypes(obj["@graph"], out);
  }
}

export function analyzeHtmlAndRobots(params: {
  requestedUrl: string;
  finalUrl: string;
  httpStatus: number;
  html: string;
  xRobotsTag: string | null;
  robotsTxtRaw: string | null;
  robotsTxtStatus: number | null;
  robotsTxtUrl: string;
  fetchTimeMs: number;
}): GeoAuditReport {
  const {
    requestedUrl,
    finalUrl,
    httpStatus,
    html,
    xRobotsTag,
    robotsTxtRaw,
    robotsTxtStatus,
    robotsTxtUrl,
    fetchTimeMs,
  } = params;

  const htmlBuf = Buffer.from(html, "utf8");
  const bytes = htmlBuf.byteLength;
  const kb = Number((bytes / 1024).toFixed(1));
  const mb = Number((bytes / (1024 * 1024)).toFixed(3));
  const percentOfTwoMbLimit = Number(((bytes / GOOGLEBOT_HTML_LIMIT_BYTES) * 100).toFixed(1));
  const exceedsTwoMb = bytes > GOOGLEBOT_HTML_LIMIT_BYTES;

  const firstTwoMbHtml =
    bytes <= GOOGLEBOT_HTML_LIMIT_BYTES
      ? html
      : htmlBuf.subarray(0, GOOGLEBOT_HTML_LIMIT_BYTES).toString("utf8");

  const $ = cheerio.load(html);

  // Measure inline scripts & Next.js hydration payloads
  let inlineScriptBytes = 0;
  let hydrationBloatBytes = 0;
  $("script").each((_, el) => {
    const src = $(el).attr("src");
    const type = ($(el).attr("type") || "").toLowerCase();
    if (!src && type !== "application/ld+json") {
      const content = $(el).html() || "";
      const b = Buffer.byteLength(content, "utf8");
      inlineScriptBytes += b;
      const id = $(el).attr("id") || "";
      if (id === "__NEXT_DATA__" || content.includes("self.__next_f.push")) {
        hydrationBloatBytes += b;
      }
    }
  });

  const inlineScriptPercent =
    bytes > 0 ? Number(((inlineScriptBytes / bytes) * 100).toFixed(1)) : 0;

  // Metadata & directives
  const titleText = $("title").first().text().trim() || null;
  const metaDescription =
    $('meta[name="description"]').attr("content")?.trim() || null;
  const canonical = $('link[rel="canonical"]').attr("href")?.trim() || null;
  const metaRobots =
    $('meta[name="robots"]').attr("content")?.trim() ||
    $('meta[name="googlebot"]').attr("content")?.trim() ||
    null;
  const htmlLang = $("html").attr("lang")?.trim() || null;
  const hasOpenGraph =
    Boolean($('meta[property="og:title"]').attr("content")) &&
    Boolean($('meta[property="og:description"]').attr("content"));

  const combinedRobots = `${metaRobots || ""} ${xRobotsTag || ""}`.toLowerCase();
  const rawNoindexDetected = combinedRobots.includes("noindex");

  const titleWithinTwoMb = titleText
    ? firstTwoMbHtml.toLowerCase().includes("<title")
    : false;
  const h1WithinTwoMb = /<h1[\s>]/i.test(firstTwoMbHtml);

  // Headings in raw HTML
  const headings: HeadingNode[] = [];
  $("h1, h2, h3").each((_, el) => {
    const tag = el.tagName.toLowerCase();
    const level = Number(tag.slice(1));
    const text = $(el).text().replace(/\s+/g, " ").trim();
    headings.push({ level, text, empty: text.length === 0 });
  });
  const h1Count = headings.filter((h) => h.level === 1 && !h.empty).length;
  const emptyHeadingCount = headings.filter((h) => h.empty).length;

  // Images hygiene
  let imagesTotal = 0;
  let imagesMissingAlt = 0;
  let imagesMissingDimensions = 0;
  $("img").each((_, el) => {
    imagesTotal += 1;
    const alt = $(el).attr("alt");
    if (alt === undefined || alt.trim() === "") imagesMissingAlt += 1;
    const w = $(el).attr("width");
    const h = $(el).attr("height");
    if (!w || !h) imagesMissingDimensions += 1;
  });

  // Visible text word count from raw HTML (non-JS crawler perspective)
  const $clone = cheerio.load(html);
  $clone("script, style, noscript, svg, template").remove();
  const visibleText = $clone("body").text().replace(/\s+/g, " ").trim();
  const wordCount = visibleText ? visibleText.split(" ").filter(Boolean).length : 0;

  const hasSpaMountRoot = Boolean($("#root").length || $("#app").length || $("#__next").length);
  const spaShellSuspected = wordCount < 120 && (hasSpaMountRoot || inlineScriptBytes > 4000);

  // JSON-LD extraction
  const schemaBlocks: SchemaItem[] = [];
  const allTypesSet = new Set<string>();
  $('script[type="application/ld+json"]').each((_, el) => {
    const raw = ($(el).html() || "").trim();
    if (!raw) return;
    const snippet = raw.slice(0, 64);
    const withinTwoMb = firstTwoMbHtml.includes(snippet);
    try {
      const parsed = JSON.parse(raw);
      const localTypes = new Set<string>();
      collectJsonLdTypes(parsed, localTypes);
      for (const t of localTypes) allTypesSet.add(t);
      schemaBlocks.push({
        types: Array.from(localTypes),
        rawLength: Buffer.byteLength(raw, "utf8"),
        valid: true,
        withinTwoMb,
      });
    } catch (err) {
      schemaBlocks.push({
        types: [],
        rawLength: Buffer.byteLength(raw, "utf8"),
        valid: false,
        withinTwoMb,
        error: err instanceof Error ? err.message : "Invalid JSON-LD syntax",
      });
    }
  });

  // Robots.txt RFC 9309 evaluation
  const parsedFinalUrl = new URL(finalUrl);
  const targetPathWithQuery = `${parsedFinalUrl.pathname}${parsedFinalUrl.search}`;
  const robotsFound = Boolean(robotsTxtRaw && robotsTxtStatus && robotsTxtStatus < 400);
  const parsedRobots = robotsFound && robotsTxtRaw
    ? parseRobotsTxt(robotsTxtRaw)
    : { groups: [], sitemaps: [], cleanParams: [] };

  const decisions = TRACKED_CRAWLERS.map((crawler) =>
    evaluateRobotsForAgent(parsedRobots, crawler, targetPathWithQuery)
  );
  const blockedSearchBots = decisions
    .filter((d) => d.category === "search" && !d.allowed)
    .map((d) => d.agent);
  const blockedTrainingBots = decisions
    .filter((d) => d.category === "training" && !d.allowed)
    .map((d) => d.agent);

  // Build deterministic findings & composite score (0-100)
  const findings: AuditFinding[] = [];
  let score = 100;

  if (exceedsTwoMb) {
    score -= 25;
    findings.push({
      severity: "critical",
      category: "2MB Limit",
      title: `Raw HTML exceeds Googlebot's 2 MB cap (${mb} MB)`,
      detail: `Uncompressed HTML is ${kb} KB (${percentOfTwoMbLimit}% of the 2,048 KB Googlebot cutoff). Content, internal links, or JSON-LD past 2 MB will be truncated.`,
    });
  } else if (percentOfTwoMbLimit >= 65) {
    score -= 8;
    findings.push({
      severity: "warning",
      category: "2MB Limit",
      title: `Raw HTML approaching 2 MB limit (${kb} KB / ${percentOfTwoMbLimit}%)`,
      detail: `Inline scripts account for ${inlineScriptPercent}% of the HTML document. Trim heavy inline hydration state before adding more page content.`,
    });
  } else {
    findings.push({
      severity: "pass",
      category: "2MB Limit",
      title: `Well within Googlebot's 2 MB uncompressed HTML limit (${kb} KB)`,
      detail: `Raw HTML uses ${percentOfTwoMbLimit}% of Googlebot's 2 MB HTML cutoff (inline scripts: ${inlineScriptPercent}%).`,
    });
  }

  if (rawNoindexDetected) {
    score -= 30;
    findings.push({
      severity: "critical",
      category: "Crawl Hygiene",
      title: "Raw HTML or HTTP header contains a noindex directive",
      detail: `Detected "${metaRobots || xRobotsTag}". Googlebot honors raw-HTML noindex immediately and will not wait for client-side JavaScript to remove it.`,
    });
  }

  if (spaShellSuspected) {
    score -= 25;
    findings.push({
      severity: "critical",
      category: "Raw HTML",
      title: `AI Crawler JS Blindness Risk: only ${wordCount} words in raw HTML`,
      detail: `Non-JS AI search crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot) see an almost empty shell without client-side rendering. Move core copy and pricing into SSR/SSG HTML.`,
    });
  } else if (wordCount < 250) {
    score -= 8;
    findings.push({
      severity: "warning",
      category: "Raw HTML",
      title: `Thin raw HTML body copy (${wordCount} visible words)`,
      detail: `Ensure primary commercial copy, comparison tables, and FAQs render server-side rather than after scroll or client hydration.`,
    });
  } else {
    findings.push({
      severity: "pass",
      category: "Raw HTML",
      title: `Strong raw HTML retrievability (${wordCount} visible words)`,
      detail: `Non-JS AI search crawlers can extract full body copy directly from the initial HTTP response without executing JavaScript.`,
    });
  }

  if (emptyHeadingCount > 0) {
    score -= 10;
    findings.push({
      severity: "warning",
      category: "Raw HTML",
      title: `${emptyHeadingCount} empty H1/H2/H3 heading tag(s) in raw HTML`,
      detail: `Empty headings in initial HTML usually indicate client-side scroll/hydration mounting. Render heading text server-side so crawlers see full document hierarchy.`,
    });
  }

  if (h1Count === 0) {
    score -= 10;
    findings.push({
      severity: "critical",
      category: "Raw HTML",
      title: "No non-empty <h1> found in raw HTML",
      detail: "Add a single descriptive server-rendered <h1> communicating page intent.",
    });
  } else if (h1Count > 1) {
    score -= 4;
    findings.push({
      severity: "warning",
      category: "Raw HTML",
      title: `Multiple non-empty <h1> tags found (${h1Count})`,
      detail: "Prefer one primary <h1> per URL for crisp topical hierarchy.",
    });
  }

  if (schemaBlocks.length === 0) {
    score -= 12;
    findings.push({
      severity: "warning",
      category: "Structured Data",
      title: "No JSON-LD structured data found in raw HTML",
      detail: "Server-render relevant JSON-LD entities (Organization, Product/Offer, FAQPage, Article, BreadcrumbList) to strengthen rich results and LLM entity clarity.",
    });
  } else if (schemaBlocks.some((b) => !b.valid)) {
    score -= 10;
    findings.push({
      severity: "critical",
      category: "Structured Data",
      title: "Malformed JSON-LD script block detected",
      detail: "Fix JSON syntax errors so search engines and AI parsers can extract structured entities cleanly.",
    });
  } else {
    findings.push({
      severity: "pass",
      category: "Structured Data",
      title: `${schemaBlocks.length} valid JSON-LD block(s) in raw HTML (${Array.from(allTypesSet).join(", ") || "parsed"})`,
      detail: "Structured entity markup is directly retrievable in raw server HTML without JavaScript execution.",
    });
  }

  if (blockedSearchBots.length > 0) {
    score -= 18;
    findings.push({
      severity: "critical",
      category: "AI Crawlers",
      title: `AI Search / Citation bots blocked in robots.txt: ${blockedSearchBots.join(", ")}`,
      detail: "Blocking live search/citation crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot) prevents citation in ChatGPT Search, Claude, Perplexity, and Google AI Overviews. Separate search bots from training scrapers.",
    });
  } else {
    findings.push({
      severity: "pass",
      category: "AI Crawlers",
      title: "All 6 core Search & AI Citation crawlers are allowed",
      detail: blockedTrainingBots.length > 0
        ? `Search bots allowed while selectively blocking training crawlers (${blockedTrainingBots.join(", ")}).`
        : "Googlebot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, and PerplexityBot can all crawl this URL.",
    });
  }

  if (!canonical) {
    score -= 5;
    findings.push({
      severity: "warning",
      category: "Crawl Hygiene",
      title: "Missing <link rel=\"canonical\"> in raw HTML",
      detail: "Emit a self-referencing canonical URL in server HTML to prevent query-parameter duplicate indexing.",
    });
  }

  if (!titleText || !metaDescription) {
    score -= 6;
    findings.push({
      severity: "warning",
      category: "Crawl Hygiene",
      title: "Missing <title> or <meta name=\"description\">",
      detail: `Title: ${titleText ? "present" : "missing"}; Meta description: ${metaDescription ? "present" : "missing"}.`,
    });
  }

  score = Math.max(0, Math.min(100, score));

  const reportBase = {
    requestedUrl,
    finalUrl,
    httpStatus,
    fetchedAt: new Date().toISOString(),
    fetchTimeMs,
    score,
    htmlSize: {
      bytes,
      kb,
      mb,
      percentOfTwoMbLimit,
      exceedsTwoMb,
      inlineScriptBytes,
      inlineScriptPercent,
      hydrationBloatBytes,
      titleWithinTwoMb,
      h1WithinTwoMb,
    },
    rawHtml: {
      wordCount,
      title: titleText,
      titleLength: titleText?.length || 0,
      metaDescription,
      metaDescriptionLength: metaDescription?.length || 0,
      canonical,
      metaRobots,
      xRobotsTag,
      rawNoindexDetected,
      htmlLang,
      hasOpenGraph,
      h1Count,
      emptyHeadingCount,
      headings: headings.slice(0, 30),
      spaShellSuspected,
      imagesTotal,
      imagesMissingAlt,
      imagesMissingDimensions,
    },
    structuredData: {
      blockCount: schemaBlocks.length,
      validCount: schemaBlocks.filter((b) => b.valid).length,
      allTypes: Array.from(allTypesSet),
      blocks: schemaBlocks,
    },
    robotsTxt: {
      url: robotsTxtUrl,
      status: robotsTxtStatus,
      found: robotsFound,
      sitemaps: parsedRobots.sitemaps,
      cleanParams: parsedRobots.cleanParams,
      decisions,
      blockedSearchBots,
      blockedTrainingBots,
    },
    findings,
  };

  return {
    ...reportBase,
    markdownTeardown: buildMarkdownTeardown(reportBase),
  };
}

function buildMarkdownTeardown(r: Omit<GeoAuditReport, "markdownTeardown">): string {
  const issues = r.findings.filter((f) => f.severity !== "pass");
  const issueLines =
    issues.length > 0
      ? issues.map((f, i) => `${i + 1}. **[${f.severity.toUpperCase()} - ${f.category}]** ${f.title} — ${f.detail}`)
      : ["No critical or warning issues detected in raw HTML or AI crawler policy."];

  return [
    `## Technical SEO & GEO Raw-HTML Audit: ${r.finalUrl}`,
    `- **Retrievability Score:** ${r.score}/100 (HTTP ${r.httpStatus}, ${r.fetchTimeMs} ms)`,
    `- **Googlebot 2 MB HTML Check:** ${r.htmlSize.kb} KB uncompressed (${r.htmlSize.percentOfTwoMbLimit}% of 2 MB limit; inline JS: ${r.htmlSize.inlineScriptPercent}%)`,
    `- **Non-JS AI Crawler View:** ${r.rawHtml.wordCount} visible words | H1s: ${r.rawHtml.h1Count} | Empty H1–H3s: ${r.rawHtml.emptyHeadingCount}`,
    `- **JSON-LD Entities in Raw HTML:** ${r.structuredData.allTypes.length > 0 ? r.structuredData.allTypes.join(", ") : "None found"}`,
    `- **Blocked AI Search Bots:** ${r.robotsTxt.blockedSearchBots.length > 0 ? r.robotsTxt.blockedSearchBots.join(", ") : "None (all 6 allowed)"}`,
    "",
    "### Priority Findings",
    ...issueLines,
  ].join("\n");
}
