import type { DipIfrMockPaper } from "../lib/dipifr-mock-types";

/** Original practice material, not an ACCA paper or reproduction. */
export const paper03: DipIfrMockPaper = {
  "id": "dipifr-mock-03",
  "number": 3,
  "title": {
    "ar": "النموذج الثالث | الاستحواذ المرحلي والالتزامات والعرض",
    "en": "Mock 03 | Step acquisition, obligations and presentation"
  },
  "session": "December 2026 / June 2027",
  "durationMinutes": 195,
  "questions": [
    {
      "id": "q1",
      "number": 1,
      "title": "Consolidated statement of financial position — acquisition in stages",
      "standards": [
        "IFRS 3",
        "IFRS 10",
        "IAS 12",
        "IAS 16",
        "IFRS 18"
      ],
      "exhibits": [
        {
          "title": "Exhibit 1 — The group",
          "paragraphs": [
            "Asterquay plc designs marine navigation instruments. It acquired 20% of Brindle Dock Ltd several years ago, but had no board representation, participation in policy decisions or other evidence of significant influence. It accounted for this investment under IFRS 9 at fair value through profit or loss. On 1 July 20X7 Asterquay bought a further 55% for cash of CU5,000 thousand and obtained control. The immediately preceding carrying amount of its original holding was CU1,000 thousand; its acquisition-date fair value was CU1,500 thousand. Asterquay has not updated the original holding to this fair value in its draft individual accounts. The acquisition qualifies as a business combination. Brindle's retained earnings at acquisition were CU3,000 thousand and its share capital has not changed."
          ]
        },
        {
          "title": "Exhibit 2 — Draft financial positions at 31 December 20X7 (CU'000)",
          "table": {
            "headers": [
              "Line item",
              "Asterquay",
              "Brindle Dock"
            ],
            "rows": [
              [
                "Property, plant and equipment",
                "18,000",
                "7,600"
              ],
              [
                "Investment in Brindle",
                "6,800",
                "—"
              ],
              [
                "Inventory",
                "4,000",
                "2,000"
              ],
              [
                "Trade receivables",
                "3,100",
                "1,700"
              ],
              [
                "Cash and cash equivalents",
                "1,100",
                "700"
              ],
              [
                "Total assets",
                "33,000",
                "12,000"
              ],
              [
                "Ordinary share capital",
                "10,000",
                "4,000"
              ],
              [
                "Retained earnings",
                "15,000",
                "4,500"
              ],
              [
                "Long-term borrowings",
                "4,000",
                "2,300"
              ],
              [
                "Trade payables",
                "3,200",
                "1,200"
              ],
              [
                "Contingent consideration liability",
                "800",
                "—"
              ],
              [
                "Total equity and liabilities",
                "33,000",
                "12,000"
              ]
            ]
          }
        },
        {
          "title": "Exhibit 3 — Additional payments and NCI",
          "paragraphs": [
            "The acquisition contract also requires Asterquay to pay a cash amount to the former shareholders in March 20X9 if specified sales targets are met. Its fair value at 1 July 20X7 was CU800 thousand; Asterquay correctly recorded it as an acquisition payment in the investment cost and as a financial liability in its individual accounts. The liability is still recorded at CU800 thousand; its fair value at 31 December is CU950 thousand because of sales generated after acquisition. No discount unwinding is to be shown separately. The acquisition-date fair value of the 25% non-controlling interest was CU2,200 thousand; the group uses fair-value measurement of NCI."
          ]
        },
        {
          "title": "Exhibit 4 — Fair value and tax",
          "paragraphs": [
            "At acquisition a specialised machine in Brindle had a fair value CU1,000 thousand above its carrying amount. Its tax base remained unchanged. Its remaining useful life was five years with nil residual value, straight-line depreciation, and it has been in use throughout the six months after acquisition. The enacted income tax rate is 25%; the machine's acquisition-date taxable temporary difference reverses with depreciation. Neither the uplift nor associated deferred tax is recorded in Brindle's own accounts. Assume no other tax effects for consolidation adjustments."
          ]
        },
        {
          "title": "Exhibit 5 — Reporting instructions",
          "paragraphs": [
            "There are no intercompany balances, dividends or goodwill impairment. The remaining investment carrying amount of CU6,800 thousand is made up of the unadjusted original holding of CU1,000 thousand, CU5,000 thousand cash and CU800 thousand contingent consideration. All borrowings and the contingent consideration liability are non-current; all receivables, payables and inventories are current. Round to two decimal places as needed."
          ]
        }
      ],
      "parts": [
        {
          "id": "q1a",
          "enrichment": {"ar": "الاستحواذ على مراحل", "en": "Step acquisition"},
          "label": "Required",
          "marks": 25,
          "requirement": "Prepare the consolidated statement of financial position of the Asterquay group at 31 December 20X7, showing all material workings including goodwill, group retained earnings and non-controlling interests."
        }
      ]
    },
    {
      "id": "q2",
      "number": 2,
      "title": "Employee benefits, contract revenue and ethics",
      "standards": [
        "IAS 19",
        "IFRS 15",
        "IESBA Code"
      ],
      "exhibits": [
        {
          "title": "Exhibit 1 — Retirement plan",
          "paragraphs": [
            "Kestrel Loom Ltd is an industrial textiles company preparing financial statements at 31 December 20X7. Its defined benefit pension plan had a present value of obligations of CU6,000 thousand and fair value of plan assets of CU4,800 thousand at 1 January. The opening annual discount rate was 5%. Current service cost for the year is CU500 thousand. At the last instant of the reporting period Kestrel contributed CU300 thousand to the plan and the plan paid CU250 thousand in pensions. The actuary's closing present value of obligations is CU6,800 thousand and fair value of assets is CU5,100 thousand. There were no plan amendments, settlements or past service costs. The finance team charged only the employer contribution to expense. Ignore tax."
          ]
        },
        {
          "title": "Exhibit 2 — Sales with returns",
          "paragraphs": [
            "On 1 December Kestrel delivered 100 bespoke-independent fabric testing machines to one retailer at CU120 thousand each, paid immediately. Every machine is identical and control transferred on delivery. The contract permits the retailer to return undamaged machines within 60 days for full refund. On 31 December all machines remain with the customer; reliable evidence supports expected returns of five machines, and it is highly probable that recognised revenue will not significantly reverse. Each machine had a cost of CU70 thousand; no recovery cost or loss of value arises on return. The team recognised gross revenue of CU12,000 thousand and cost of sales CU7,000 thousand."
          ]
        },
        {
          "title": "Exhibit 3 — Deferred payment",
          "paragraphs": [
            "Under a separate contract Kestrel delivered a machine on 1 January 20X7. Its usual cash selling price was CU1,000 thousand; customer pays CU1,210 thousand on 31 December 20X8. The difference is solely financing; the contract's annual rate at inception is 10%, reflecting the customer's credit risk. Payment is unconditional from delivery; collectability is probable. Ignore impairment and assume one full year's interest by 31 December 20X7. The team booked all CU1,210 thousand as revenue on delivery."
          ]
        },
        {
          "title": "Exhibit 4 — Reporting pressure",
          "paragraphs": [
            "The CFO is finalising accounts for a tender in which a key criterion is operating profitability. She asks you to leave the retirement contribution entry, gross revenue and financing revenue as posted because 'the balances should look competitive'. She offers a completion bonus only if you do not raise the issues with the audit committee. You are a newly qualified accountant. The audit committee has an independent chair."
          ]
        }
      ],
      "parts": [
        {
          "id": "q2a",
          "label": "(a)",
          "marks": 10,
          "requirement": "Explain the appropriate IAS 19 treatment, calculating amounts in profit or loss, OCI and the closing net liability. Identify necessary changes to the draft figures."
        },
        {
          "id": "q2b",
          "label": "(b)",
          "marks": 10,
          "requirement": "Advise on the two contracts under IFRS 15 including amounts and relevant closing balances, and explain how to correct the draft."
        },
        {
          "id": "q2c",
          "label": "(c)",
          "marks": 5,
          "requirement": "Identify the ethical issues and explain appropriate practical actions in response to the CFO."
        }
      ]
    },
    {
      "id": "q3",
      "number": 3,
      "title": "Provisions and uncertain obligations — advice to the board",
      "standards": [
        "IAS 37"
      ],
      "exhibits": [
        {
          "title": "Exhibit 1 — Warranty obligations",
          "paragraphs": [
            "Saffron Foundry Ltd issued a standard two-year assurance warranty on 1,000 pumps sold this year. At 31 December 20X7 no warranty work has been performed and all are still covered. Reliable experience suggests 70% of pumps will need no repair, 25% a minor repair costing CU4 thousand per pump and 5% a major repair costing CU20 thousand per pump. These categories are mutually exclusive. An outflow across the population is probable. Assume discounting is immaterial for the warranty. The board plans no provision until an individual pump fails."
          ]
        },
        {
          "title": "Exhibit 2 — Litigation and insurance",
          "paragraphs": [
            "A customer was injured by a faulty installation before year end. A claim is underway. Independent counsel considers Saffron has a present legal obligation and a 75% probability of an outflow. Counsel's best estimate accounting for possible outcomes is CU900 thousand; the settlement is expected within one year and discounting is immaterial. Saffron has insurance against this claim; the insurer has accepted liability unconditionally for CU300 thousand and payment on settlement is virtually certain. The board would record only the net CU600 thousand liability."
          ]
        },
        {
          "title": "Exhibit 3 — Supply contract",
          "paragraphs": [
            "Saffron has a non-cancellable fixed-price contract to supply castings next year for CU1,000 thousand. At 31 December the remaining unavoidable incremental production costs are CU950 thousand and an appropriately allocated portion of other directly related costs is CU200 thousand. It may exit by paying CU120 thousand with no further costs or benefits. No dedicated assets need an impairment charge. The board believes there can be no provision before physical manufacture starts."
          ]
        },
        {
          "title": "Exhibit 4 — Other items",
          "paragraphs": [
            "(i) Saffron is suing a former supplier; a CU400 thousand receipt is probable but not virtually certain. (ii) A separate claim against Saffron may be successful; external counsel assesses that any outflow is possible, not probable or remote, and estimates CU180 thousand without a present obligation being more likely than not. (iii) On 31 December 20X7 a present, probable and reliably estimated restoration obligation arises after damage caused by current-year operations (no related asset). Expected cash settlement is CU1,210 thousand in two years, with no risk double counted in the 10% appropriate pre-tax discount rate; assumptions remain unchanged in 20X8."
          ]
        }
      ],
      "parts": [
        {
          "id": "q3a",
          "label": "(a)",
          "marks": 7,
          "requirement": "Discuss recognition and measurement of the warranty obligation, calculate the provision and identify the key disclosures."
        },
        {
          "id": "q3b",
          "label": "(b)",
          "marks": 6,
          "requirement": "Advise on litigation and the related insurance recovery, including recognition, presentation and values."
        },
        {
          "id": "q3c",
          "label": "(c)",
          "marks": 5,
          "requirement": "Determine whether and how the supply contract is accounted for, explaining the measurement and the treatment of related assets if any."
        },
        {
          "id": "q3d",
          "label": "(d)",
          "marks": 7,
          "requirement": "Advise on the two other claims and restoration obligation; calculate initial and following-year amounts and explain what to disclose."
        }
      ]
    },
    {
      "id": "q4",
      "number": 4,
      "title": "Three independent reporting issues",
      "standards": [
        "IFRS 11",
        "IAS 28",
        "IAS 33",
        "IFRS 18"
      ],
      "exhibits": [
        {
          "title": "Exhibit 1 — Joint arrangements",
          "paragraphs": [
            "Sable Ridge Ltd and a partner jointly control a quarry conveyor arrangement; all decisions about relevant activities require both parties' consent. It is not structured through a separate vehicle. They have direct rights to jointly held assets and direct obligations for jointly incurred liabilities. Sable owns a separate motor (carrying amount CU80 thousand) and pays its own staff (expense CU25 thousand); its contract gives it 40% of joint machinery (CU500 thousand), joint liabilities (CU200 thousand), and revenue from the output the operation sold (CU300 thousand), and obliges it to pay 40% of joint operating expenses (CU180 thousand). Separately, Sable buys a 30% interest for CU240 thousand in a company jointly controlled with one other party; contractual rights extend only to net assets, not to individual assets/liabilities, and there is no contrary arrangement. That company earns CU100 thousand after acquisition and declares CU20 thousand in dividends. Ignore tax, goodwill adjustments and impairment."
          ]
        },
        {
          "title": "Exhibit 2 — Earnings per share",
          "paragraphs": [
            "Fern Anchor plc has profit attributable to equity holders of the parent CU1,800 thousand, including earnings attributable to non-redeemable cumulative preference equity shares and ordinary shares. The current year's preference dividend entitlement is CU100 thousand. There were 800 thousand ordinary shares throughout the first half-year; 200 thousand new ordinary shares for full market value were issued on 1 July 20X7. A convertible bond outstanding for the entire year carries CU60 thousand interest included in profit, at 25% income tax; conversion would create 100 thousand ordinary shares with no other effect. No other potential ordinary shares exist. The entity has no discontinued operations."
          ]
        },
        {
          "title": "Exhibit 3 — Presentation (CU'000) at 31 December 20X7",
          "table": {
            "headers": [
              "Income or expense (all continuing unless stated)",
              "CU'000"
            ],
            "rows": [
              [
                "Sales revenue",
                "5,000"
              ],
              [
                "Cost of sales",
                "3,000"
              ],
              [
                "Administrative expense",
                "600"
              ],
              [
                "Gain on disposal of production machine",
                "80"
              ],
              [
                "Interest income on surplus bank deposits",
                "40"
              ],
              [
                "Share of profit of equity-accounted associate",
                "90"
              ],
              [
                "Interest expense on conventional bank borrowing",
                "120"
              ],
              [
                "Income tax expense on continuing operations",
                "300"
              ],
              [
                "Profit from discontinued operation (after tax)",
                "75"
              ]
            ]
          }
        },
        {
          "title": "Exhibit 4 — Presentation assumptions",
          "paragraphs": [
            "Jetline Ceramics Ltd manufactures ceramics. Its main business does not include investing in assets or providing financing to customers. The bank deposits are cash and cash equivalents; the loan arose solely from raising finance. The associate is equity-accounted, and the gain relates to machinery used in the operating business. It applies IFRS 18 for this annual period and no other items exist."
          ]
        }
      ],
      "parts": [
        {
          "id": "q4a",
          "label": "(a)",
          "marks": 8,
          "requirement": "Compare the classification of the two joint arrangements and calculate Sable Ridge's accounting amounts from each."
        },
        {
          "id": "q4b",
          "label": "(b)",
          "marks": 9,
          "requirement": "Calculate basic and diluted EPS for Fern Anchor, explaining the weighting, numerator adjustments and dilution test."
        },
        {
          "id": "q4c",
          "label": "(c)",
          "marks": 8,
          "requirement": "Prepare the relevant IFRS 18 profit or loss statement categories and mandatory subtotals for Jetline, calculating profit or loss and explaining the classification of the unusual items."
        }
      ]
    }
  ]
};
