/** Review-only evidence from docs/CMA_UNIT8_ARABIC_WAVE* reports.
 * Page references checked against imported records, not original page images.
 * No scoring release or answer correction is implied.
 */
export const CMA_UNIT8_REVIEW_HOLDS = [
  {
    "id": "8.1.2",
    "page": 811,
    "kind": "inventory-consistency"
  },
  {
    "id": "8.1.3",
    "page": 812,
    "kind": "allocation-causality"
  },
  {
    "id": "8.1.7",
    "page": 817,
    "kind": "unit-flow-inconsistency"
  },
  {
    "id": "8.1.12",
    "page": 822,
    "kind": "overhead-base-mismatch"
  },
  {
    "id": "8.1.13",
    "page": 824,
    "kind": "unit-flow-inconsistency"
  },
  {
    "id": "8.2.6",
    "page": 836,
    "kind": "spoilage-accounting"
  },
  {
    "id": "8.2.11",
    "page": 840,
    "kind": "duplicate-source-record"
  },
  {
    "id": "8.3.1",
    "page": 843,
    "kind": "conflicting-table-data"
  },
  {
    "id": "8.3.2",
    "page": 844,
    "kind": "interleaved-columns"
  },
  {
    "id": "8.3.15",
    "page": 860,
    "kind": "split-table-digits"
  },
  {
    "id": "8.3.16",
    "page": 861,
    "kind": "split-table-digits"
  },
  {
    "id": "8.3.18",
    "page": 864,
    "kind": "rationale-mismatch"
  },
  {
    "id": "8.3.22",
    "page": 867,
    "kind": "interleaved-columns"
  },
  {
    "id": "8.3.23",
    "page": 869,
    "kind": "fragmented-options"
  },
  {
    "id": "8.3.32",
    "page": 880,
    "kind": "abc-abm-classification"
  },
  {
    "id": "8.4.9",
    "page": 896,
    "kind": "incomplete-alternative-analysis"
  },
  {
    "id": "8.4.12",
    "page": 899,
    "kind": "profit-cost-classification"
  }
] as const;

export function getCmaUnit8SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol1-su8-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT8_REVIEW_HOLDS.find(entry => entry.id === `8.${Number(match[1])}.${Number(match[2])}`);
}
