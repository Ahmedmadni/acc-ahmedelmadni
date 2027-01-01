/** Review-only evidence from docs/CMA_UNIT10_ARABIC_REVIEW_2026-11-26.md.
 * Page references checked against the imported source records; original pages
 * have not been visually certified. This ledger does not release scoring holds.
 */
export const CMA_UNIT10_REVIEW_HOLDS = [
  {
    "id": "10.1.11",
    "page": 1049,
    "kind": "fragmented-options"
  },
  {
    "id": "10.2.2",
    "page": 1060,
    "kind": "missing-diagram"
  },
  {
    "id": "10.2.10",
    "page": 1066,
    "kind": "missing-diagram"
  },
  {
    "id": "10.3.4",
    "page": 1080,
    "kind": "legacy-reference"
  },
  {
    "id": "10.3.9",
    "page": 1083,
    "kind": "capacity-scope"
  }
] as const;

export function getCmaUnit10SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol1-su10-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT10_REVIEW_HOLDS.find(entry => entry.id === `10.${Number(match[1])}.${Number(match[2])}`);
}
