/** Review-only evidence from docs/CMA_UNIT5_ARABIC_WAVE* reports.
 * Page references checked against imported records, not original page images.
 * No scoring release or answer correction is implied.
 */
export const CMA_UNIT5_REVIEW_HOLDS = [
  {
    "id": "5.1.5",
    "page": 554,
    "kind": "breakage-recognition"
  },
  {
    "id": "5.1.7",
    "page": 556,
    "kind": "over-time-criteria"
  },
  {
    "id": "5.1.12",
    "page": 562,
    "kind": "table-reflow-price-adjustment"
  },
  {
    "id": "5.1.15",
    "page": 564,
    "kind": "deposit-classification"
  },
  {
    "id": "5.1.18",
    "page": 567,
    "kind": "pre-commencement-context"
  },
  {
    "id": "5.1.19",
    "page": 568,
    "kind": "bill-and-hold-criteria"
  },
  {
    "id": "5.2.24",
    "page": 598,
    "kind": "legacy-contract-guidance"
  },
  {
    "id": "5.2.25",
    "page": 599,
    "kind": "over-time-criteria"
  },
  {
    "id": "5.2.27",
    "page": 601,
    "kind": "performance-obligation-allocation"
  },
  {
    "id": "5.3.12",
    "page": 619,
    "kind": "reversal-cap-context"
  },
  {
    "id": "5.3.18",
    "page": 625,
    "kind": "recoverability-measurement"
  },
  {
    "id": "5.3.20",
    "page": 627,
    "kind": "assessment-classification"
  }
] as const;

export function getCmaUnit5SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol1-su5-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT5_REVIEW_HOLDS.find(entry => entry.id === `5.${Number(match[1])}.${Number(match[2])}`);
}
