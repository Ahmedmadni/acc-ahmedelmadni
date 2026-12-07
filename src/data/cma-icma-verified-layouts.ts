/** Provenance evidence for manual, side-by-side review of specific table-heavy
 * ICMA 2024 retired questions against the owner's 669-page original PDF.
 * PDF page numbers are 1-indexed physical pages; printed page is one less.
 * "verified" means question, choices, table alignment and source key checked.
 * It is NOT a claim of independent professional endorsement by ICMA.
 */
export interface CmaSourceLayoutAudit {
  id: string;
  pdfPage: number;
  printedPage: number;
  answerPdfPage: number;
  answerIndex: number;
  scope: string;
  method: "source-PDF-visual-question-choices-answer-key";
  auditedDate: string;
}
export const CMA_VERIFIED_ICMA_LAYOUTS: CmaSourceLayoutAudit[] = [
  {
    "id": "IMA2024-P2-A-003",
    "pdfPage": 187,
    "printedPage": 186,
    "answerPdfPage": 219,
    "answerIndex": 3,
    "scope": "Two-year financial statement rows and four options",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-12"
  },
  {
    "id": "IMA2024-P2-A-010",
    "pdfPage": 190,
    "printedPage": 189,
    "answerPdfPage": 220,
    "answerIndex": 3,
    "scope": "Year-end liquidity table and quick ratio",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-12"
  },
  {
    "id": "IMA2024-P2-B-084",
    "pdfPage": 255,
    "printedPage": 254,
    "answerPdfPage": 267,
    "answerIndex": 1,
    "scope": "Quarterly drawn balances, rate and commitment fee; stray OCR prefix removed",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-12"
  },
  {
    "id": "IMA2024-P2-C-080",
    "pdfPage": 306,
    "printedPage": 305,
    "answerPdfPage": 322,
    "answerIndex": 0,
    "scope": "Two products, scarce machine hours and outsourcing options",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-12"
  },
  {
    "id": "IMA2024-P2-E-012",
    "pdfPage": 332,
    "printedPage": 331,
    "answerPdfPage": 362,
    "answerIndex": 1,
    "scope": "Original/new asset costs, working capital and tax loss",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-12"
  },
  {
    "id": "IMA2024-P2-E-013",
    "pdfPage": 332,
    "printedPage": 331,
    "answerPdfPage": 362,
    "answerIndex": 2,
    "scope": "Old/new machine components and taxable disposal gain",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-12"
  },
  {
    "id": "IMA2024-P2-E-034",
    "pdfPage": 342,
    "printedPage": 341,
    "answerPdfPage": 366,
    "answerIndex": 0,
    "scope": "Years 0–5 cash flow table and terminal disposal tax",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-12"
  },
  {
    "id": "IMA2024-P2-E-071",
    "pdfPage": 360,
    "printedPage": 359,
    "answerPdfPage": 371,
    "answerIndex": 3,
    "scope": "Year-specific cash inflows/outflows and payback",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-12"
  },
  {
    "id": "IMA2024-P2-A-007",
    "pdfPage": 189,
    "printedPage": 188,
    "answerPdfPage": 219,
    "answerIndex": 0,
    "scope": "Working capital: current-asset and liability detail",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-15"
  },
  {
    "id": "IMA2024-P2-A-030",
    "pdfPage": 197,
    "printedPage": 196,
    "answerPdfPage": 221,
    "answerIndex": 2,
    "scope": "Four-column borrower financial ratios and credit-risk selection",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-15"
  },
  {
    "id": "IMA2024-P2-A-032",
    "pdfPage": 198,
    "printedPage": 197,
    "answerPdfPage": 222,
    "answerIndex": 2,
    "scope": "Two-company leverage, coverage and liquidity comparisons",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-15"
  },
  {
    "id": "IMA2024-P2-A-036",
    "pdfPage": 200,
    "printedPage": 199,
    "answerPdfPage": 223,
    "answerIndex": 2,
    "scope": "Beginning/ending receivables and days-sales-outstanding calculation",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-15"
  },
  {
    "id": "IMA2024-P2-B-023",
    "pdfPage": 237,
    "printedPage": 236,
    "answerPdfPage": 260,
    "answerIndex": 0,
    "scope": "Three-source capital structure and after-tax cost of capital",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-15"
  },
  {
    "id": "IMA2024-P2-B-046",
    "pdfPage": 244,
    "printedPage": 243,
    "answerPdfPage": 263,
    "answerIndex": 3,
    "scope": "Four cash-management alternatives and monthly net savings",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-15"
  },
  {
    "id": "IMA2024-P2-B-061",
    "pdfPage": 248,
    "printedPage": 247,
    "answerPdfPage": 264,
    "answerIndex": 3,
    "scope": "Balance-sheet columns, loan covenant and working-capital decisions",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-15"
  },
  {
    "id": "IMA2024-P2-B-076",
    "pdfPage": 253,
    "printedPage": 252,
    "answerPdfPage": 266,
    "answerIndex": 1,
    "scope": "Commercial-paper versus line-of-credit monthly cash flows; OCR prefix corrected",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-15"
  },
  {
    "id": "IMA2024-P2-C-006",
    "pdfPage": 271,
    "printedPage": 270,
    "answerPdfPage": 312,
    "answerIndex": 2,
    "scope": "Three musical attendance weights, ticket pricing, variable/fixed costs",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-15"
  },
  {
    "id": "IMA2024-P2-C-010",
    "pdfPage": 273,
    "printedPage": 272,
    "answerPdfPage": 313,
    "answerIndex": 1,
    "scope": "Book production cost allocation and operating margin target",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-15"
  },
  {
    "id": "IMA2024-P2-E-014",
    "pdfPage": 333,
    "printedPage": 332,
    "answerPdfPage": 363,
    "answerIndex": 2,
    "scope": "Capital project year-five operating and terminal after-tax flows",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-15"
  },
  {
    "id": "IMA2024-P2-E-056",
    "pdfPage": 353,
    "printedPage": 352,
    "answerPdfPage": 370,
    "answerIndex": 2,
    "scope": "Two-project NPV profiles and linearly interpolated internal rates",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-11-15"
  },
  {
    "id": "IMA2024-P2-C-033",
    "pdfPage": 281,
    "printedPage": 280,
    "answerPdfPage": 315,
    "answerIndex": 2,
    "scope": "Manufacturing cost rows, avoidable overhead, four options and source key",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-034",
    "pdfPage": 281,
    "printedPage": 280,
    "answerPdfPage": 316,
    "answerIndex": 2,
    "scope": "Three marketing alternatives and source key; publisher Plan X formula typo preserved and separately disclosed in bilingual teaching note",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-035",
    "pdfPage": 282,
    "printedPage": 281,
    "answerPdfPage": 316,
    "answerIndex": 1,
    "scope": "Nine output levels, fixed and variable costs, average total cost, four options and source key",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-037",
    "pdfPage": 283,
    "printedPage": 282,
    "answerPdfPage": 316,
    "answerIndex": 1,
    "scope": "Nine output levels, fixed and variable costs, marginal cost of seventh unit, four options and source key",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-044",
    "pdfPage": 286,
    "printedPage": 285,
    "answerPdfPage": 317,
    "answerIndex": 0,
    "scope": "Special-order cost table and alternative contribution; four choices and source key",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-047",
    "pdfPage": 287,
    "printedPage": 286,
    "answerPdfPage": 317,
    "answerIndex": 1,
    "scope": "Bid pricing, twelve labor hours, incremental overhead and administrative costs; options and key",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-049",
    "pdfPage": 288,
    "printedPage": 287,
    "answerPdfPage": 317,
    "answerIndex": 0,
    "scope": "Special order and income-statement cost rows, available capacity, options and source key",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-051",
    "pdfPage": 289,
    "printedPage": 288,
    "answerPdfPage": 318,
    "answerIndex": 1,
    "scope": "Two-product cost table and constrained hours; printed 1m000 denominator typo preserved, explained independently",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-053",
    "pdfPage": 291,
    "printedPage": 290,
    "answerPdfPage": 318,
    "answerIndex": 2,
    "scope": "Three-model cost rows, bottleneck capacity and source key; independently checked savings per machine hour",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-054",
    "pdfPage": 292,
    "printedPage": 291,
    "answerPdfPage": 318,
    "answerIndex": 2,
    "scope": "Manufacturing cost rows, avoidable overhead and alternative use contribution; options and source key",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-057",
    "pdfPage": 293,
    "printedPage": 292,
    "answerPdfPage": 319,
    "answerIndex": 1,
    "scope": "Two alternatives, trade-in allowance and source key",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-058",
    "pdfPage": 294,
    "printedPage": 293,
    "answerPdfPage": 319,
    "answerIndex": 0,
    "scope": "Avoidable cost table, 70 percent fixed-cost reduction, alternative use and key",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-059",
    "pdfPage": 294,
    "printedPage": 293,
    "answerPdfPage": 319,
    "answerIndex": 3,
    "scope": "Incremental machinery and warehouse rentals, manufacturing cost rows and key",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-060",
    "pdfPage": 295,
    "printedPage": 294,
    "answerPdfPage": 319,
    "answerIndex": 2,
    "scope": "Four-stage selling prices and incremental variable costs; cumulative contribution comparison",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-062",
    "pdfPage": 296,
    "printedPage": 295,
    "answerPdfPage": 320,
    "answerIndex": 2,
    "scope": "Joint production table, incremental revenue and separable costs for B and C",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  },
  {
    "id": "IMA2024-P2-C-063",
    "pdfPage": 296,
    "printedPage": 295,
    "answerPdfPage": 320,
    "answerIndex": 1,
    "scope": "Joint-product price and separable-cost table, paired options and source key",
    "method": "source-PDF-visual-question-choices-answer-key",
    "auditedDate": "2026-12-07"
  }
];
