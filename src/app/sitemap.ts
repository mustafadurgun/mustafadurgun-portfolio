import type { MetadataRoute } from "next";
import { BENCHMARK_LAST_MODIFIED, BENCHMARKS } from "@/lib/benchmarks";
import { SITE_URL } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(BENCHMARK_LAST_MODIFIED);

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/tools/geo-auditor`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/benchmarks`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/work/karavan-yapi`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/work/dr-well-meta-ads`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/work/geo-auditor-architecture`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const benchmarkRoutes: MetadataRoute.Sitemap = BENCHMARKS.map((item) => ({
    url: `${SITE_URL}/benchmarks/${item.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...coreRoutes, ...benchmarkRoutes];
}
