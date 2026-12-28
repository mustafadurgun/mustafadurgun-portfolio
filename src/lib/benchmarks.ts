import { BENCHMARKS_PART_A } from "./benchmarks-data-a.ts";
import { BENCHMARKS_PART_B } from "./benchmarks-data-b.ts";
import {
  BENCHMARK_CLUSTERS,
  type BenchmarkCluster,
  type BenchmarkEntry,
  type ClusterId,
} from "./benchmarks-types.ts";

export {
  BENCHMARK_CLUSTERS,
  type BenchmarkCluster,
  type BenchmarkEntry,
  type ClusterId,
};

export const BENCHMARKS: BenchmarkEntry[] = [
  ...BENCHMARKS_PART_A,
  ...BENCHMARKS_PART_B,
];

export const BENCHMARK_LAST_MODIFIED = "2026-12-28";

export function getBenchmarkBySlug(slug: string): BenchmarkEntry | undefined {
  return BENCHMARKS.find((item) => item.slug === slug);
}

export function getBenchmarksByCluster(clusterId: ClusterId): BenchmarkEntry[] {
  return BENCHMARKS.filter((item) => item.clusterId === clusterId);
}

export function getClusterById(clusterId: ClusterId): BenchmarkCluster {
  const cluster = BENCHMARK_CLUSTERS.find((c) => c.id === clusterId);
  if (!cluster) {
    throw new Error(`Unknown benchmark cluster: ${clusterId}`);
  }
  return cluster;
}
