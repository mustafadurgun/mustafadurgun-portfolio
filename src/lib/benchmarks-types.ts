export type ClusterId =
  | "frameworks-ssr"
  | "platforms-cms"
  | "ai-crawlers"
  | "schema-international"
  | "paid-cro-cwv";

export interface BenchmarkCluster {
  id: ClusterId;
  name: string;
  shortName: string;
  description: string;
}

export interface DiagnosticRow {
  signal: string;
  target: string;
  verification: string;
}

export interface BenchmarkFaq {
  q: string;
  a: string;
}

export interface BenchmarkEntry {
  slug: string;
  clusterId: ClusterId;
  title: string;
  metaDescription: string;
  badge: string;
  riskLevel: "Critical" | "High" | "Medium";
  primaryMetric: string;
  directAnswer: string;
  failureModes: string[];
  diagnosticChecklist: DiagnosticRow[];
  codeSnippet: {
    label: string;
    language: string;
    code: string;
  };
  faqs: BenchmarkFaq[];
  relatedCaseStudy?: {
    href: string;
    label: string;
  };
}

export const BENCHMARK_CLUSTERS: BenchmarkCluster[] = [
  {
    id: "frameworks-ssr",
    name: "Frontend Frameworks & SSR / GEO Architecture",
    shortName: "Frameworks & SSR",
    description:
      "How Next.js, React SPAs, Astro, Nuxt, and WordPress render raw HTML for non-JS AI crawlers and stay safely below Googlebot's 2 MB HTML cap.",
  },
  {
    id: "platforms-cms",
    name: "E-Commerce & Headless CMS Platforms",
    shortName: "Platforms & CMS",
    description:
      "Crawl budget, faceted URL governance, hydration semantics, and multilingual localization across Shopify, Webflow, Framer, Contentful, and WooCommerce.",
  },
  {
    id: "ai-crawlers",
    name: "AI Crawlers, Robots.txt & Discovery Protocols",
    shortName: "AI Bots & Crawl",
    description:
      "RFC 9309 precedence rules, splitting AI Search from AI Training bots, Googlebot's 2 MB HTML cutoff, and IndexNow discovery for Bing & ChatGPT Search.",
  },
  {
    id: "schema-international",
    name: "Structured Data, Entities & International SEO",
    shortName: "Schema & Global SEO",
    description:
      "Entity disambiguation with JSON-LD @graph, multilingual hreflang integrity, GEO modular answer units, canonical discipline, and XML sitemap hygiene.",
  },
  {
    id: "paid-cro-cwv",
    name: "Paid Landing Pages, CWV & Conversion Engineering",
    shortName: "Paid CRO & CWV",
    description:
      "Bridging Meta Ads acquisition with sub-2.5s mobile LCP, WhatsApp/DM lead attribution in GA4, HTTP security trust headers, and anti-thin-content pSEO.",
  },
];
