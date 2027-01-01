import type { DipIfrMockPaper } from "../lib/dipifr-mock-types";

export const paper28: DipIfrMockPaper = {
  id:"dipifr-mock-28", number:28, title:{ar:"اضمحلال الشهرة والزراعة ورسملة تكاليف الاقتراض",en:"Goodwill impairment, agriculture and borrowing-cost capitalisation"},
  session:"December 2026 / June 2027", durationMinutes:195,
  questions:[
    {
      id:"q1",number:1,title:"Quartz Spindle — consolidated statement of financial position",
      standards:["IFRS 3","IFRS 10","IFRS 16","IAS 36","IFRS 11"],
      exhibits:[
        {title:"1 — Group structure and year-end statements (CU000)",paragraphs:[
          "Quartz Spindle acquired 80% of the domestic bell-manufacturing subsidiary Lumen Casting on 1 January 20X9 for cash of 2,600. At acquisition Lumen's share capital was 1,000 and retained earnings 900. The fair value of the non-controlling interest was 620; Quartz elected to measure NCI at fair value. Quartz also entered a domestic joint arrangement with an unrelated manufacturer on that date. No ownership interests changed thereafter. Draft statements at 31 December 20X9 follow; ignore tax. Borrowings and other provisions are non-current, lease liability is 50 current and 110 non-current; all receivables/payables are current."
        ],table:{headers:["CU000","Quartz","Lumen"],rows:[
          ["Property, plant and equipment","4,950","1,850"],["Right-of-use assets","—","240"],["Investment in Lumen","2,600","—"],["Investment in Meridian joint operation","550","—"],["Inventories","800","380"],["Trade receivables","750","390"],["Cash","450","240"],["Total assets","10,100","3,100"],
          ["Ordinary share capital","3,000","1,000"],["Retained earnings","4,000","1,300"],["Borrowings","1,600","300"],["Lease liability","—","160"],["Trade payables","1,050","340"],["Other provisions","450","—"],["Total equity and liabilities","10,100","3,100"]
        ]}},
        {title:"2 — Valuation of acquired contractual rights",paragraphs:[
          "Lumen's acquisition-date enforceable customer order backlog was unrecognised, fair value 180, with a three-year life and nil residual value. Its acquisition-date book workshop right-of-use asset and liability equal the correct IFRS 3 measurements before adjusting for favourable terms. Below-market rentals require an additional right-of-use asset of 90 at acquisition. Three years remained; both adjustments are amortised straight-line from acquisition. No consolidation adjustments are posted."
        ]},
        {title:"3 — Year-end impairment test",paragraphs:[
          "Declining bell demand triggers an impairment test. The cash-generating unit includes only Lumen's plant, workshop right-of-use asset, order backlog and goodwill; its recoverable amount is 2,170 on the same basis. Other items require no adjustment; no past impairment. The individual impairment allocation floors for the right-of-use asset and order backlog equal their respective adjusted pre-impairment carrying amounts. Plant can absorb the remaining loss without breaching its individual floor. The loss relates solely to Lumen."
        ]},
        {title:"4 — Intragroup settlement",paragraphs:[
          "Lumen rendered calibration services for Quartz for 120 during 20X9, properly charged as expense by Quartz and recognised as income by Lumen. The service was fully consumed. On 29 December Quartz paid 80 against the invoice and correctly reduced its bank balance and payable, but Lumen did not receive the remittance until 2 January. Lumen's draft receivables still include the entire 120; Quartz's payables include the residual 40. No other intragroup items."
        ]},
        {title:"5 — Joint operation in production",paragraphs:[
          "Quartz and its unrelated partner each contributed 550 to Meridian on 1 January. Relevant decisions require unanimous consent; there is no separate vehicle and each has direct rights to 50% of the assets and obligations for 50% of the liabilities. Quartz's share of Meridian's closing balances is plant 500, inventory 110, receivables 90, cash 80 and external payables 160. There were no distributions or other equity transactions. Quartz recorded only its initial contribution. On 31 December Quartz also sold a plant component to Meridian for 300 cash, carrying amount 200; Quartz has recorded the full gain in its own retained earnings. Its share of the equipment is included in Meridian's plant total. No depreciation since that sale or impairment applies and there are no further adjustments."
        ]}
      ],
      parts:[{id:"q1a",label:"Required",marks:25,requirement:"Prepare the consolidated statement of financial position of Quartz Spindle at 31 December 20X9 (CU000), with workings for goodwill and its impairment, NCI, retained earnings, joint operation and all consolidation adjustments."}]
    },
    {
      id:"q2",number:2,title:"Bramble Honey — agricultural measurement, treasury investments and professional conduct",
      standards:["IAS 41","IAS 2","IFRS 9","Ethics"],
      exhibits:[
        {title:"1 — Bee colonies and produce",paragraphs:[
          "Bramble operates managed bee colonies for commercial honey production. On 1 January 20X9 it had 80 colonies measured at fair value less costs to sell (FVLCTS) of CU300 each. Five were destroyed by flooding immediately after that date, before prices or growth changed. In the second half of the year it purchased ten colonies at CU350 each, equal to their FVLCTS, with no transaction costs. Independent market data isolate an increase from CU300 to CU330 for each of the 75 surviving opening colonies at unchanged physical condition; their actual mature FVLCTS and that of each newly purchased colony are CU390 at year-end. There was no later market price movement affecting the ten purchased colonies; their increase represents growth.",
          "During the year 2,400kg of honey was harvested, with FVLCTS CU5.50/kg at harvest; there was no opening honey inventory. Subsequent packaging costs of CU1,800 relate to all output, with no losses. Bramble sold 1,600kg for CU9/kg. At year-end the remaining honey's net realisable value is CU5.90/kg. No other production costs, tax or selling expenses need be considered."
        ]},
        {title:"2 — Treasury assets",paragraphs:[
          "On 1 January Bramble bought a five-year debt note with face value CU500,000 for its fair value of CU510,000, paying a broker fee of CU8,000. Principal is repaid at par at maturity; annual coupon changes in proportion to a retail commodity index unrelated to basic lending risks or costs. Bramble intends to hold this note to maturity. It receives CU42,000 in cash on 31 December, immediately after which the quoted fair value (excluding the coupon received) is CU486,000.",
          "It also bought shares for short-term resale at quoted fair value of CU120,000, paying transaction fees of CU3,000. The shares are still held at year-end, when fair value is CU135,000. Ordinary dividends of CU4,000 were received during the year and represent investment income, not recovery of investment cost. Management wants to use amortised cost for the note and the equity FVOCI election for the shares."
        ]},
        {title:"3 — Misdelivered confidential tender file",paragraphs:[
          "A tender administrator mistakenly emails Bramble's professional accountant a confidential cost schedule belonging to a rival bidder for a honey supply contract. The file is labelled restricted and intended for the customer alone. A director demands that the accountant circulate it to sales staff to undercut the rival, suppress the error notification and assure the customer that their tenders remained confidential. Procurement rules prohibit using competitors' submissions."
        ]}
      ],
      parts:[
        {id:"q2a",label:"(a)",marks:10,requirement:"Explain the measurement of the colonies, calculate the closing value and physical/price changes, and determine the accounting of harvested honey through sale and year-end inventory."},
        {id:"q2b",label:"(b)",marks:10,requirement:"Explain and apply the IFRS 9 classification and measurement requirements to both treasury assets. Calculate initial and closing amounts and the period profit or loss effects; address transaction fees and management's proposals."},
        {id:"q2c",label:"(c)",marks:5,requirement:"Identify the ethical principles and threats raised by the misdelivered tender information and recommend appropriate professional action."}
      ]
    },
    {
      id:"q3",number:3,title:"Frost Lantern — capitalisation across projects and borrowing pools",
      standards:["IAS 23","IAS 16","IAS 2"],
      exhibits:[
        {title:"1 — Dependent land and building",paragraphs:[
          "Frost Lantern bought land for CU800,000 on 1 January 20X9 solely to construct its temperature-controlled laboratory. Neither the land nor the building will be capable of its intended operation independently. From January to the end of February it passively held the site without any preparation. Active engineering design and regulatory preparation began on 1 March, continued without interruption and led to physical building works. Construction expenditure was CU600,000 on 1 July and CU400,000 on 1 October. The site grading was completed in June, but both qualifying assets were substantially ready for intended use together on 31 December.",
          "Throughout 20X9 Frost had general borrowing of CU2m at 6% and CU1m at 9%, outstanding without change; interest accrued uniformly using whole months. A separate specific CU400,000 loan at 12% funded an unrelated qualifying asset still under construction all year. No grants, customer payments, interest income or other eligible expenditure arose on the laboratory. Expenditure is paid on those dates."
        ]},
        {title:"2 — A specific loan joins the general pool",paragraphs:[
          "In a separate example, at 1 January 20X9 Frost spends CU1m on a qualifying filter plant funded entirely by an outstanding specific loan of CU1m at 5%. Active construction starts immediately and the plant becomes substantially ready on 30 June. The loan remains outstanding until after year-end. Another qualifying project starts 1 January; CU1.2m is spent that day and a further CU800,000 on 1 July. Work is uninterrupted, and it remains under construction at 31 December. The entity has general loans totalling CU3m at 8% throughout the year; the specific loan is excluded while the filter plant is incomplete, but becomes available as a general borrowing from July. No investment income or other projects. Interest accrues uniformly at effective rates; weight only the stated cash expenditures for both calculations (ignore interest on earlier capitalised borrowing costs)."
        ]},
        {title:"3 — Long manufacturing cycles and pending inauguration",paragraphs:[
          "Frost's food division makes thousands of identical vats of aged cheese each year in a continuous, repetitive production cycle; each matures for 16 months before sale. The company consistently elects no capitalisation for this class. The engineering division separately makes a single bespoke fermentation vessel for its own operations. Manufacture and installation require 18 months, with directly attributable borrowing costs and the normal commencement conditions met. All substantial work and necessary safety tests finish on 10 November 20X9. Minor routine cosmetic finishing and an optional inauguration event occur later in December; actual production begins the following January. Management argues that borrowing costs should be expensed on both projects, or else capitalised on the vessel until actual production starts."
        ]}
      ],
      parts:[
        {id:"q3a",label:"(a)",marks:10,requirement:"Explain the commencement and cessation dates for capitalising borrowing costs on the laboratory site. Determine the applicable capitalisation rate, weighted expenditures, capitalised interest and the general borrowing interest charged to profit or loss."},
        {id:"q3b",label:"(b)",marks:8,requirement:"Calculate the borrowing costs capitalised to each project, showing how the general capitalisation rate changes when the filter plant is completed. Reconcile the total interest charge for the year."},
        {id:"q3c",label:"(c)",marks:7,requirement:"Advise on IAS 23 treatment of the repetitive inventory and the bespoke vessel, including the meaning of the exemption and the appropriate date to stop capitalisation and commence depreciation."}
      ]
    },
    {
      id:"q4",number:4,title:"Three independent engagements — reporting obligations and faithful presentation",
      standards:["IAS 37","IFRS 18","IAS 8","Conceptual Framework"],
      exhibits:[
        {title:"1 — Joint obligation and insurer",paragraphs:[
          "Ridge Compass is jointly and severally liable with a financially sound former partner for statutory decontamination. A present obligation exists, a reliable total best estimate is CU900,000, and no discounting is needed. On the reporting-date evidence the partner is expected to pay CU600,000 directly to the cleanup contractor; it is probable that Ridge itself will bear CU300,000. The risk that the partner defaults on the additional amount is possible but not probable or remote. A valid insurance contract makes recovery of CU120,000 from the insurer virtually certain if Ridge settles its own obligation. Ridge proposes reporting only CU180,000 as a net liability and omitting disclosure of the additional exposure."
        ]},
        {title:"2 — Explaining operating expenses",paragraphs:[
          "Indigo Bearings prepares IFRS 18 financial statements for its year beginning 1 January 2027. It presents operating cost of sales and distribution expenses by function, with a separate line for central employee benefits not included in those functions, and a material goodwill impairment which cannot be meaningfully allocated to a function. The team proposes allocating every cost arbitrarily by function, believing mixed presentation prohibited, and omitting disclosures by nature. No eligible borrowing or capitalised costs complicate this example.",
          "The functional lines include depreciation of CU48,000 and CU12,000, amortisation of CU9,000 and CU3,000 and employee benefits of CU160,000 and CU40,000 respectively. Central employee benefits are CU52,000, goodwill impairment CU26,000 and a CU7,000 inventory write-down is included in cost of sales. All amounts are material."
        ]},
        {title:"3 — Developing and changing accounting policies",paragraphs:[
          "Harbour Mosaic enters a new, highly unusual statutory arrangement. Its technical department has confirmed that no IFRS Accounting Standard specifically applies to this transaction. Management proposes copying the method used by a competing company without first examining IFRS requirements for similar matters or the Conceptual Framework. Some industry guidance exists but may conflict with recognition principles in the Framework.",
          "Separately, Harbour made a voluntary change to a well-established accounting policy for identical material transactions, simply to make this year's earnings smoother. It can retrieve all prior comparative information. A third case involves new reliable technical evidence changing the estimated pattern of consumption of an existing depreciable asset; the original estimate was reasonable using information available at the time. The director suggests treating all three matters identically as prior-year errors."
        ]}
      ],
      parts:[
        {id:"q4a",label:"(a)",marks:8,requirement:"Advise on recognition and disclosure of the joint and several obligation and the reimbursement. Calculate the appropriate reported liability, asset and related profit or loss treatment."},
        {id:"q4b",label:"(b)",marks:9,requirement:"Explain appropriate classification and presentation of operating expenses and the relevant IFRS 18 note disclosures. Use the supplied nature amounts to illustrate your advice without preparing a full income statement."},
        {id:"q4c",label:"(c)",marks:8,requirement:"Advise on the IAS 8 hierarchy for a transaction not specifically addressed by a Standard, the permissibility and accounting of the attempted voluntary policy change, and the treatment of the revised consumption estimate."}
      ]
    }
  ]
};
