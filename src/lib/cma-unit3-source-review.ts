/** Review-only evidence from docs/CMA_UNIT3_ARABIC_REVIEW_2026-11-25.md.
 * Page references checked against imported records, not original page images.
 * No scoring release or answer correction is implied.
 */
export const CMA_UNIT3_REVIEW_HOLDS = [
  {
    "id": "3.1.3",
    "page": 338,
    "kind": "fair-value-context"
  },
  {
    "id": "3.1.7",
    "page": 342,
    "kind": "instrument-classification"
  },
  {
    "id": "3.2.17",
    "page": 359,
    "kind": "fair-value-context"
  },
  {
    "id": "3.3.8",
    "page": 369,
    "kind": "legacy-credit-loss"
  },
  {
    "id": "3.3.15",
    "page": 376,
    "kind": "fragmented-options"
  },
  {
    "id": "3.3.16",
    "page": 377,
    "kind": "classification-context"
  },
  {
    "id": "3.3.17",
    "page": 379,
    "kind": "legacy-credit-loss"
  },
  {
    "id": "3.4.1",
    "page": 389,
    "kind": "framework-context"
  },
  {
    "id": "3.4.11",
    "page": 400,
    "kind": "missing-input"
  },
  {
    "id": "3.4.41",
    "page": 430,
    "kind": "interleaved-columns"
  },
  {
    "id": "3.4.42",
    "page": 431,
    "kind": "interleaved-columns"
  },
  {
    "id": "3.4.43",
    "page": 434,
    "kind": "interleaved-columns"
  },
  {
    "id": "3.5.13",
    "page": 452,
    "kind": "amortization-policy"
  },
  {
    "id": "3.5.15",
    "page": 455,
    "kind": "development-cost-exceptions"
  },
  {
    "id": "3.5.18",
    "page": 457,
    "kind": "recoverable-value-assumption"
  },
  {
    "id": "3.5.19",
    "page": 458,
    "kind": "litigation-outcome-assumption"
  }
] as const;

export function getCmaUnit3SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol1-su3-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT3_REVIEW_HOLDS.find(entry => entry.id === `3.${Number(match[1])}.${Number(match[2])}`);
}
