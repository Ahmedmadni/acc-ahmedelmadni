/** Review-only evidence from docs/CMA_UNIT9_ARABIC_WAVE* reports.
 * Page references checked against imported records, not original page images.
 * No scoring release or answer correction is implied.
 */
export const CMA_UNIT9_REVIEW_HOLDS = [
  {
    "id": "9.1.1",
    "page": 904,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.1.2",
    "page": 905,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.1.3",
    "page": 906,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.1.4",
    "page": 907,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.1.5",
    "page": 908,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.1.7",
    "page": 910,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.1.8",
    "page": 911,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.1.24",
    "page": 927,
    "kind": "missing-input"
  },
  {
    "id": "9.1.30",
    "page": 936,
    "kind": "allocation-method-classification"
  },
  {
    "id": "9.1.39",
    "page": 948,
    "kind": "inventory-consistency"
  },
  {
    "id": "9.1.40",
    "page": 951,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.1.41",
    "page": 951,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.1.42",
    "page": 952,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.1.43",
    "page": 953,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.2.10",
    "page": 967,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.2.23",
    "page": 978,
    "kind": "interleaved-columns"
  },
  {
    "id": "9.2.24",
    "page": 978,
    "kind": "missing-period-data"
  },
  {
    "id": "9.2.34",
    "page": 991,
    "kind": "missing-input"
  },
  {
    "id": "9.3.1",
    "page": 994,
    "kind": "inferred-key"
  },
  {
    "id": "9.3.3",
    "page": 996,
    "kind": "truncated-table"
  },
  {
    "id": "9.3.4",
    "page": 997,
    "kind": "truncated-table"
  },
  {
    "id": "9.3.5",
    "page": 998,
    "kind": "truncated-table"
  },
  {
    "id": "9.3.6",
    "page": 999,
    "kind": "truncated-table"
  },
  {
    "id": "9.3.7",
    "page": 1001,
    "kind": "truncated-table"
  },
  {
    "id": "9.3.21",
    "page": 1015,
    "kind": "incomplete-table"
  },
  {
    "id": "9.3.27",
    "page": 1022,
    "kind": "truncated-table"
  },
  {
    "id": "9.3.28",
    "page": 1024,
    "kind": "truncated-table"
  },
  {
    "id": "9.3.30",
    "page": 1026,
    "kind": "truncated-table"
  },
  {
    "id": "9.3.31",
    "page": 1030,
    "kind": "truncated-table"
  },
  {
    "id": "9.3.32",
    "page": 1033,
    "kind": "truncated-table"
  },
  {
    "id": "9.3.33",
    "page": 1035,
    "kind": "inconsistent-percentages"
  }
] as const;

export function getCmaUnit9SourceReview(questionId: string) {
  const match = /^cma-gleim-2025-vol1-su9-s(\d+)-q(\d+)$/.exec(questionId);
  if (!match) return undefined;
  return CMA_UNIT9_REVIEW_HOLDS.find(entry => entry.id === `9.${Number(match[1])}.${Number(match[2])}`);
}
