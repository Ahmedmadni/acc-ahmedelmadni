/** Review-only evidence from imported table-reflowed flags.
 * Page references checked against imported records, not original page images.
 * No scoring release or answer correction is implied.
 */
export const CMA_UNIT13_REVIEW_HOLDS = [
  {
    "id": "13.1.34",
    "page": 248,
    "kind": "table-reflowed"
  },
  {
    "id": "13.3.23",
    "page": 287,
    "kind": "table-reflowed"
  }
] as const;

export function getCmaUnit13SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol2-su13-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT13_REVIEW_HOLDS.find(entry => entry.id === `13.${Number(match[1])}.${Number(match[2])}`);
}
