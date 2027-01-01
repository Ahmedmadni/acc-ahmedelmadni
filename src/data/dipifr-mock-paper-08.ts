import type { DipIfrMockPaper } from "../lib/dipifr-mock-types";

export const paper08: DipIfrMockPaper = {
  id: "dipifr-mock-08", number: 8,
  title: { ar: "النموذج 8 — المقابل المؤجل وعكس الهبوط", en: "Mock 8 — Deferred consideration and impairment reversals" },
  session: "December 2026 / June 2027", durationMinutes: 195,
  questions: [
    { id: "q1", number: 1, title: "Kestrel Mapping group", standards: ["IFRS 3", "IFRS 10", "IAS 38", "IFRS 9", "IFRS 18"], exhibits: [
      { title: "1. Acquisition of Meridian Survey", paragraphs: [
        "Kestrel Mapping acquired 75% of the ordinary shares of Meridian Survey on 1 January 20X7 and obtained control on that date. Meridian was a business. The non-controlling interest (NCI) had a fair value of CU1,100,000 at acquisition; Kestrel elects to measure NCI at fair value. Meridian's retained earnings at acquisition were CU1,400,000.",
        "The reporting date is 31 December 20X7. All monetary amounts in the following statements are CU'000."
      ]},
      { title: "2. Draft individual statements of financial position at 31 December 20X7",
        table: { headers: ["Item (CU'000)", "Kestrel", "Meridian"], rows: [
          ["Property, plant and equipment","9,600","4,500"],["Investment in Meridian","2,080","–"],["Inventory","3,200","1,400"],["Trade receivables","2,200","1,000"],["Cash","700","100"],["Total assets","17,780","7,000"],["Ordinary share capital","5,000","2,000"],["Share premium","1,000","–"],["Retained earnings","6,080","1,800"],["Borrowings","3,500","1,700"],["Trade payables","2,200","1,500"],["Total equity and liabilities","17,780","7,000"]
        ]}
      },
      { title: "3. Purchase terms and draft recording", paragraphs: [
        "Kestrel paid CU2,000,000 cash at acquisition and incurred CU80,000 in legal and due-diligence fees. Both amounts were debited to the investment account in its draft records. The seller also received 500,000 new CU1 nominal ordinary shares in Kestrel, whose quoted market price was CU4 at acquisition. Kestrel has not recorded the shares.",
        "A further fixed CU1,210,000 is payable to the seller on 31 December 20X8. Payment is unconditional and does not depend on future performance. The appropriate annual discount rate is 10%; no deferred payment or interest has been recorded."
      ]},
      { title: "4. Acquisition-date patent", paragraphs: [
        "Meridian had a legally enforceable surveying patent developed internally and not previously recognised in its own books. The patent met the IFRS 3 recognition requirements at acquisition; its fair value was CU600,000 and its remaining useful life was five years. It was available for use from acquisition, has no residual value and is amortised straight-line. All other identifiable net assets' carrying amounts equalled their acquisition-date fair values."
      ]},
      { title: "5. Other information", paragraphs: [
        "There were no dividends, intragroup balances or transactions, further equity movements or goodwill impairment. Both companies have an unconditional right to defer settlement of their existing borrowings beyond 31 December 20X8. All trade balances are current; cash is unrestricted and inventories are held in the normal operating cycle. Ignore all taxation, including deferred tax. No other adjustments are required."
      ]}
    ], parts: [{ id: "q1a", label: "(a)", marks: 25, requirement: "Prepare the consolidated statement of financial position of the Kestrel Mapping group as at 31 December 20X7. Show all workings, including correction of the consideration entries, goodwill, group retained earnings and NCI. (25 marks)" }]},
    { id: "q2", number: 2, title: "Cedar Arcade", standards: ["IFRS 2", "IAS 40", "IAS 16", "Ethics"], exhibits: [
      { title: "1. Employee award with a cash alternative", paragraphs: [
        "On 1 January 20X6, Cedar Arcade granted 100 employees 100 rights each, provided they worked continuously for two years. On vesting each employee may choose either cash or an equity instrument alternative. The grant-date fair value of one cash alternative is CU12 and that of the equity alternative is CU14, measured taking into account the award terms. The alternatives have equal vesting conditions.",
        "At 31 December 20X6, Cedar expected 90 employees to vest; the fair value of the cash alternative was CU15. On 31 December 20X7, 92 employees vested; the cash alternative was worth CU18 and they all elected immediate cash settlement. No accounting entries have yet been recorded. Tax is irrelevant."
      ]},
      { title: "2. Building with two independently saleable wings", paragraphs: [
        "On 1 January 20X6 Cedar acquired a building containing two wings that can be sold separately. The leased wing cost CU720,000 and the owner-occupied wing cost CU480,000. Cedar uses the fair value model for investment property and the cost model for owner-occupied property. The owner-occupied wing has a 24-year useful life and no residual value.",
        "At 31 December 20X6 the leased wing's fair value was CU780,000. On 1 January 20X7 Cedar moved its staff out of the other wing and an external tenant took possession under an operating lease; that wing's fair value was CU510,000. The leased wing's value did not change on that date. At 31 December 20X7 the total property had a fair value of CU1,320,000. There had been no previous impairment or revaluation losses. Ignore rental income and tax."
      ]},
      { title: "3. Professional pressure", paragraphs: [
        "The finance director has told Cedar's newly qualified financial accountant to credit the entire CU50,000 increase on transfer of the owner-occupied wing to profit or loss, solely to reach the director's personal bonus threshold. He has implied that refusal may damage the accountant's performance rating."
      ]}
    ], parts: [
      {id:"q2a",label:"(a)",marks:10,requirement:"Explain and calculate the accounting for the employee award in each year including its final cash settlement, with journal entries. (10 marks)"},
      {id:"q2b",label:"(b)",marks:10,requirement:"Explain and calculate the accounting for the building at acquisition, at each year-end and upon transfer. Identify amounts recognised in profit or loss and other comprehensive income. (10 marks)"},
      {id:"q2c",label:"(c)",marks:5,requirement:"Explain the ethical issues arising from the finance director's instruction and the actions the financial accountant should take. (5 marks)"}
    ]},
    { id:"q3", number:3,title:"Mosaic Fabrication",standards:["IAS 36","IAS 16","IAS 38"], exhibits:[
      {title:"1. Individually tested machine",paragraphs:[
        "Mosaic Fabrication uses the cost model. On 1 January 20X4 it bought a cutting machine for CU800,000, with an eight-year useful life, nil residual value and straight-line depreciation. At 31 December 20X5 an impairment indicator arose and recoverable amount was CU420,000. Mosaic recognised the necessary impairment.",
        "At 31 December 20X6 independently corroborated changes in customer demand and cash-flow forecasts support a new recoverable amount of CU575,000. Remaining useful life and residual value estimates are unchanged. No other movements occurred."
      ]},
      {title:"2. Cash-generating unit (CGU)",paragraphs:[
        "A different CGU was tested at 31 December 20X5. Immediately before that test the CGU contained CU100,000 goodwill, CU600,000 plant and a CU300,000 finite-life licence. Its recoverable amount was CU810,000. The loss was properly allocated; neither plant nor licence had an individual floor restricting allocation.",
        "Immediately following that test, the plant and licence had remaining useful lives of six years and three years respectively, nil residual values and straight-line depreciation/amortisation. On 31 December 20X6 new independent market data and approved revised forecasts indicate a CGU recoverable amount of CU800,000. No individual recoverable amount can be estimated; none of the assets was sold or added during the year. Ignore tax. All are under the cost model."
      ]},
      {title:"3. Management proposal",paragraphs:[
        "Management proposes recognising the whole increase to recoverable amount for both tests and restoring part of the CGU's goodwill if necessary."
      ]}
    ],parts:[
      {id:"q3a",label:"(a)",marks:12,requirement:"Explain the machine's impairment and reversal, calculate the entries and closing carrying amounts for 20X5 and 20X6 and its annual depreciation thereafter. (12 marks)"},
      {id:"q3b",label:"(b)",marks:13,requirement:"Explain the original CGU loss allocation, calculate the permitted reversal and closing carrying amounts at 31 December 20X6, and assess management's proposal. Show why any unallocated reversal cannot be recognised. (13 marks)"}
    ]},
    {id:"q4",number:4,title:"Advisory correspondence",standards:["IFRS 13","IAS 10","IAS 27","IAS 28"],exhibits:[
      {title:"1. Principal market",paragraphs:[
        "Lark Chemicals must measure 1,000 identical units of a commodity at fair value. It can access two active markets on the measurement date. Market A has the greatest volume and level of activity overall (60,000 units traded); Market B traded 30,000 units. Quoted exit prices per unit in A and B are CU14 and CU16. Transport to A costs CU2/unit and to B costs CU2.50/unit because of the commodity's present location. Transaction costs are CU1/unit in A and CU0.50/unit in B. These quotes reflect orderly transactions between market participants.",
        "Lark also holds land presently used as industrial storage. Residential development is legally permitted, physically possible and financially feasible for market participants; evidence indicates it would maximise the land's value. Management intends to keep using it as storage."
      ]},
      {title:"2. Events after the reporting period",paragraphs:[
        "Heron Editions reports on 31 December 20X7 and authorises its statements on 20 March 20X8. On 10 January 20X8 directors declared a CU90,000 dividend; no obligation had existed on the reporting date. A wholly unexpected fire on 4 February destroyed a warehouse (carrying amount CU340,000); there was no indication of damage at year-end and the event is material. Estimate of the loss is CU340,000, with no insurance recovery.",
        "Separately, on 12 March the board irrevocably decided to liquidate following the loss of essential funding; it has no realistic alternative. This decision was made before authorisation."
      ]},
      {title:"3. Parent's separate financial statements",paragraphs:[
        "Finch Learning prepares consolidated and separate financial statements. It acquired a subsidiary on 1 January 20X7 for CU450,000. Its share of the subsidiary's post-acquisition profit in 20X7 is CU60,000 and its share of dividends, declared and paid, is CU30,000. There are no other equity movements and no impairment indicators. It uses cost for its subsidiary investments in separate financial statements and is considering the alternatives permitted by IAS 27. Ignore tax."
      ]}
    ],parts:[
      {id:"q4a",label:"(a)",marks:8,requirement:"Advise Lark which market determines fair value, calculate the amount and explain the hypothetical outcome if neither market were principal. Explain the highest and best use issue for its land. (8 marks)"},
      {id:"q4b",label:"(b)",marks:9,requirement:"Advise Heron how the dividend, fire and liquidation decision affect the financial statements being prepared, with reasons and appropriate disclosure. (9 marks)"},
      {id:"q4c",label:"(c)",marks:8,requirement:"Explain IAS 27's separate financial statement measurement choices and calculate the subsidiary investment and related profit or loss disclosures under cost and the equity method, distinguishing these from consolidation. (8 marks)"}
    ]}
  ]
};
