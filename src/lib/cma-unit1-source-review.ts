/** Review-only evidence from docs/CMA_UNIT1_ARABIC_RESUME_WAVE* reports.
 * Page references checked against imported records, not original page images.
 * No scoring release or answer correction is implied.
 */
export const CMA_UNIT1_REVIEW_HOLDS = [
  {
    "id": "1.4.23",
    "page": 90,
    "kind": "extracted-date-layout"
  },
  {
    "id": "1.5.16",
    "page": 127,
    "kind": "interleaved-columns"
  },
  {
    "id": "1.5.17",
    "page": 128,
    "kind": "interleaved-columns"
  },
  {
    "id": "1.5.39",
    "page": 151,
    "kind": "disposal-assumption"
  },
  {
    "id": "1.5.41",
    "page": 154,
    "kind": "securities-classification"
  },
  {
    "id": "1.5.54",
    "page": 168,
    "kind": "legacy-tax-benefit-classification"
  },
  {
    "id": "1.5.59",
    "page": 173,
    "kind": "malformed-table"
  },
  {
    "id": "1.5.64",
    "page": 179,
    "kind": "period-mismatch"
  },
  {
    "id": "1.5.65",
    "page": 180,
    "kind": "fragmented-options"
  },
  {
    "id": "1.5.66",
    "page": 182,
    "kind": "disposal-gain-wording"
  },
  {
    "id": "1.6.6",
    "page": 194,
    "kind": "vie-beneficiary-criteria"
  },
  {
    "id": "1.6.9",
    "page": 196,
    "kind": "consideration-form"
  },
  {
    "id": "1.6.13",
    "page": 199,
    "kind": "amount-mismatch"
  },
  {
    "id": "1.6.19",
    "page": 206,
    "kind": "missing-liabilities"
  },
  {
    "id": "1.6.29",
    "page": 216,
    "kind": "affiliate-measurement-context"
  }
] as const;

export function getCmaUnit1SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol1-su1-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT1_REVIEW_HOLDS.find(entry => entry.id === `1.${Number(match[1])}.${Number(match[2])}`);
}
