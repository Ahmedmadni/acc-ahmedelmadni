import type { DipIfrMockPaper } from "../lib/dipifr-mock-types";

export const paper24: DipIfrMockPaper = {
  id: "dipifr-mock-24",
  number: 24,
  title: { ar: "تصحيح حقوق الملكية وعقود الأداء والأصول المحتفظ بها للبيع", en: "Equity restatement, performance contracts and assets held for sale" },
  session: "December 2026 / June 2027",
  durationMinutes: 195,
  questions: [
    {
      id: "q1", number: 1, title: "Silver Thread — consolidated statement of changes in equity",
      standards: ["IFRS 10", "IFRS 18", "IAS 8", "IAS 12", "IAS 16", "IAS 32", "IFRS 9"],
      exhibits: [
        { title: "1 — Published opening balances (CU000)", paragraphs: [
          "Silver Thread owns 75% of domestic subsidiary Alder Loom, acquired over three years ago; no ownership changes in 20X9. Both report annually to 31 December. Originally published consolidated opening equity at 1 January 20X9 is below. All figures are CU000 and net of tax unless specified."
        ], table: { headers: ["Component of opening equity", "CU000"], rows: [["Ordinary share capital", "4,800"], ["Share premium", "1,050"], ["Retained earnings attributable to owners", "3,100"], ["Revaluation surplus attributable to owners", "540"], ["FVOCI equity instrument reserve attributable to owners", "160"], ["Non-controlling interests (NCI)", "900"]] } },
        { title: "2 — Discovered prior-year omission", paragraphs: [
          "In 20X9 the group discovered that Alder omitted a material present obligation of 160 in 20X8 despite meeting recognition criteria with evidence available before authorisation. The liability and associated deferred tax asset of 40 remain unchanged and unrecorded at the end of 20X9. Retrospective correction is practicable; no related income or expense arose in 20X9."
        ]},
        { title: "3 — Current results and earlier equipment transfer", paragraphs: [
          "Separate 20X9 profits after tax are 1,680 (Silver, including dividend income 108 from Alder) and 760 (Alder). On 1 January 20X8 Alder transferred a loom to Silver for 500, carrying amount 300, remaining useful life five years, nil residual value, straight-line. The group correctly eliminated its gain and excess depreciation in the 20X8 consolidated accounts. Silver used it throughout 20X9. Ignore tax on this transfer; attribute realisation of upstream profit to Alder."
        ]},
        { title: "4 — Other comprehensive income and reserve movements", paragraphs: [
          "During 20X9 Silver recognised a revaluation decrease of 80 after tax on a property against its sufficient existing revaluation surplus; Alder recognised an unrelated upward property revaluation of 160 after tax in OCI. Neither amount entered separate profit. Silver recognised additional FVOCI gain of 36 after tax on an unrelated equity investment irrevocably designated at FVOCI on initial recognition, then sold the investment at its updated fair value. The opening FVOCI reserve relates entirely to this investment; group policy transfers the cumulative gain directly to retained earnings on sale. Transfers of realised revaluation surplus on use are 30 (Silver) and 24 (Alder), net of tax."
        ]},
        { title: "5 — Distributions and equity capitalisation", paragraphs: [
          "Silver made a bonus issue, capitalising 240 of share premium as ordinary share capital. It declared and paid an ordinary cash dividend of 300 to its own shareholders. Alder declared and paid 144 in ordinary cash dividends pro rata to its shareholders during 20X9. No other owner transactions, impairments or adjustments arose."
        ]}
      ],
      parts: [{ id: "q1a", label: "Required", marks: 25,
        requirement: "Prepare the consolidated statement of changes in equity for Silver Thread for the year ended 31 December 20X9, showing reported and restated opening balances, comprehensive income, owner transactions and transfers. Provide supporting workings and reconciliation of owners, NCI and total equity (CU000)." }]
    },
    {
      id: "q2", number: 2, title: "Copper Fern — investment accounting and professional judgement",
      standards: ["IFRS 9", "IAS 12", "IAS 40", "Ethics"],
      exhibits: [
        { title: "1 — Treasury business model", paragraphs: [
          "Manufacturer Copper Fern previously managed a substantial debt portfolio by collecting contractual cash flows and selling securities. All cash flows are solely payments of principal and interest (SPPI). On 20 November 20X8 a significant, demonstrable board-led restructuring redeployed trading staff and reorganised the entire portfolio to collect contractual cash flows only, holding to maturity. Reporting is annual to 31 December.",
          "At 1 January 20X9 the fair value of one representative security is 1,080 (CU000); gross carrying amount on an amortised-cost basis would be 1,000 and the existing 12-month expected credit loss allowance is 20. The cumulative net credit balance in OCI relating to the asset is 100. The original effective interest rate is 6%; cash coupon received at the end of 20X9 is 48. At 31 December 20X9 the same security has 12-month expected losses of 30, has no significant increase in credit risk and fair value 1,045. No modifications or disposal."
        ]},
        { title: "2 — Deferred tax on investment property", paragraphs: [
          "Copper Fern applies the IAS 40 fair value model to two investment properties. At 31 December 20X9 a plot of non-depreciable land held for capital appreciation has carrying amount 1,400 and tax base 800. A depreciable rented warehouse has carrying amount 1,100 and tax base 600; its actual board-approved business model is to consume substantially all benefits through rental use rather than sale. The tax bases supplied apply to both methods of recovery. The enacted tax rate is 15% on recovery by sale and 25% on recovery through use. The corresponding opening deferred tax liabilities were 70 and 100 respectively. The only changes during the year arise from fair value gains recognised in profit or loss. All amounts are CU000; ignore current tax."
        ]},
        { title: "3 — Requested bank certificate", paragraphs: [
          "When renewing secured debt, the chief executive asks the professional accountant to sign the lender's supplementary certificate stating there is no unrecognised deferred tax, despite withholding the adjustments. He supplies a valuation schedule omitting the warehouse and asks her to send it privately without the financial statements. He claims no tax arises as the warehouse will not be sold, and confidentiality bars consulting the audit committee. The original valuation remains available."
        ]}
      ],
      parts: [
        { id: "q2a", label: "(a)", marks: 10, requirement: "Explain whether and when reclassification of the treasury asset is appropriate. Calculate the treatment of cumulative OCI on reclassification and the carrying amount, interest and impairment expense at 31 December 20X9; include relevant entries." },
        { id: "q2b", label: "(b)", marks: 10, requirement: "Advise on the applicable deferred tax measurement for each investment property, including the presumption about recovery and whether it can be rebutted here. Calculate closing liabilities and the adjustment for 20X9." },
        { id: "q2c", label: "(c)", marks: 5, requirement: "Identify the ethical issues and affected principles, and recommend appropriate steps before responding to the proposed lender certificate." }
      ]
    },
    {
      id: "q3", number: 3, title: "Siltstone Engineering — faithful measurement of contract performance",
      standards: ["IFRS 15", "IAS 37", "IAS 36"],
      exhibits: [
        { title: "1 — Long-term build with inefficient work", paragraphs: [
          "Siltstone builds a water-treatment system on customer land for 2,400 (CU000), one performance obligation. The customer controls construction as it occurs; normal construction costs faithfully depict performance. At 31 December 20X9 revised total normal fulfilment costs are 1,800 including 300 for an integrated filtration unit (not a separate obligation). Siltstone procured it from an independent supplier as principal without significant design or manufacture involvement. Control passed on delivery in 20X9, significantly before installation. At inception Siltstone expected these cost and transfer conditions and recovery of the material cost.",
          "Cumulative normal work costs excluding the unit are 600. Avoidable labour waste of 60 in 20X9 is not reflected in the price, depicts no transfer and is excluded from estimated normal total costs. Prior cumulative revenue was 420 and normal expense 250, before equipment delivery or waste. Cumulative unconditional billings are 1,050 and cash collected 900; additional entitlement is conditional on future milestones."
        ]},
        { title: "2 — Monitoring service", paragraphs: [
          "A separate contract starting in 20X9 comprises 60 identical equally valuable monitoring checks for 480. The customer consumes their benefits as performed; 18 have been independently certified, with no other transferred progress. Due to seasonal equipment rental prices, costs incurred of 105 represent 45% of forecast total costs. They relate entirely to completed services and generate no asset. Unconditional billings are 120; the remaining earned consideration awaits a future billing milestone. Management proposes recognising 45% of consideration on cost percentage alone."
        ]},
        { title: "3 — Contract now loss-making", paragraphs: [
          "A third over-time contract has become loss-making due to subcontractor price increases. Past performance and abnormal expenditure are correctly accounted for. Remaining economic benefits under the contract are 620. Estimated directly related costs of future performance are 710, including remaining depreciation of dedicated machinery. Unrelated head-office administration of 30 is unavoidable regardless. Termination requires compensation of 120 and forfeiture of remaining benefits. Dedicated plant carrying amount is 95; recoverable amount 70. Impairment reduces estimated future directly related depreciation by exactly 25, with other estimates unchanged. Ignore discounting and tax (CU000)."
        ]}
      ],
      parts: [
        { id: "q3a", label: "(a)", marks: 12, requirement: "Apply IFRS 15 to the build: explain over-time recognition, the treatment of material delivered before installation and abnormal wasted labour, and calculate cumulative and current-period revenue, expense and profit, plus contract asset and receivable at year-end." },
        { id: "q3b", label: "(b)", marks: 6, requirement: "Evaluate the input-cost and certified-output methods for the monitoring service. Select and explain a faithful progress measure and compute revenue, expense and any contract asset." },
        { id: "q3c", label: "(c)", marks: 7, requirement: "Explain how to deal with the loss-making contract and dedicated asset at the reporting date. Determine the relevant impairment, provision and resulting expense, distinguishing performance accounting from the onerous-contract liability." }
      ]
    },
    {
      id: "q4", number: 4, title: "Independent queries from a financial reporting workshop",
      standards: ["IAS 27", "IAS 36", "IAS 16", "IFRS 10", "IFRS 5", "IAS 2"],
      exhibits: [
        { title: "1 — Distribution from a subsidiary", paragraphs: [
          "Ember Glass applies cost consistently to subsidiary investments in its separate financial statements. Its only subsidiary paid an ordinary dividend of 80 (CU000) in 20X9, partly from pre-acquisition reserves. Ember's right to receive the dividend was established before year-end. The distribution exceeds the subsidiary's total comprehensive income for the period. Ember's investment cost is 540 and a proper impairment review gives recoverable amount of 410. A colleague argues that dividend income from pre-acquisition reserves must always be deducted from investment cost and that the company's separate and consolidated statements require identical adjustments. Ignore tax."
        ]},
        { title: "2 — Reversal on revalued land", paragraphs: [
          "Reef Tiles carries owner-occupied land under the IAS 16 revaluation model. An impairment in the previous period reduced this asset from 750 to 630; of that loss, 40 was charged to existing revaluation surplus in OCI and 80 to profit or loss. Land is not depreciated. At the current reporting date the external impairment indicators have reversed; improved permitted access to the site increases value in use to 830, its recoverable amount. No new class-wide fair value valuation is supplied and the question concerns only reversal of the earlier impairment loss. The manager proposes recording the entire increase of 200 in profit or loss because the land's estimated value has improved. Ignore tax."
        ]},
        { title: "3 — Continued held-for-sale classification", paragraphs: [
          "A disposal group which is not a separate major line of business or geographical area has been held for sale for six months. Initial IFRS 5 impairment 80 was allocated 30 to goodwill and 50 to its only eligible non-current asset, plant. It remains available for immediate sale with active marketing, and sale within the original one-year period is highly probable. At today's reporting date the group comprises plant of 330, goodwill zero, inventory of 70 and liabilities of 80 (CU000). Improved selling prices raise the inventory net realisable value to 80, its original cost; the prior 10 write-down is reversible. The disposal group's fair value less costs to sell, net of its liabilities, is now 380. No other measurement issues or individual asset-specific ceilings restrict a permissible reversal on plant. The director proposes allocating the recovery first to the earlier goodwill loss."
        ]}
      ],
      parts: [
        { id: "q4a", label: "(a)", marks: 8, requirement: "Advise on the separate-statement method, dividend and impairment, contrast their consolidated treatment and identify the relevant impairment indicator. Numerical illustrations of the separate entries may support the advice." },
        { id: "q4b", label: "(b)", marks: 8, requirement: "Explain why the suggested full gain is inappropriate, the reversal limit and its split between profit or loss and OCI for revalued land. Discuss its distinction from a fresh revaluation." },
        { id: "q4c", label: "(c)", marks: 9, requirement: "Advise on continuing classification and calculate the permissible subsequent gain and closing presentation, including sequencing of inventory remeasurement and the goodwill restriction. Explain the treatment of depreciation." }
      ]
    }
  ]
};
