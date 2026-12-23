import type { DipIfrMockPaper } from "../lib/dipifr-mock-types";

/** Independently authored practice material; not an official ACCA paper. */
export const paper17: DipIfrMockPaper = {
  id: "dipifr-mock-17", number: 17,
  title: { ar: "النموذج السابع عشر | الربح المجمع والإيجار والضريبة", en: "Mock 17 | Consolidated profit, leases and tax" },
  session: "December 2026 / June 2027", durationMinutes: 195,
  questions: [
    { id: "q1", number: 1, title: "Consolidated profit or loss of an industrial group",
      standards: ["IFRS 10", "IFRS 3", "IAS 23", "IAS 2", "IAS 16", "IFRS 18"], exhibits: [
        { title: "Exhibit 1 — Group and reporting date", paragraphs: [
          "Copper Finch plc manufactures temperature monitors. It acquired control of domestic supplier Juniper Kiln Ltd on 1 July 20X7 by purchasing 80% of its ordinary shares; control remained unchanged. Both have December year ends and CU functional and presentation currency. Neither has investing or customer financing as a specified main business activity.",
          "All amounts in this question are CU thousands. Ignore tax effects of consolidation adjustments; both draft tax charges are correct. There are no other subsidiaries, OCI or discontinued operations."
        ] },
        { title: "Exhibit 2 — Separate draft profit or loss for 20X7", table: { headers: ["Line item", "Copper Finch", "Juniper Kiln"], rows: [
          ["Revenue", "18,000", "9,600"], ["Cost of sales", "(10,500)", "(5,600)"], ["Distribution expenses", "(1,000)", "(800)"], ["Administrative expenses", "(1,500)", "(1,060)"], ["Interest income", "90", "–"], ["Finance expense", "(300)", "(80)"], ["Income tax expense", "(900)", "(400)"], ["Profit", "3,890", "1,660"]
        ] }, paragraphs: ["Juniper's recurring administration of 900 and other draft lines accrue evenly. The exceptional administration charge of 160 (Exhibit 4) arose entirely after acquisition."] },
        { title: "Exhibit 3 — Acquisition-date assets", paragraphs: [
          "Juniper's acquisition inventory had a fair value 120 above its carrying amount. Every item of that inventory was sold to external customers after 1 July and before 31 December. Office equipment had an acquisition-date fair value 320 above carrying amount, a remaining useful life of four years and nil residual value. Charge straight-line depreciation to administration. Other acquisition accounting is complete; no goodwill impairment."
        ] },
        { title: "Exhibit 4 — Internal technical support", paragraphs: [
          "In November Copper Finch supplied oven-controller training and diagnostics to Juniper and invoiced 160. The parent included all of this amount in revenue and Juniper included it in administrative expenses. The service was consumed immediately; no inventory or other asset survives. The invoice was paid in full. The parent's own costs of providing that service are included in its draft expenses and are correctly recorded."
        ] },
        { title: "Exhibit 5 — Construction funding", paragraphs: [
          "At acquisition Copper Finch made a construction loan to Juniper, financed by external borrowing in Copper Finch's own name. During the six months to December Juniper capitalised 90 of interest on the intragroup loan into a qualifying kiln construction project, while the parent recognised 90 as interest income. Juniper's external finance expenses do not include this interest. The parent's draft finance expense of 300 includes 72 of actual external borrowing costs directly attributable to that project; all IAS 23 capitalisation conditions are met throughout these six months. The remaining 228 is not eligible. The project is not ready for use at year end. There are no other borrowing-cost adjustments."
        ] }
      ], parts: [{ id: "q1a", label: "Required", marks: 25, requirement: "Prepare the consolidated statement of profit or loss of Copper Finch Group for the year ended 31 December 20X7, including the applicable IFRS 18 subtotals and attribution to owners of the parent and non-controlling interests. Show supporting workings, including the consolidation adjustment to the project carrying amount. Explanatory narrative is not required." }] },
    { id: "q2", number: 2, title: "Tax on a lease, a group share award and professional conduct", standards: ["IAS 12", "IFRS 2", "Ethics"], exhibits: [
      { title: "Exhibit 1 — Lease tax records", paragraphs: [
        "Spruce Loom Ltd commenced a lease on 1 January 20X7, recognising a right-of-use asset and lease liability of CU480 thousand each. There were no initial direct costs, prepayments or restoration obligations. At 31 December the asset is CU400 thousand after depreciation of 80. Lease interest is 24 and the cash payment is 84. Tax legislation permits deductions only for lease payments as made, with deductions attributed to settlement of the lease liability. The asset and liability both have nil tax bases at commencement and year end. The lease transaction initially affects neither accounting nor taxable profit. The enacted tax rate is 25%; sufficient taxable profit is probable, all tax items relate to the same taxable entity and authority, and the company has a legally enforceable right to offset current tax balances. The deferred tax effects are confined to profit or loss."
      ] },
      { title: "Exhibit 2 — Parent's shares for subsidiary employees", paragraphs: [
        "On 1 January 20X5 Spruce Loom's parent granted 200 of its own ordinary shares to each of 150 employees of Spruce Loom. The only vesting condition is three years' continuous employment with the subsidiary. Grant-date fair value was CU6 per share. At the end of 20X5 135 employees were expected to complete service, at the end of 20X6 the estimate was 126, and 120 actually completed service on 31 December 20X7. Market share price had risen to CU9 by vesting. Spruce Loom has no obligation to settle and there is no recharge agreement. The parent settles in its own ordinary shares. All employee services are administrative expenses; ignore tax."
      ] },
      { title: "Exhibit 3 — Unverified accounting advice", paragraphs: [
        "Spruce Loom's accountant is asked to approve an automated journal based on an artificial-intelligence assistant's answer. The response confidently states that the initial recognition exemption always prevents recognition of deferred tax on leases, but cites an outdated edition of the standard. The controller is unavailable and filing is tomorrow. A colleague suggests relying on the software's previous accuracy. The professional accountant can access current standards and a tax specialist."
      ] }
    ], parts: [
      { id: "q2a", label: "(a)", marks: 10, requirement: "Explain the IAS 12 treatment at commencement and at year end. Calculate the temporary differences, deferred tax balances and profit or loss effect, give the tax journal entries and explain offsetting." },
      { id: "q2b", label: "(b)", marks: 10, requirement: "Explain classification and measurement in the subsidiary's, parent's and consolidated financial statements; calculate the annual expenses and cumulative amounts for all three years and give the relevant entries." },
      { id: "q2c", label: "(c)", marks: 5, requirement: "Identify the professional and ethical issues in Exhibit 3 and recommend a proportionate response before approval." }
    ] },
    { id: "q3", number: 3, title: "Intermediate lessor and reassessing a lease term", standards: ["IFRS 16"], exhibits: [
      { title: "Exhibit 1 — Warehouse subletting", paragraphs: [
        "On 1 January 20X7 Cedar Span Ltd retains a four-year head lease on a warehouse with 20 years of economic life remaining. Immediately before entering into a sublease of the entire warehouse, Cedar Span has a carrying amount of CU420 thousand for its right-of-use asset and CU410 thousand for its head lease liability. The new sublease covers the whole remaining four-year head lease term; annual rents of 110 are due on each 31 December, beginning 20X7. There is no residual interest or guaranteed residual value and no initial direct costs. The rate implicit in the sublease is 5% annually; the four-year annuity factor at that rate is 3.54595. The head lease continues unchanged, its annual rate is 6%, and its 20X7 cash payment is 108. All amounts are CU thousands and no impairment or lease credit losses are required."
      ] },
      { title: "Exhibit 2 — Factory renewal option", paragraphs: [
        "In a separate transaction, Cedar Span holds a factory lease. On 1 January 20X7 two years of its non-cancellable three-year term remain. At that date the liability is 180 and the right-of-use asset is 160. An originally excluded two-year renewal option allows annual fixed payments of 100 in each of years three and four after that date; payments for the two remaining non-cancellable years are also 100. Management has just made a significant irreversible decision within its control to fit specialised production equipment that cannot economically be relocated and will operate beyond the existing term. It is now reasonably certain that the renewal option will be exercised. At reassessment before 20X7 interest, payment and depreciation, the revised incremental rate is 6% (four-year annuity factor 3.46511). The asset has at least four years of useful life left."
      ] },
      { title: "Exhibit 3 — Usage rent", paragraphs: [
        "The separate factory lease in Exhibit 2 also requires CU2 for every batch processed. Cedar Span processed 8,000 batches during 20X7. The amount is solely usage-based, neither in-substance fixed nor linked to an index or rate, and none qualifies for recognition in the cost of another asset. Management wants to add expected production rentals for all four remaining years to the reassessed liability."
      ] }
    ], parts: [
      { id: "q3a", label: "(a)", marks: 10, requirement: "Assess the sublease classification and explain and calculate the commencement and year-end entries for both head lease and sublease, showing finance income and expense." },
      { id: "q3b", label: "(b)", marks: 9, requirement: "Explain why the lease term is reassessed, calculate the revised liability and asset at reassessment and their 20X7 year-end amounts, with relevant entries." },
      { id: "q3c", label: "(c)", marks: 6, requirement: "Explain and calculate the accounting for usage-based rent. Contrast this with payments dependent on an index or rate, including initial and subsequent measurement and entries." }
    ] },
    { id: "q4", number: 4, title: "Three reporting queries: a government loan, EPS and quoted prices", standards: ["IAS 20", "IFRS 9", "IAS 16", "IAS 33", "IFRS 13"], exhibits: [
      { title: "Exhibit 1 — Government financing", paragraphs: [
        "Marble Dart plc receives CU600 thousand on 1 January 20X7 from a development authority to buy machinery: interest-free, fully repayable in three years. Comparable market borrowing at inception bears 4% annual interest; the three-year discount factor is 0.88900. The company purchases machinery for 600, available for use immediately, with a five-year life and nil residual value. It reasonably expects to meet the grant's conditions, including using the machinery for its own production for five years. Its policy is to recognise grants relating to assets as deferred income. The accountant proposes treating the entire loan as free income on receipt."
      ] },
      { title: "Exhibit 2 — Share issues", paragraphs: [
        "On 1 January 20X7 another listed entity had 2,000,000 ordinary shares outstanding. On 1 July it made a one-for-four bonus issue and on 1 October issued 500,000 ordinary shares for full market value in cash. October shares did not participate in the bonus. There were no preference dividends or potential ordinary shares. Earnings attributable to ordinary shareholders are CU630 thousand in 20X7 and CU450 thousand in 20X6. The share count was 2,000,000 throughout 20X6. The finance team has provided a current-year weighted average denominator of 2,625,000 shares and basic EPS of 24 cents. Published prior-year EPS was 22.5 cents and the team proposes leaving that comparative unchanged. Management argues that because profit increased by 40%, the EPS trend must also be 40%."
      ] },
      { title: "Exhibit 3 — Orderly market measurement", paragraphs: [
        "Marble Dart owns 60,000 identical listed shares in an unrelated entity. The accessible principal market is active. At the measurement date market bid and offer prices are CU12.40 and CU12.60 respectively. The company's established midpoint convention is consistent with the price within the spread at which market participants transact. A broker quotes CU11.90 per share for a forced immediate liquidation of the entire holding, available only under a distressed seller's deadline. The broker fee would be CU0.10 per share. Management argues that its large holding deserves a blockage discount and proposes the liquidation quote minus the fee. The forced quote is not representative of an orderly sale."
      ] }
    ], parts: [
      { id: "q4a", label: "(a)", marks: 9, requirement: "Explain and calculate initial recognition and 20X7 accounting for the below-market loan and asset grant under the company's policy. Show material effects on profit or loss and the statement of financial position." },
      { id: "q4b", label: "(b)", marks: 8, requirement: "Explain why bonus and full-price shares receive different treatment, whether the team's current-year EPS and unadjusted comparative are appropriate, and why profit and EPS trends may differ. Support your advice with a brief illustrative check." },
      { id: "q4c", label: "(c)", marks: 8, requirement: "Advise on an appropriate fair value basis for the shareholding, hierarchy level and treatment of the bid-ask spread, forced-sale quote, blockage discount and broker fee. Use the given prices to support your advice." }
    ] }
  ]
};
