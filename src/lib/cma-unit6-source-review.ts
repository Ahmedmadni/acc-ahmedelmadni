/** Review-only evidence from docs/CMA_UNIT6_ARABIC_REVIEW_2026-11-25.md.
 * Page references checked against imported records, not original page images.
 * No scoring release or answer correction is implied.
 */
export const CMA_UNIT6_REVIEW_HOLDS = [
  {
    "id": "6.1.8",
    "page": 636,
    "kind": "fragmented-options"
  },
  {
    "id": "6.3.1",
    "page": 661,
    "kind": "definition-scope"
  },
  {
    "id": "6.3.4",
    "page": 663,
    "kind": "framework-edition"
  },
  {
    "id": "6.4.1",
    "page": 669,
    "kind": "stakeholder-context"
  },
  {
    "id": "6.4.7",
    "page": 673,
    "kind": "subjective-assumption"
  },
  {
    "id": "6.4.10",
    "page": 675,
    "kind": "ambiguous-answer"
  }
] as const;

export function getCmaUnit6SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol1-su6-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT6_REVIEW_HOLDS.find(entry => entry.id === `6.${Number(match[1])}.${Number(match[2])}`);
}
