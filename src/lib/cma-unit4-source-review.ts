/** Review-only evidence from docs/CMA_UNIT4_ARABIC_REVIEW_2026-11-25.md.
 * Page references checked against imported records, not original page images.
 * No scoring release or answer correction is implied.
 */
export const CMA_UNIT4_REVIEW_HOLDS = [
  {
    "id": "4.1.3",
    "page": 465,
    "kind": "recognition-scope"
  },
  {
    "id": "4.1.8",
    "page": 470,
    "kind": "probability-context"
  },
  {
    "id": "4.1.20",
    "page": 482,
    "kind": "fragmented-options"
  },
  {
    "id": "4.2.2",
    "page": 497,
    "kind": "lease-measurement"
  },
  {
    "id": "4.2.5",
    "page": 500,
    "kind": "presentation-scope"
  },
  {
    "id": "4.2.9",
    "page": 504,
    "kind": "missing-criterion"
  },
  {
    "id": "4.2.14",
    "page": 509,
    "kind": "fair-value-assumption"
  },
  {
    "id": "4.2.16",
    "page": 511,
    "kind": "lease-classification"
  },
  {
    "id": "4.2.17",
    "page": 512,
    "kind": "economic-life-context"
  },
  {
    "id": "4.2.21",
    "page": 516,
    "kind": "lease-measurement"
  },
  {
    "id": "4.3.2",
    "page": 519,
    "kind": "tax-difference-context"
  },
  {
    "id": "4.3.5",
    "page": 523,
    "kind": "tax-expense-context"
  },
  {
    "id": "4.3.6",
    "page": 524,
    "kind": "rationale-mismatch"
  },
  {
    "id": "4.4.6",
    "page": 535,
    "kind": "yield-convention"
  },
  {
    "id": "4.4.7",
    "page": 536,
    "kind": "fair-value-context"
  }
] as const;

export function getCmaUnit4SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol1-su4-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT4_REVIEW_HOLDS.find(entry => entry.id === `4.${Number(match[1])}.${Number(match[2])}`);
}
