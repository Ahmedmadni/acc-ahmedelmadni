/** Review-only evidence from docs/CMA_UNIT2_ARABIC_WAVE* reports.
 * Page references checked against imported records, not original page images.
 * No scoring release or answer correction is implied.
 */
export const CMA_UNIT2_REVIEW_HOLDS = [
  {
    "id": "2.1.1",
    "page": 219,
    "kind": "receivable-classification"
  },
  {
    "id": "2.1.3",
    "page": 221,
    "kind": "allowance-sign-framework"
  },
  {
    "id": "2.1.6",
    "page": 225,
    "kind": "returns-recognition-context"
  },
  {
    "id": "2.2.1",
    "page": 241,
    "kind": "inventory-period-mismatch"
  },
  {
    "id": "2.2.3",
    "page": 243,
    "kind": "shipping-terms-context"
  },
  {
    "id": "2.2.10",
    "page": 249,
    "kind": "inventory-cogs-mismatch"
  },
  {
    "id": "2.3.4",
    "page": 263,
    "kind": "legacy-revenue-guidance"
  },
  {
    "id": "2.3.8",
    "page": 267,
    "kind": "policy-estimate-classification"
  },
  {
    "id": "2.3.33",
    "page": 293,
    "kind": "lifo-transition-context"
  },
  {
    "id": "2.4.4",
    "page": 303,
    "kind": "split-table-digits"
  },
  {
    "id": "2.4.9",
    "page": 308,
    "kind": "market-floor-mismatch"
  },
  {
    "id": "2.4.12",
    "page": 312,
    "kind": "inventory-aggregation-context"
  },
  {
    "id": "2.4.32",
    "page": 333,
    "kind": "malformed-table"
  }
] as const;

export function getCmaUnit2SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol1-su2-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT2_REVIEW_HOLDS.find(entry => entry.id === `2.${Number(match[1])}.${Number(match[2])}`);
}
