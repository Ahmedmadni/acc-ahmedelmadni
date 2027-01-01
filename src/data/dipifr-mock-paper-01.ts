import type { DipIfrMockPaper } from "../lib/dipifr-mock-types";

/** Original practice material; not an ACCA paper or a reproduction of one. */
export const paper01: DipIfrMockPaper = {
  id: "dipifr-mock-01",
  number: 1,
  title: { ar: "النموذج الأول | تطبيق المعايير وإعداد القوائم", en: "Mock 01 | Reporting and application" },
  session: "December 2026 / June 2027",
  durationMinutes: 195,
  questions: [
    {
      id: "q1", number: 1, title: "A consolidated statement of financial position",
      standards: ["IFRS 3", "IFRS 10", "IAS 16", "IAS 2", "IAS 36", "IFRS 18"],
      exhibits: [
        {
          title: "Exhibit 1 — Group background",
          paragraphs: [
            "Valeweld plc manufactures temperature-controlled cabinets. On 1 July 20X7 it acquired 80% of the ordinary shares of Moorline Ltd, a component supplier, and obtained control on that date. The cash consideration of CU7,200 thousand is included in Valeweld's investment balance. Both companies have a 31 December year end.",
            "At the acquisition date Moorline's retained earnings were CU2,100 thousand; its ordinary share capital had not changed during the year. The fair value of the 20% non-controlling interest at acquisition was CU1,400 thousand. The group measures the non-controlling interest at fair value, and the acquisition has no other consideration or pre-existing interest."
          ]
        },
        {
          title: "Exhibit 2 — Statements of financial position at 31 December 20X7 (CU'000)",
          table: {
            headers: ["Line item", "Valeweld", "Moorline"],
            rows: [
              ["Property, plant and equipment", "18,600", "7,200"],
              ["Investment in Moorline", "7,200", "—"],
              ["Inventories", "4,500", "1,950"],
              ["Trade receivables", "3,800", "1,450"],
              ["Cash and cash equivalents", "900", "400"],
              ["Total assets", "35,000", "11,000"],
              ["Ordinary share capital", "12,000", "4,000"],
              ["Retained earnings", "10,800", "3,000"],
              ["Long-term borrowings", "7,000", "2,500"],
              ["Trade payables", "5,200", "1,500"],
              ["Total equity and liabilities", "35,000", "11,000"]
            ]
          }
        },
        {
          title: "Exhibit 3 — Acquisition-date fair value and goodwill",
          paragraphs: [
            "At 1 July 20X7 one production machine in Moorline had a fair value CU600 thousand above its carrying amount. Its remaining useful life at that date was five years and its residual value was nil. It was available for use throughout the period after acquisition. Both entities use straight-line depreciation. No fair value adjustment is included in Moorline's individual accounts.",
            "A year-end impairment review establishes a loss of CU250 thousand, wholly attributable to the goodwill from Moorline's acquisition. Moorline itself is a cash-generating unit. No other group goodwill exists and no impairment is recorded in either individual company."
          ]
        },
        {
          title: "Exhibit 4 — Intragroup trading and balances",
          paragraphs: [
            "After acquisition Moorline sold components to Valeweld for CU600 thousand, charging a mark-up of 25% on cost. Forty per cent of those components remain in Valeweld's inventory at 31 December. The components are not impaired; all the other components were sold to external customers before the year end.",
            "At the year end, CU300 thousand of that sale remains unpaid. This amount is included in the respective trade receivable and payable balances. The records agree; there are no goods or cash in transit."
          ]
        },
        {
          title: "Exhibit 5 — Reporting assumptions",
          paragraphs: [
            "Ignore all income tax consequences of the consolidation adjustments for this question. Borrowings are due more than twelve months after the year end; all inventories and trade receivables/payables are current. Round figures to one decimal place where necessary."
          ]
        }
      ],
      parts: [
        { id: "q1a", label: "Required", marks: 25, requirement: "Prepare Valeweld group's consolidated statement of financial position as at 31 December 20X7. Present appropriate classifications and totals and show all material consolidation workings." }
      ]
    },
    {
      id: "q2", number: 2, title: "Reporting issues and professional judgement",
      standards: ["IFRS 15", "IAS 37", "IESBA Code"],
      exhibits: [
        {
          title: "Exhibit 1 — Context",
          paragraphs: [
            "Lattice Span Ltd supplies monitoring equipment and operates a regional assembly hub. You have joined as financial reporting accountant during preparation of its financial statements for the year ended 31 December 20X7. All figures in this question are in CU'000. Ignore income tax and financing effects.",
            "The finance director has asked you to review two items already entered in the draft accounts. The company does not have material disputes about collectability or contract enforceability."
          ]
        },
        {
          title: "Exhibit 2 — Contract with Seabank Logistics",
          paragraphs: [
            "On 1 May 20X7, Seabank paid 7,200 in advance for 12 independent sensor modules at a contract price of 600 per module. Each module can operate with equipment already owned by Seabank; Lattice Span neither integrates nor customises the modules. Control transfers on delivery, which Seabank accepts immediately. The order is enforceable, all contractual pricing is fixed and no significant financing component exists.",
            "On 1 September, after four modules were delivered, both parties signed an enforceable amendment adding four identical modules for an extra 1,200, paid on signing. The normal stand-alone selling price of each module remains 600. The substantial extra discount is a commercial concession to retain the customer; no future enforceable contract or additional promise exists. The discount is not justified by a volume discount or another pricing adjustment to stand-alone selling price. The remaining modules, including the additional four, have the same independent functionality and delivery conditions as the first four. No other promises were changed.",
            "Four further modules were delivered between 1 September and 31 December, leaving the other modules for delivery in 20X8. The finance director credited all 8,400 collected to revenue, claiming the signed order is non-refundable and cash is already held."
          ]
        },
        {
          title: "Exhibit 3 — Planned closure of a hub",
          paragraphs: [
            "The board formally approved a detailed plan to close one regional hub on 31 March 20X8. On 15 November 20X7 the main features of that plan were communicated to the named suppliers and teams affected, with precise dates and locations. They now have a valid expectation it will be carried out. Contracts have been reviewed and the plan cannot realistically be withdrawn. All costs below are estimated reliably, expected to arise by 31 March 20X8 and discounting is immaterial.",
            "The following estimates have been included by the director in a restructuring provision. The two closure-specific payments are unavoidable under existing agreements as a consequence of the announced closure, relate only to stopping that operation and give no benefit to continuing operations. The precise final amounts and settlement dates of the two charges are uncertain, but the listed figures are their best estimates. No employee termination benefits or leases are included."
          ],
          table: {
            headers: ["Expenditure or expected receipt", "CU'000"],
            rows: [
              ["Compensation to terminate existing supply contracts", "320"],
              ["Closure-specific third-party termination charges", "180"],
              ["Retraining employees for a continuing hub", "120"],
              ["Publicity for the continuing network", "90"],
              ["Forecast operating losses until closure", "110"],
              ["IT upgrades at the continuing hub", "60"],
              ["Expected gain on sale of redundant equipment", "(40)"],
              ["Draft restructuring provision", "840"]
            ]
          }
        },
        {
          title: "Exhibit 4 — Pressure from the finance director",
          paragraphs: [
            "The company plans to submit the draft accounts to a lender within three days. The finance director knows that the lender uses reported revenue and liabilities in its assessment. He asks you to preserve the cash-based revenue entry and record no closure provision if you disagree with the amount in the draft. He says an earlier colleague lost a bonus after challenging management's accounts and hints that your probation review depends on your cooperation. He wants your name on the final reporting pack."
          ]
        }
      ],
      parts: [
        { id: "q2a", label: "(a)", marks: 10, requirement: "Explain and show the appropriate IFRS 15 accounting for Seabank's contract (including the September amendment). Calculate revenue and the contract balance at 31 December, and quantify the correction to the draft entry." },
        { id: "q2b", label: "(b)", marks: 10, requirement: "Explain whether a restructuring provision must be recognised and determine the amount. Explain the treatment of the individual items and quantify the correction to the draft." },
        { id: "q2c", label: "(c)", marks: 5, requirement: "Explain the ethical threats and principles at risk and recommend the practical actions you should take. Apply your advice to the lender reporting deadline and pressure on your probation." }
      ]
    },
    {
      id: "q3", number: 3, title: "Leases from the lessee's perspective",
      standards: ["IFRS 16", "IAS 16", "IFRS 18"],
      exhibits: [
        {
          title: "Exhibit 1 — Packaging machine lease",
          paragraphs: [
            "Hedgerow Foods Ltd enters into a contract on 1 January 20X7 for a specified packaging machine installed at its plant. The supplier has no substantive substitution right. Hedgerow determines the machine's production timetable, products to be packed and daily operation, and receives all output. The supplier's maintenance and safety rights do not direct its use.",
            "The three-year non-cancellable use begins on 1 January 20X7. There is no purchase option, extension or ownership transfer. The underlying machine's remaining economic life is six years, with nil residual value for Hedgerow's right of use. Annual fixed lease payments initially are CU120 thousand, paid on each 31 December (20X7, 20X8 and 20X9).",
            "An additional CU12 thousand per year is payable for separately priced routine maintenance, received throughout the year. Hedgerow allocates this to the non-lease service component using observable stand-alone prices."
          ]
        },
        {
          title: "Exhibit 2 — Commencement payments and measurements (CU'000)",
          paragraphs: [
            "At commencement, Hedgerow makes an additional fixed lease payment of 8 to the lessor; the lessor pays a cash lease incentive of 2. An independent agent receives a fee of 5 only because the lease has been successfully executed. A reliable present value of 4 represents Hedgerow's unavoidable obligation to restore the premises at the end of the lease; assume IAS 37 recognition criteria are met. The obligation arises at commencement and no amount is attributable to inventories.",
            "The interest rate implicit in the lease cannot be readily determined. Hedgerow's incremental borrowing rate at commencement is 6% per annum. Use the cost model and straight-line depreciation. Ignore tax, impairment, unwinding of the restoration provision and rounding differences; retain unrounded amounts in workings. Give figures to the nearest CU0.1 thousand.",
            "For convenience, at 6% the present value factors for a single payment due at the end of years one, two and three are 0.943396, 0.889996 and 0.839619 respectively. You may use these factors or calculate the exact amounts."
          ]
        },
        {
          title: "Exhibit 3 — Index change",
          paragraphs: [
            "On 1 January 20X8, immediately after the first annual payment, the contract's consumer price index clause increases each of the two remaining annual lease payments to 132. The change is now effective; it is not linked to a floating interest rate and there is no change to the contract's scope or term. Maintenance pricing is unchanged. The borrowing rate for similar new leases at that date is 8%, but this lease has had no other reassessment trigger.",
            "Hedgerow's main business is manufacturing, not providing financing or investing in assets. All goods produced by this machine during each year are sold by its year end, and no depreciation or service costs remain in closing inventories. It prepares its financial statements applying IFRS 18. Ignore any other leases."
          ]
        }
      ],
      parts: [
        { id: "q3a", label: "(a)", marks: 9, requirement: "Explain why the arrangement contains a lease and calculate the initial lease liability and right-of-use asset. Show the commencement journal entry, including the upfront cash flows." },
        { id: "q3b", label: "(b)", marks: 6, requirement: "Calculate the 20X7 interest, depreciation and closing carrying amounts. Split the original lease liability between current and non-current at 31 December 20X7, before the index change takes effect." },
        { id: "q3c", label: "(c)", marks: 7, requirement: "Explain and show the remeasurement at 1 January 20X8, including the applicable discount rate, and calculate the 20X8 year-end right-of-use asset and lease liability." },
        { id: "q3d", label: "(d)", marks: 3, requirement: "Briefly explain how Hedgerow presents its lease asset, liability and related expenses and identify key quantitative lease disclosures. No statement of cash flows need be prepared." }
      ]
    },
    {
      id: "q4", number: 4, title: "Three independent advisory queries",
      standards: ["IAS 12", "IAS 16", "IFRS 5", "IAS 10", "IFRS 9", "IFRS 18"],
      exhibits: [
        {
          title: "Exhibit 1 — Deferred tax query",
          paragraphs: [
            "I work in the reporting team at Alder Quay Group. A colleague says no deferred tax is payable today, so there is no need to recognise it. The PPE of one group company has a carrying amount of 2,400 and tax base of 1,800 immediately before a 31 December 20X7 revaluation gain of 400, fully recognised in other comprehensive income (OCI). Its tax base is unchanged. Before any 20X7 movements the recognised opening deferred tax liability was 120, all related to this PPE.",
            "Another group company has a 160 warranty provision (tax base zero); tax relief arises only when claims are paid. There was no opening deferred tax asset on the provision. Forecasts support probable future taxable profits sufficient to utilise the deductions. The enacted rate for both entities at all relevant reversal dates is 25%. The group has no legally enforceable right to offset these entities' current tax balances. No other temporary differences exist and no deferred tax movements have yet been entered for this year. All amounts are CU'000."
          ]
        },
        {
          title: "Exhibit 2 — Appointed agent for asset sale",
          paragraphs: [
            "Alder Quay owns a stand-alone dispatch building. On 30 September 20X7 the board committed to selling it, appointed an agent who started active marketing immediately at a realistic price, and made it available for immediate sale in its present condition. Completion by 30 June 20X8 is highly probable; there is no reason to expect significant changes to the plan. At 30 September the carrying amount is 900 after normal depreciation, fair value 860 and estimated directly attributable selling costs 30. At 31 December the fair value is 890 and selling costs remain 30. No sale or other impairment has occurred.",
            "The building is not a separate major business line or geographical operation, nor part of any such planned disposal. A manager proposes continuing depreciation until legal title transfers. All amounts are CU'000."
          ]
        },
        {
          title: "Exhibit 3 — Information after year end",
          paragraphs: [
            "The directors expect to authorise the 31 December 20X7 financial statements for issue on 20 February 20X8. On 22 January 20X8, a customer's administrator confirmed liquidation. Evidence of severe financial distress and overdue payments already existed at 31 December. The gross trade receivable at the year end was 230; a 20 loss allowance had been recognised. The administrator's report confirms that the estimated recoverable cash based on conditions existing at year end is only 30; ignore discounting.",
            "On 9 February 20X8 a fire, caused by a new accident after year end, destroyed a storage shed; the underlying damage did not exist at 31 December. The estimated material uninsured loss is 420, and the event does not threaten going concern. Our colleague intends to use the same accounting treatment for both events because they happened in January or February. The amounts are CU'000."
          ]
        }
      ],
      parts: [
        { id: "q4a", label: "(a)", marks: 10, requirement: "Respond to the deferred tax query, explaining why tax bases and temporary differences matter, the amounts and their treatment in profit or loss, OCI and the statement of financial position." },
        { id: "q4b", label: "(b)", marks: 8, requirement: "Advise when the dispatch building qualifies as held for sale, how it should be measured and presented at 31 December and why the proposed continued depreciation is inappropriate." },
        { id: "q4c", label: "(c)", marks: 7, requirement: "Advise how the liquidation and fire should be treated in the 20X7 financial statements and explain the differing conclusions. Indicate the necessary adjustment or disclosure." }
      ]
    }
  ]
};
