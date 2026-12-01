import { CMA_DOMAINS, CMA_TOPICS, type CmaPart } from "@/data/cma-topics";
import curriculumMetadata from "@/data/cma-curriculum-metadata.json";
import { mockQuotas } from "@/lib/cma-mock-exam.shared";

const scorableTopicCounts: Readonly<Record<string, number>> = curriculumMetadata.scorableTopicCounts;
const scorableByDomain = new Map<string, number>();
for (const topic of CMA_TOPICS) {
  scorableByDomain.set(
    topic.domain,
    (scorableByDomain.get(topic.domain) ?? 0) + (scorableTopicCounts[topic.id] ?? 0),
  );
}

/** Coverage uses generated counts only; no question text or answer keys are imported. */
export function bankMockCoverage(part: CmaPart, count: number) {
  const domains = CMA_DOMAINS.filter(domain => domain.part === part);
  const coverage = mockQuotas(domains, count).map(quota => ({
    ...quota,
    available: scorableByDomain.get(quota.id) ?? 0,
  }));
  return {
    coverage,
    available: coverage.length > 0 && coverage.every(row => row.available >= row.count),
  };
}
