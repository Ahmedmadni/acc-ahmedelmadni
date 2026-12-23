import type { DipIfrMockPaper } from "../lib/dipifr-mock-types";

export const paper06: DipIfrMockPaper = {
  id: "dipifr-mock-06", number: 6, durationMinutes: 195, session: "December 2026 / June 2027",
  title: { ar: "النموذج السادس | اختبار صفقة رابحة والتقديرات والاستكشاف", en: "Mock 06 | Bargain acquisition, estimates and exploration" },
  questions: [
    {
      id: "q1", number: 1, title: "Consolidated financial position — a distressed acquisition",
      standards: ["IFRS 3", "IFRS 10", "IAS 2", "IAS 37"],
      exhibits: [
        {title:"1 — A negotiated rescue", paragraphs:[
          "Cairn Arc plc acquired 80% of the voting shares of Lumen Weave Ltd, a manufacturer of acoustic textiles, on 1 July 20X8. A retiring shareholder required an immediate cash sale. Cairn obtained control on that date for $3,000,000 in cash. Cairn measures non-controlling interests at their proportionate interest in the identifiable net assets at acquisition. Lumen's retained earnings at acquisition were $1,800,000; its share capital has not changed."
        ]},
        { title:"2 — Draft statements of financial position at 31 December 20X8 ($000)", table:{headers:["Line","Cairn","Lumen"],rows:[
          ["Property, plant and equipment","9,700","3,000"],["Investment in Lumen","3,300","—"],["Inventories","1,700","1,400"],["Trade receivables","1,200","900"],["Cash","800","700"],["Total assets","16,700","6,000"],
          ["Share capital","6,000","2,000"],["Retained earnings","5,500","2,200"],["Long-term borrowings","3,000","1,000"],["Trade payables","2,200","800"],["Total equity and liabilities","16,700","6,000"]
        ]}},
        { title:"3 — Stock verification",paragraphs:["At acquisition a batch of specialised fabric carried at cost in Lumen had a fair value $600,000 higher than its book amount. Exactly half of this original batch, including its corresponding fair-value uplift, had been sold to external customers by year end. Lumen measured cost of sales using its own original book values. No other identifiable assets require fair-value adjustment."]},
        { title:"4 — Legal review",paragraphs:["A lawsuit arising from damage before acquisition gave rise to a present legal obligation of Lumen at 1 July. A payment was not probable, but the obligation's fair value was reliably measured at $200,000. Lumen correctly disclosed it without recognition in its own statements under IAS 37. At 31 December the IAS 37 measurement, if recognition were required, would not exceed $200,000; the acquisition-date fair value remains $200,000 and no settlement or release has occurred. The obligation is expected to be resolved within nine months."]},
        { title:"5 — Ledger and purchase-price review",paragraphs:["The $3,300,000 recorded in Cairn's draft investment includes cash consideration and $300,000 of legal, valuation and acquisition advisory fees. No fees relate to issuing debt or equity. Independent valuations, legal analysis and the completeness of consideration, assets and liabilities have been checked a second time and management confirms their accuracy. No dividends, intercompany balances, transactions or other consolidation adjustments exist. Ignore all income tax effects."]}
      ],
      parts:[{id:"q1a",label:"Required",marks:25,requirement:"Prepare the consolidated statement of financial position of the Cairn Arc group as at 31 December 20X8. Show clear workings for acquisition accounting, adjusted net assets, group retained earnings and non-controlling interests."}]
    },
    {
      id:"q2",number:2,title:"Warehouse reporting issues and professional conduct",standards:["IAS 8","IAS 2","Ethics"],
      exhibits:[
        {title:"1 — Meridian Pantry: reporting choices",paragraphs:["Meridian Pantry distributes shelf-stable food. Its 20X8 reporting year ends on 31 December. Three issues arise while preparing its IFRS statements. First, an incorrect formula omitted a material $180,000 of December 20X7 freight received and unpaid from trade payables and distribution expense. All relevant information was available at the time; no payment has yet occurred. Second, on 1 January 20X8 fresh maintenance data led engineers to revise the remaining life of a distribution conveyor from five years to three years; its carrying amount at that date was $600,000, residual value nil. Third, management wants to change the inventory cost formula from FIFO to weighted average for interchangeable goods because its system can now reliably demonstrate that the new formula gives more relevant and reliable information. Comparative data can be recalculated without undue difficulty. Tax effects may be ignored."]},
        {title:"2 — Pilot line year-end stock",paragraphs:["A separate pilot line made 10,000 units of sealed grain packs. Normal capacity is 20,000 units. Direct materials total $80,000, direct labour $40,000, variable production overhead $10,000 and fixed production overhead $60,000. Abnormal wasted material of $5,000 and selling costs of $8,000 are separately identified and excluded from those figures. All units remain unsold. 2,000 units have surface damage; their estimated selling price is $15 each, repackaging to make the sale costs $2 per unit and selling costs are $1 per unit. The remaining 8,000 units have NRV above cost."]},
        {title:"3 — Conduct under pressure",paragraphs:["The finance director promises the reporting accountant a substantial bonus if the year-end inventory is carried at full production expenditure per unit and the freight error is quietly ignored. He says the lender will not see the original schedules and asks the accountant to destroy the supporting email. The reporting accountant is a professional accountant."]}
      ],
      parts:[
        {id:"q2a",label:"(a)",marks:10,requirement:"Classify each of the three IAS 8 issues, explain how it is treated and calculate relevant year-end or comparative effects."},
        {id:"q2b",label:"(b)",marks:10,requirement:"Using IAS 2, calculate the closing value of the pilot line stock, explain why particular expenditures are excluded and determine the immediate expenses attributable to the facts."},
        {id:"q2c",label:"(c)",marks:5,requirement:"Identify and explain ethical threats and principles in this scenario and recommend a practical course of action."}
      ]
    },
    {
      id:"q3",number:3,title:"Exploration programme accounting",standards:["IFRS 6","IAS 36","IAS 16","IAS 38"],
      exhibits:[
        {title:"1 — Mineral survey company",paragraphs:["Obsidian Trace Ltd explores lithium deposits. On 1 April 20X8 it obtained legally enforceable exploration rights to the North and East areas. Before this date a $90,000 regional feasibility survey had been commissioned and completed; the project had no legal right to explore then. Its consistent IFRS 6 policy capitalises qualifying area-specific expenditure and classifies exploration rights and technical data as intangible, while classifying reusable drilling rigs as tangible. Its policy uses the cost model and rigs are not capitalised a second time when deployed. During the remainder of the year North rights cost $200,000, area-specific drilling and assay services cost $320,000, and East rights cost $100,000 with area-specific sampling services of $80,000. A separate reusable rig costing $150,000 was delivered just before year end and had not yet been brought to the location and condition needed for use. Central-office marketing expenditure of $35,000 is unrelated to exploration."]},
        {title:"2 — Different project outcomes",paragraphs:["By 31 December, the East exploration licence had expired and renewal is not expected. There is no further exploration budget and its recoverable amount is nil. The North project has proven technical feasibility and commercial viability at 31 December. Immediately before reclassification, the recoverable amount of its rights and technical-data asset is $490,000. The rig will be used across areas, including a third area where exploration rights already exist and evaluation will begin in 20X9, and is not part of the quoted recoverable amounts; its recoverable amount exceeds cost. North's $70,000 of extraction development expenditure occurred only after technical feasibility and commercial viability had already been demonstrated and must be considered separately. It was incurred just after the year end, on 3 January 20X9."]},
        {title:"3 — Reporting meeting",paragraphs:["The operations director proposes leaving both projects under the exploration heading until first mineral sales occur, combining all amounts to avoid recognising any write-down and never showing exploration costs separately. Management cannot currently establish that the January development expenditure qualifies for a specific asset class."]}
      ],
      parts:[
        {id:"q3a",label:"(a)",marks:9,requirement:"Evaluate the scope of IFRS 6, the company's recognition policy and expenditure classification; calculate qualifying exploration assets before impairment."},
        {id:"q3b",label:"(b)",marks:9,requirement:"Explain the impairment indicators and measurements, calculate losses and the closing amounts to be reclassified or retained, and assess the director's proposal to combine projects."},
        {id:"q3c",label:"(c)",marks:7,requirement:"Advise on the timing of reclassification, subsequent development expenditure, presentation, disclosures and future accounting policies."}
      ]
    },
    {
      id:"q4",number:4,title:"Three financial reporting consultations",standards:["IFRS 19","IFRS for SMEs","IFRS S1","IFRS S2"],
      exhibits:[
        {title:"1 — Subsidiary disclosure decisions",paragraphs:["Pine Relay is wholly owned by a listed holding group whose IFRS consolidated accounts are freely available. It has no listed securities and sells telecommunications components, not fiduciary services. A sister company, Harbor Custodian, holds assets for thousands of investment customers as its primary activity. A third sister, Ember Relay, is preparing to issue bonds on a public exchange. All are considering IFRS 19 for their individual statements in a year beginning 1 January 2027. The group controller wants to replace recognition and measurement rules as well as disclosures."]},
        {title:"2 — Independent furniture manufacturer",paragraphs:["Morrow Bench is an independent manufacturer employing 950 workers. Its shares and debt are not publicly traded and it does not hold third-party funds as a primary business. It prepares general purpose statements for its bank and owners who do not manage the business. The owner thinks employee count alone prevents IFRS for SMEs use and asks whether the simplified standard would be identical to IFRS 19. Assume the local jurisdiction permits eligible companies to choose the 2025 IFRS for SMEs Accounting Standard from 1 January 2027."]},
        {title:"3 — Climate risk disclosure",paragraphs:["Vela Chillers manufactures refrigeration units. Its board approved a five-year transition programme to replace high-emission refrigerants; a major factory in a river basin is exposed to repeated floods. Higher transition capital costs and factory downtime are expected to affect future cash flows. An energy-efficiency product line creates a revenue opportunity. The board wants a general promotional statement about the company's green ambitions instead of material investor-focused disclosures and asks which matters IFRS S1 and IFRS S2 address."]}
      ],
      parts:[
        {id:"q4a",label:"(a)",marks:8,requirement:"Assess IFRS 19 eligibility for each company and explain the nature and limits of the standard."},
        {id:"q4b",label:"(b)",marks:8,requirement:"Advise Morrow on scope, rationale and characteristic simplifications of IFRS for SMEs, distinguishing it from IFRS 19."},
        {id:"q4c",label:"(c)",marks:9,requirement:"Explain the objectives of IFRS S1 and S2 and outline material climate-related disclosure content relevant to Vela."}
      ]
    }
  ]
};
