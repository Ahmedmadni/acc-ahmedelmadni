/** Review-only evidence from docs/CMA_UNIT7_ARABIC_WAVE* reports.
 * Includes 7.2.20, flagged reconstructed in the imported record (not in wave reports).
 * Page references checked against imported records, not original page images.
 * No scoring release or answer correction is implied.
 */
export const CMA_UNIT7_REVIEW_HOLDS = [
  {
    "id": "7.1.9",
    "page": 684,
    "kind": "overhead-classification"
  },
  {
    "id": "7.2.9",
    "page": 711,
    "kind": "split-table-digits"
  },
  {
    "id": "7.2.14",
    "page": 715,
    "kind": "relevant-range"
  },
  {
    "id": "7.2.25",
    "page": 727,
    "kind": "projection-assumptions"
  },
  {
    "id": "7.2.28",
    "page": 731,
    "kind": "interleaved-columns"
  },
  {
    "id": "7.3.1",
    "page": 735,
    "kind": "fragmented-options"
  },
  {
    "id": "7.3.5",
    "page": 738,
    "kind": "variance-context"
  },
  {
    "id": "7.4.9",
    "page": 749,
    "kind": "fixed-overhead-context"
  },
  {
    "id": "7.4.14",
    "page": 753,
    "kind": "maintenance-context"
  },
  {
    "id": "7.4.37",
    "page": 775,
    "kind": "truncated-table"
  },
  {
    "id": "7.4.38",
    "page": 776,
    "kind": "truncated-table"
  },
  {
    "id": "7.4.42",
    "page": 781,
    "kind": "unit-symbol-mismatch"
  },
  {
    "id": "7.4.49",
    "page": 791,
    "kind": "interleaved-columns"
  },
  {
    "id": "7.4.54",
    "page": 797,
    "kind": "variance-classification"
  },
  {
    "id": "7.4.57",
    "page": 802,
    "kind": "truncated-table"
  },
  {
    "id": "7.4.58",
    "page": 803,
    "kind": "truncated-table"
  }
,
  { "id": "7.2.20", "page": 721, "kind": "reconstructed-source" }
] as const;

export function getCmaUnit7SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol1-su7-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT7_REVIEW_HOLDS.find(entry => entry.id === `7.${Number(match[1])}.${Number(match[2])}`);
}
