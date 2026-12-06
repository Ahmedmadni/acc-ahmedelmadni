/** Review-only evidence from docs/CMA_UNIT12_PDF_SOURCE_REVIEW_2026-11-18.md and imported flags.
 * Page references checked against imported records, not original page images.
 * No scoring release or answer correction is implied.
 */
export const CMA_UNIT12_REVIEW_HOLDS = [
  {
    "id": "12.1.8",
    "page": 63,
    "kind": "interleaved-regression-table"
  },
  {
    "id": "12.1.9",
    "page": 64,
    "kind": "interleaved-regression-table"
  },
  {
    "id": "12.1.13",
    "page": 68,
    "kind": "interleaved-regression-table"
  },
  {
    "id": "12.1.14",
    "page": 69,
    "kind": "interleaved-regression-table"
  },
  {
    "id": "12.1.28",
    "page": 82,
    "kind": "interleaved-investment-table"
  },
  {
    "id": "12.2.3",
    "page": 87,
    "kind": "interleaved-learning-table"
  },
  {
    "id": "12.2.4",
    "page": 88,
    "kind": "interleaved-learning-table"
  },
  {
    "id": "12.2.23",
    "page": 110,
    "kind": "concatenated-questions"
  },
  {
    "id": "12.3.8",
    "page": 127,
    "kind": "flattened-payoff-matrix"
  },
  {
    "id": "12.3.10",
    "page": 130,
    "kind": "corrupted-equation"
  },
  {
    "id": "12.3.23",
    "page": 143,
    "kind": "flattened-payoff-matrix"
  },
  {
    "id": "12.3.24",
    "page": 144,
    "kind": "split-table-digits"
  },
  {
    "id": "12.3.27",
    "page": 151,
    "kind": "vendor-table-rounding"
  },
  {
    "id": "12.3.28",
    "page": 153,
    "kind": "split-table-digits"
  },
  {
    "id": "12.3.29",
    "page": 156,
    "kind": "interleaved-probability-table"
  },
  {
    "id": "12.3.32",
    "page": 161,
    "kind": "interleaved-probability-table"
  },
  {
    "id": "12.3.34",
    "page": 167,
    "kind": "interleaved-product-table"
  },
  {
    "id": "12.3.35",
    "page": 167,
    "kind": "interleaved-product-table"
  },
  {
    "id": "12.3.36",
    "page": 168,
    "kind": "corrupted-probability-equation"
  },
  {
    "id": "12.5.13",
    "page": 218,
    "kind": "table-reflowed"
  }
] as const;

export function getCmaUnit12SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol2-su12-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT12_REVIEW_HOLDS.find(entry => entry.id === `12.${Number(match[1])}.${Number(match[2])}`);
}
