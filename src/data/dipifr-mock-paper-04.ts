import type { DipIfrMockPaper } from "../lib/dipifr-mock-types";

/** Original practice material; not an ACCA paper or reproduction. */
export const paper04: DipIfrMockPaper = {
  id: "dipifr-mock-04",
  number: 4,
  title: { ar: "النموذج الرابع | فقد السيطرة والضرائب والإفصاح", en: "Mock 04 | Loss of control, tax and disclosure" },
  session: "December 2026 / June 2027",
  durationMinutes: 195,
  questions: [
    {
      id: "q1", number: 1, title: "Consolidated profit or loss on loss of control",
      standards: ["IFRS 10", "IAS 36", "IFRS 18", "IFRS 9"],
      exhibits: [
        { title: "Exhibit 1 — The group and the disposal", paragraphs: [
          "Varnock plc manufactures industrial filters. It owns 80% of Alderwake Ltd, a supplier of replaceable filter housings, acquired several years ago. On 30 June 20X7, after all trading for that day had finished, Varnock sold 65 percentage points of Alderwake's ordinary shares to an unrelated buyer for CU6,500 thousand in cash. Varnock lost control and retained 15%, worth CU1,300 thousand at that date. The remaining holding gives neither significant influence nor joint control; Varnock does not elect to present its subsequent fair-value changes in OCI. The fair value remained unchanged through 31 December. No dividends were received.",
          "Alderwake is not a separate major line of business or geographical area. The sale was agreed and completed on the same day; no earlier held-for-sale measurement was needed. Neither entity has investing in assets or lending to customers as a specified main business activity. The parent’s figures below exclude all entries connected with the disposal and retained investment. There are no disposal costs or income tax consequences of the disposal."
        ] },
        { title: "Exhibit 2 — Individual profit or loss for the year ended 31 December 20X7 (CU'000)", table: {
          headers: ["Line item", "Varnock", "Alderwake (full year)"], rows: [
            ["Revenue", "24,000", "9,600"], ["Cost of sales", "(15,000)", "(6,000)"], ["Distribution costs", "(1,700)", "(800)"], ["Administrative expenses", "(2,500)", "(1,000)"], ["Interest on external borrowing", "(600)", "(200)"], ["Income tax expense", "(800)", "(400)"], ["Profit for the year", "3,400", "1,200"]
          ]
        }, paragraphs: ["Before consolidation adjustments, exactly half of each of Alderwake's full-year income and expense totals relates to the six months to 30 June. Those first-half totals already include the transactions described below. There are no dividends, OCI items or other owner transactions in Alderwake during the first half."] },
        { title: "Exhibit 3 — Net assets and goodwill", paragraphs: [
          "At 1 January 20X7 the carrying amount of Alderwake's identifiable net assets for consolidation was CU6,000 thousand, equal to the amount in its own records. Group goodwill relating to Alderwake was CU800 thousand and the consolidated carrying amount of the non-controlling interest was CU1,300 thousand. NCI was originally measured at fair value. On 30 June, immediately before disposal, an impairment review established a CU200 thousand goodwill impairment, not recorded in either individual statement. No other impairment, fair-value adjustment or reserve recycling is needed."
        ] },
        { title: "Exhibit 4 — Internal trading", paragraphs: [
          "During the period to 30 June, Alderwake sold housings to Varnock for CU1,200 thousand, at CU900 thousand cost. Varnock sold all those housings to outside customers before 30 June; no goods remained at disposal or year end. The CU1,200 thousand charge is included in Varnock's annual cost of sales and in Alderwake's first-half revenue; the CU900 thousand original cost is in Alderwake's first-half cost of sales. The companies traded with each other no further during the year.",
          "Varnock also provided scheduling support to Alderwake during the period to 30 June, charging CU200 thousand, in Varnock's annual revenue and Alderwake's first-half administrative expenses. All charges were settled before the disposal."
        ] },
        { title: "Exhibit 5 — Presentation assumptions", paragraphs: ["Apply IFRS 18 to present profit or loss by function for the year. Present the loss on goodwill impairment and gain or loss on disposal as separate line items if material; no other investing, discontinued-operation or financing items arise apart from those stated. Ignore tax effects of other consolidation adjustments. Attribute profit to owners and NCI; amounts are CU'000."] }
      ],
      parts: [{ id: "q1a", enrichment: {"ar": "تصرف جزئي مع فقدان السيطرة", "en": "Partial disposal with loss of control"}, label: "Required", marks: 25, requirement: "Prepare Varnock group's consolidated statement of profit or loss for the year ended 31 December 20X7, including the attribution of profit. Show all material consolidation and disposal workings." }]
    },
    {
      id: "q2", number: 2, title: "Financial assets, revaluation and professional ethics",
      standards: ["IFRS 9", "IAS 16", "IESBA Code"],
      exhibits: [
        { title: "Exhibit 1 — Debt investment and credit deterioration", paragraphs: [
          "Brinlow Instruments Ltd reports at 31 December 20X7. All amounts in this question are CU'000; ignore tax. On 1 January it purchased a fixed-rate corporate bond for 2,000, equal to its face amount and fair value. The contractual annual coupon and original effective interest rate are both 5%; the annual coupon is received on 31 December and principal is repaid at maturity. There are no other fees, contingent features or leverage. The documented business model is to collect contractual cash flows, not to sell the bond.",
          "The initial 12-month expected credit loss (ECL) was 20 and has already been recorded. At the year end reliable forecasts show a significant increase in credit risk since initial recognition, although the issuer is not credit-impaired. The risk team estimates the following mutually exclusive lifetime scenarios, with the discounted cash shortfalls already measured using the original effective interest rate. No additional discounting is required. The finance manager has not recognised any subsequent loss allowance."
        ], table: { headers: ["Scenario", "Probability", "Discounted lifetime shortfall"], rows: [["Full payment", "70%", "0"], ["Rescheduling", "20%", "120"], ["Default", "10%", "700"]] } },
        { title: "Exhibit 2 — Equity holding", paragraphs: ["On 1 January Brinlow also bought listed ordinary shares for 500, held for short-term trading. Their fair value at 31 December is 570; no dividends were declared. There are no transaction costs. The manager wants to record the fair-value increase in OCI."] },
        { title: "Exhibit 3 — Revaluation of a class of calibration equipment", paragraphs: [
          "Brinlow uses the revaluation model for its entire class of calibration equipment and commissions reliable fair valuations when needed. There is only one asset in this class. On 1 January 20X7, before revaluation, the asset has a carrying amount of 720 and a previous downward revaluation loss of 60 recognised in profit or loss. There is no opening revaluation surplus. Its fair value on 1 January is 900, residual value nil and remaining useful life five years. Straight-line depreciation is appropriate.",
          "At 31 December 20X7, after a full year's depreciation, a second independent valuation establishes a fair value of 650. The asset remains available for use. The company has not elected to transfer revaluation surplus progressively to retained earnings. No entries for either revaluation or this year's depreciation have been made."
        ] },
        { title: "Exhibit 4 — Year-end pressure", paragraphs: ["The head of finance is related to your promotion committee. She requests that you delay the bond loss adjustment and put the equity gain into OCI because management is concerned about the lending covenant and wants to hide credit deterioration and trading volatility; she asks you to omit the correspondence with the risk team from the year-end file and promises you a retention bonus if you agree. The draft will be supplied to the board and external auditors next week. You are the reporting accountant with access to the audit committee chair and the company's ethics escalation procedure."] }
      ],
      parts: [
        { id: "q2a", label: "(a)", marks: 10, requirement: "Explain the classification and measurement of both investments under IFRS 9, calculate their closing carrying amounts and the profit or loss effects for 20X7, and provide the necessary year-end entries. Distinguish the total annual ECL expense from the unrecorded year-end adjustment." },
        { id: "q2b", label: "(b)", marks: 10, requirement: "Calculate and explain the asset's revaluations and depreciation for 20X7 under IAS 16, including journal entries, closing carrying amount and closing revaluation surplus." },
        { id: "q2c", label: "(c)", marks: 5, requirement: "Identify the specific ethical principles and threats raised by the head of finance's instructions and recommend practical steps you should take." }
      ]
    },
    {
      id: "q3", number: 3, title: "Deferred tax recognition and measurement",
      standards: ["IAS 12", "IAS 16"],
      exhibits: [
        { title: "Exhibit 1 — Advisory brief", paragraphs: [
          "You advise Quillmead Ceramics Ltd, a manufacturer preparing its 31 December 20X7 accounts. All amounts are CU'000. At the start of 20X7 it had gross recognised deferred tax liabilities of 80 and gross recognised deferred tax assets of 25. There were no unrecognised temporary differences carried forward apart from loss carryforwards described below. The reconciled current tax expense for 20X7 is 180 and needs no amendment. All deferred tax balances reverse under a 25% tax rate enacted before year end, and there are no uncertain tax treatments."
        ] },
        { title: "Exhibit 2 — Closing balances and tax treatment", table: {
          headers: ["Item", "Carrying amount", "Tax treatment"], rows: [
            ["Production machinery", "1,400", "Remaining tax depreciation deductions total 1,000 during use."],
            ["Owner-occupied land", "2,400", "Tax cost remains 1,800; the carrying amount was increased by 600 in OCI at 31 December 20X7."],
            ["Product warranty provision (liability)", "220", "Costs deductible in full only on payment."],
            ["Contract liability for service receipts taxed immediately", "160", "All 160 has already been taxed; future accounting revenue will not be taxable."]
          ]
        }, paragraphs: ["Recover the machinery through use and the land through sale at the stated carrying amount. Land had no temporary difference at the start of the year. Profitable activities outside the ring-fenced loss activity have sufficient taxable temporary differences reversing in the same periods to support the warranty and contract-liability deductible differences. No other closing temporary differences exist except unused losses in Exhibit 3. All deferred tax movements other than the land revaluation relate to profit or loss; nothing arises from a business combination or directly in equity."] },
        { title: "Exhibit 3 — Tax losses and forecast evidence", paragraphs: [
          "Unused tax losses of 800 relate to a separately ring-fenced activity of the same legal entity. They expire in two years and can be used only against taxable profits of that activity, not the other taxable temporary differences above. There is no viable tax-planning opportunity. The activity has recently made losses, but signed contracts and independent budgets provide convincing evidence of probable taxable profit of 300 before expiry (excluding any tax-loss deduction). No further probable taxable profit before expiry can be supported. Assume no loss asset was recognised at the start of the year."
        ] },
        { title: "Exhibit 4 — Financial statement decisions", paragraphs: ["The finance manager argues that deferred tax liabilities should be omitted because none will be paid immediately, that the entire unused-loss asset must be recognised, and that a five-year discount should apply to all balances. The entity has a legally enforceable right to offset current tax assets and liabilities, and all the recognised deferred tax relates to the same taxable entity and same tax authority."] }
      ],
      parts: [
        { id: "q3a", label: "(a)", marks: 10, requirement: "Explain the temporary-difference approach and calculate the tax base, type of temporary difference and closing deferred tax (before loss carryforwards) for each item in Exhibit 2. Explain how the tax effects of use versus settlement follow the facts." },
        { id: "q3b", label: "(b)", marks: 7, requirement: "Evaluate the evidence for recognising an asset for unused losses, calculate the recognised and unrecognised tax benefits and explain the implications for disclosure and subsequent reassessment." },
        { id: "q3c", label: "(c)", marks: 8, requirement: "Reconcile the opening and closing deferred tax balances, allocating movements to profit or loss and OCI; calculate total income tax expense in profit or loss and explain the appropriate presentation and whether discounting or omission is permitted." }
      ]
    },
    {
      id: "q4", number: 4, title: "Three independent technical consultations",
      standards: ["IAS 7", "IFRS 18", "IAS 24", "IAS 20", "IAS 16"],
      exhibits: [
        { title: "Exhibit 1 — Cash flow classification at Fernlace Pumps", paragraphs: [
          "Fernlace Pumps makes water pumps and has no specified main business activity of investing or providing finance to customers. It applies IFRS 18 and the consequential IAS 7 requirements. It prepares the direct-method operating cash flow section. Opening cash and cash equivalents were 75. There are no foreign exchange effects, and the transactions below are all amounts of actual cash except where identified. Figures are CU'000; income taxes cannot be identified specifically with financing or investing activities."
        ], table: { headers: ["Transaction", "Amount"], rows: [
          ["Receipts from customers", "840"], ["Payments to suppliers and staff", "(570)"], ["Income taxes paid", "(50)"], ["Cash purchase of machinery", "(200)"], ["Proceeds on sale of old equipment", "90"], ["Interest received on bank deposit", "12"], ["Dividends received on passive share investment", "8"], ["New loan proceeds", "300"], ["Loan principal repaid", "(110)"], ["Interest paid on borrowing", "(30)"], ["Dividends paid to owners", "(40)"], ["Equipment obtained through a lease, no initial cash payment", "150"]
        ] } },
        { title: "Exhibit 2 — Connections at Norvale Packaging", paragraphs: [
          "Norvale Packaging's board director is a member of key management personnel. Her spouse controls a transport company that supplied Norvale with services worth 380 during 20X7. At 31 December 90 remains payable on ordinary 30-day credit, unsecured and to be settled in cash. The procurement manager says the agreed prices were competitive but there is no independent evidence to substantiate an arm's length assertion. No commitments or impairment allowances exist in respect of these balances.",
          "Norvale's direct parent, which is also its ultimate controlling party, provided a material guarantee over Norvale's 600 bank loan, receiving no fee. No amount is currently payable to the parent under the guarantee. A separate unrelated customer buys 32% of Norvale's output but has no control, joint control, significant influence or management connection. Total compensation of key management personnel comprises short-term benefits of 520, post-employment benefits of 60 and share-based payments of 80; other categories are nil. Figures are CU'000."
        ] },
        { title: "Exhibit 3 — Incentives at Cedarloom Foods", paragraphs: [
          "On 1 July 20X7 Cedarloom acquired and commissioned a packaging unit costing 1,200 with a six-year useful life and nil residual value. The government approved a 360 capital grant and paid it on that date. Management has reasonable assurance it will meet all grant conditions. Straight-line depreciation is appropriate, and Cedarloom chooses the deferred-income presentation for asset-related grants.",
          "On 20 December the government also confirmed an unconditional 90 subsidy solely to reimburse losses already incurred in a discontinued export campaign. It is available without future related costs; collection in January 20X8 is reasonably assured. Neither grant nor depreciation has been recorded yet. Amounts are CU'000; ignore tax."
        ] }
      ],
      parts: [
        { id: "q4a", enrichment: {"ar": "إعداد قائمة التدفقات النقدية", "en": "Cash flow statement preparation"}, label: "(a)", marks: 9, requirement: "Prepare the summarised cash flow sections and closing cash balance for Fernlace in accordance with current IAS 7 (as amended by IFRS 18). Explain the treatment of the non-cash equipment lease and the interest and dividend flows." },
        { id: "q4b", label: "(b)", marks: 8, requirement: "Advise Norvale on identifying related parties, the disclosures required for the service transaction, guarantee, controlling party and key management compensation, and whether the major customer or an arm's length assertion should be included." },
        { id: "q4c", label: "(c)", marks: 8, requirement: "Calculate and explain Cedarloom's accounting for both grants and the machine for 20X7, including entries and carrying amounts. Briefly demonstrate how the figures would differ under the permitted deduction-from-asset presentation." }
      ]
    }
  ]
};
