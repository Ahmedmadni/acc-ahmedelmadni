/** Review-only evidence from imported table-reflowed flags.
 * Page references checked against imported records, not original page images.
 * No scoring release or answer correction is implied.
 */
export const CMA_UNIT11_REVIEW_HOLDS = [
  {
    "id": "11.2.12",
    "page": 38,
    "kind": "table-reflowed"
  },
  {
    "id": "11.2.13",
    "page": 38,
    "kind": "table-reflowed"
  }
] as const;

export function getCmaUnit11SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol2-su11-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT11_REVIEW_HOLDS.find(entry => entry.id === `11.${Number(match[1])}.${Number(match[2])}`);
}
