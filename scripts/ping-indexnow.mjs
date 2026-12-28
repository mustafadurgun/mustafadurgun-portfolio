import fs from "node:fs";
import path from "node:path";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://mustafadurgun.dev"
).replace(/\/$/, "");
const HOST = new URL(SITE_URL).hostname;
const KEY = "8f4c2b91e7a04d53b619c8e2a50f1d74";
const KEY_FILE = path.join(process.cwd(), "public", `${KEY}.txt`);
const DRY_RUN = process.argv.includes("--dry-run");

if (!fs.existsSync(KEY_FILE)) {
  console.error(`Error: IndexNow key file not found at ${KEY_FILE}`);
  process.exit(1);
}

const sitemapUrl = `${SITE_URL}/sitemap.xml`;
let urlList = [];

if (DRY_RUN) {
  // Dry-run extracts slugs locally without requiring a live deployed server
  const benchSources = [
    path.join(process.cwd(), "src", "lib", "benchmarks-data-a.ts"),
    path.join(process.cwd(), "src", "lib", "benchmarks-data-b.ts"),
  ]
    .map((filePath) => fs.readFileSync(filePath, "utf8"))
    .join("\n");
  const benchSlugs = Array.from(
    benchSources.matchAll(/slug:\s*"([a-z0-9-]+)"/g)
  ).map((m) => `${SITE_URL}/benchmarks/${m[1]}`);

  urlList = [
    `${SITE_URL}/`,
    `${SITE_URL}/tools/geo-auditor`,
    `${SITE_URL}/work/karavan-yapi`,
    `${SITE_URL}/work/dr-well-meta-ads`,
    `${SITE_URL}/work/geo-auditor-architecture`,
    `${SITE_URL}/benchmarks`,
    ...benchSlugs,
  ];
} else {
  const res = await fetch(sitemapUrl, {
    headers: { "User-Agent": "MustafaDurgun-IndexNow/1.0" },
  });
  if (!res.ok) {
    console.error(
      `Error: Failed to fetch ${sitemapUrl} (HTTP ${res.status}). Deploy first or run with --dry-run.`
    );
    process.exit(1);
  }
  const xml = await res.text();
  urlList = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) =>
    m[1].trim()
  );
}

if (urlList.length === 0) {
  console.error("Error: No URLs discovered to submit to IndexNow.");
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `${SITE_URL}/${KEY}.txt`,
  urlList,
};

if (DRY_RUN) {
  console.log(
    `IndexNow dry-run OK (${urlList.length} URLs for ${HOST}):\n` +
      JSON.stringify(payload, null, 2)
  );
  process.exit(0);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

if (response.ok) {
  console.log(
    `IndexNow submission succeeded (HTTP ${response.status}): ${urlList.length} URLs submitted to Bing & ChatGPT Search index.`
  );
} else {
  const body = await response.text();
  console.error(`IndexNow error (HTTP ${response.status}): ${body}`);
  process.exit(1);
}
