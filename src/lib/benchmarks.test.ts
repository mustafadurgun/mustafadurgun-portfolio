import test from "node:test";
import assert from "node:assert/strict";
import {
  BENCHMARK_CLUSTERS,
  BENCHMARKS,
  getBenchmarkBySlug,
  getBenchmarksByCluster,
} from "./benchmarks.ts";

test("pSEO benchmark hub contains exactly 25 unique entries across 5 balanced clusters", () => {
  assert.equal(BENCHMARK_CLUSTERS.length, 5);
  assert.equal(BENCHMARKS.length, 25);

  for (const cluster of BENCHMARK_CLUSTERS) {
    const items = getBenchmarksByCluster(cluster.id);
    assert.equal(
      items.length,
      5,
      `Cluster ${cluster.id} should have exactly 5 entries`
    );
  }
});

test("anti-thin-content guard: zero duplicate slugs, titles, descriptions, or code snippets", () => {
  const slugs = new Set(BENCHMARKS.map((b) => b.slug));
  const titles = new Set(BENCHMARKS.map((b) => b.title));
  const descriptions = new Set(BENCHMARKS.map((b) => b.metaDescription));
  const snippets = new Set(BENCHMARKS.map((b) => b.codeSnippet.code.trim()));

  assert.equal(slugs.size, BENCHMARKS.length, "Duplicate slug detected");
  assert.equal(titles.size, BENCHMARKS.length, "Duplicate title detected");
  assert.equal(
    descriptions.size,
    BENCHMARKS.length,
    "Duplicate metaDescription detected"
  );
  assert.equal(
    snippets.size,
    BENCHMARKS.length,
    "Duplicate code snippet detected"
  );
});

test("every benchmark page meets depth, slug format, and GEO structure thresholds", () => {
  for (const item of BENCHMARKS) {
    assert.match(
      item.slug,
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      `Invalid slug format: ${item.slug}`
    );
    assert.ok(item.slug.length <= 60, `Slug too long: ${item.slug}`);
    assert.ok(
      item.directAnswer.length >= 120,
      `Direct answer too short on ${item.slug}`
    );
    assert.ok(
      item.failureModes.length >= 3,
      `Need >= 3 failure modes on ${item.slug}`
    );
    assert.ok(
      item.diagnosticChecklist.length >= 4,
      `Need >= 4 checklist rows on ${item.slug}`
    );
    assert.ok(item.faqs.length >= 2, `Need >= 2 FAQs on ${item.slug}`);
    assert.ok(
      item.codeSnippet.code.trim().length >= 40,
      `Code snippet too short on ${item.slug}`
    );
    assert.equal(getBenchmarkBySlug(item.slug)?.title, item.title);
  }
});
