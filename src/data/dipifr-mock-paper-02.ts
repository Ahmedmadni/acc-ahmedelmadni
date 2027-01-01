import type { DipIfrMockPaper } from "../lib/dipifr-mock-types";

/** Original practice material; not an ACCA paper or a reproduction of one. */
export const paper02: DipIfrMockPaper = {
  "id": "dipifr-mock-02",
  "number": 2,
  "title": {
    "ar": "النموذج الثاني | نتائج المجموعة والعملة الأجنبية",
    "en": "Mock 02 | Group performance and foreign currency"
  },
  "session": "December 2026 / June 2027",
  "durationMinutes": 195,
  "questions": [
    {
      "id": "q1",
      "number": 1,
      "title": "Consolidated statement of profit or loss",
      "standards": [
        "IFRS 10",
        "IFRS 3",
        "IAS 28",
        "IAS 16",
        "IAS 2",
        "IFRS 18"
      ],
      "exhibits": [
        {
          "title": "Exhibit 1 — The group",
          "paragraphs": [
            "Cinderbay plc designs modular refrigeration units. On 1 April 20X8 it purchased 75% of Bracken Circuit Ltd and obtained control. Cinderbay has held a 30% interest in Siltstone Analytics Ltd since 20X5 and exercises significant influence. All entities have a 31 December year end. The group applies IFRS 18 and neither investing in assets nor providing finance to customers is a specified main business activity. Figures are in CU'000."
          ]
        },
        {
          "title": "Exhibit 2 — Draft statements of profit or loss for the year ended 31 December 20X8 (CU'000)",
          "table": {
            "headers": [
              "Line item",
              "Cinderbay",
              "Bracken"
            ],
            "rows": [
              [
                "Revenue",
                "24,000",
                "12,800"
              ],
              [
                "Cost of sales",
                "(15,000)",
                "(8,000)"
              ],
              [
                "Gross profit",
                "9,000",
                "4,800"
              ],
              [
                "Operating expenses",
                "(2,700)",
                "(1,600)"
              ],
              [
                "Gain on disposal of plant",
                "—",
                "240"
              ],
              [
                "Operating profit",
                "6,300",
                "3,440"
              ],
              [
                "Dividend income (investing)",
                "120",
                "—"
              ],
              [
                "Finance costs",
                "(400)",
                "(240)"
              ],
              [
                "Profit before tax",
                "6,020",
                "3,200"
              ],
              [
                "Income tax expense",
                "(1,500)",
                "(740)"
              ],
              [
                "Profit for the year",
                "4,520",
                "2,460"
              ]
            ]
          },
          "paragraphs": [
            "All of Bracken's income and expenses arose evenly throughout the year except the plant disposal gain, which arose on 31 December. No subsidiary dividends were declared. No goodwill impairment occurred. There are no other gains or losses or OCI items. Ignore tax effects of consolidation adjustments."
          ]
        },
        {
          "title": "Exhibit 3 — Acquisition fair value",
          "paragraphs": [
            "A machine used in manufacturing at Bracken had an acquisition-date fair value 800 above its carrying amount. It had a remaining useful life of five years, zero residual value, and was in use throughout the post-control period. Bracken's individual accounts do not reflect the uplift. The additional depreciation on output is part of cost of sales; all output manufactured using this machine by reporting date has been sold."
          ]
        },
        {
          "title": "Exhibit 4 — Trading and plant transfer",
          "paragraphs": [
            "Between October and December Cinderbay sold components to Bracken for 900 at a 20% mark-up on cost. Half remained in Bracken's closing inventory; the rest was sold externally. The entire internal transaction is recorded in their individual accounts.",
            "On 31 December Bracken transferred production plant to Cinderbay for 960; Bracken's carrying amount immediately before transfer was 720. Its gain is the 240 presented separately in exhibit 2. The plant remains in use within the group; no depreciation elapsed between the transfer and reporting time."
          ]
        },
        {
          "title": "Exhibit 5 — Associate",
          "paragraphs": [
            "Siltstone's audited profit for 20X8 is 1,000 after tax. Siltstone paid a total dividend of 400, of which Cinderbay's 120 is the only dividend income included in exhibit 2. There are no fair-value adjustments, impairment, transactions with Siltstone or OCI. Use equity accounting for the associate. Present figures to two decimals if needed."
          ]
        }
      ],
      "parts": [
        {
          "id": "q1a",
          "label": "Required",
          "marks": 25,
          "requirement": "Prepare the consolidated statement of profit or loss of Cinderbay for the year ended 31 December 20X8, including IFRS 18 categories and subtotals and attribution to owners of the parent and non-controlling interests. Show material consolidation workings."
        }
      ]
    },
    {
      "id": "q2",
      "number": 2,
      "title": "Share-based awards, development costs and ethical judgement",
      "standards": [
        "IFRS 2",
        "IAS 38",
        "IESBA Code"
      ],
      "exhibits": [
        {
          "title": "Exhibit 1 — Awards to engineering teams",
          "paragraphs": [
            "Aster Loom Ltd prepares accounts for the year ended 31 December 20X8 in CU'000. Ignore income tax. On 1 January 20X7 it granted 100 engineers 500 equity-settled options each, subject only to three years' continuous service. Grant-date fair value per option was CU6. Five employees left during 20X7 and seven additional departures were expected before vesting at that date. Four more left during 20X8; three additional departures are now expected. The current fair value per option is CU9. All previous recognition for 20X7 is correct.",
            "Separately on 1 January 20X7, 40 technicians each received 200 cash-settled share appreciation rights conditional on two years' service. At 31 December 20X7, 36 were expected to complete service; fair value per right was CU4.50. At 31 December 20X8, 35 actually vested; fair value was CU6.20 per right. Fifteen of those employees exercised immediately for CU6.20 per right; the remaining rights stay outstanding. No amounts were paid before vesting. Both award schemes relate to ordinary services, not any asset qualifying for capitalisation."
          ]
        },
        {
          "title": "Exhibit 2 — Internal software for warehouse routing",
          "paragraphs": [
            "Aster Loom began investigating techniques for routing autonomous forklifts. In 20X8 it spent 180 on exploratory research and 120 on prototype development before success and funding were established. On 1 April 20X8 a working prototype demonstrated technical feasibility; management approved funding and completion, intended and was able to use the software, demonstrated probable economic benefits and established reliable project costing. From 1 April to 30 September qualifying directly attributable expenditure was 360. The resulting software was available for use on 1 October 20X8; expected useful life is three years, residual value nil, straight-line pattern. Launch publicity 75 and staff training 45 were incurred in October. No impairment indicators exist. The draft has capitalised the whole 780 and recorded no amortisation."
          ]
        },
        {
          "title": "Exhibit 3 — Pressure on the reporting team",
          "paragraphs": [
            "Aster Loom's board will award the finance director a substantial bonus if reported operating profit exceeds a threshold by December. She asks you to capitalise all warehouse costs and retain the old cash-award valuation. You are asked to certify the figures in a pack sent to an external investor in two days. The director implies that an invitation to the company's leadership scheme depends on cooperation and instructs you not to alert the audit committee."
          ]
        }
      ],
      "parts": [
        {
          "id": "q2a",
          "label": "(a)",
          "marks": 10,
          "requirement": "Explain the accounting for the equity-settled and cash-settled awards and calculate the 20X8 expense, equity and closing liability balances, including payment of the exercised rights."
        },
        {
          "id": "q2b",
          "label": "(b)",
          "marks": 10,
          "requirement": "Explain the treatment of each project expenditure and show the 20X8 intangible asset balance, profit or loss charge and correction to the draft."
        },
        {
          "id": "q2c",
          "label": "(c)",
          "marks": 5,
          "requirement": "Identify the principles and threats in the director's request and recommend proportionate practical actions, including the investor reporting deadline."
        }
      ]
    },
    {
      "id": "q3",
      "number": 3,
      "title": "Foreign currency transactions and foreign operations",
      "standards": [
        "IAS 21",
        "IAS 16",
        "IFRS 10"
      ],
      "exhibits": [
        {
          "title": "Exhibit 1 — Imported machine (CU'000 unless noted)",
          "paragraphs": [
            "Mallow Systems' functional and presentation currency is CU. On 1 September 20X8 it acquired and immediately used a machine invoiced at FC100 thousand. The machine has a five-year useful life, nil residual value and is depreciated straight-line. It paid FC40 thousand of the supplier balance on 30 November; the remainder was payable in March 20X9. Rates are expressed as CU per FC: 1 September 1.20, 30 November 1.25, 31 December 1.35. No hedges or income tax effects apply."
          ]
        },
        {
          "title": "Exhibit 2 — Translation of Nacre Services",
          "paragraphs": [
            "Mallow owns 80% of Nacre Services, which was acquired before 20X8. Nacre operates autonomously, with NC-denominated prices, labour and materials. Its functional currency is NC; neither economy is hyperinflationary and currencies are exchangeable. The group uses CU as presentation currency. At 1 January 20X8 Nacre's net identifiable assets were NC2,000 thousand, previously translated at 1.20. Its profit for 20X8 was NC500 thousand, arising evenly, and it paid NC100 thousand dividends on 1 September. Its closing net identifiable assets are NC2,400 thousand. No other equity movements occurred. Opening goodwill is NC300 thousand (full-goodwill method); no impairment occurred. The relevant rates (CU per NC) are opening 1.20, annual average 1.30, dividend date 1.35 and closing 1.40; assume the average is representative. Translation differences should be apportioned between the parent and non-controlling interests."
          ]
        },
        {
          "title": "Exhibit 3 — Long-term funding",
          "paragraphs": [
            "In a separate scenario unrelated to exhibit 2 calculations, Mallow lends FC100 thousand to its wholly owned foreign operation on 1 January at 1.20 CU per FC. The loan is denominated in FC and remains unpaid at 31 December, when the closing rate is 1.40. Settlement is neither planned nor likely in the foreseeable future. Ignore interest. Management wants to eliminate every exchange difference when preparing the consolidated accounts."
          ]
        }
      ],
      "parts": [
        {
          "id": "q3a",
          "label": "(a)",
          "marks": 9,
          "requirement": "Explain and calculate the accounting for the machine and supplier payable for 20X8, including initial recognition, depreciation, settlement, year-end monetary retranslation and exchange differences."
        },
        {
          "id": "q3b",
          "enrichment": {"ar": "ترجمة قوائم عملية أجنبية", "en": "Foreign operation translation"},
          "label": "(b)",
          "marks": 10,
          "requirement": "Explain translation of Nacre's financial statements and goodwill and calculate the translation difference in other comprehensive income, including its attribution to the parent and NCI."
        },
        {
          "id": "q3c",
          "enrichment": {"ar": "صافي الاستثمار في عملية أجنبية", "en": "Net investment in a foreign operation"},
          "label": "(c)",
          "marks": 6,
          "requirement": "Explain the key indicators of functional currency and distinguish it from a presentation currency. Evaluate the separate and consolidated treatment of the exchange difference on the long-term funding in exhibit 3."
        }
      ]
    },
    {
      "id": "q4",
      "number": 4,
      "title": "Three independent financial reporting consultations",
      "standards": [
        "IFRS 8",
        "IFRS 13",
        "IAS 40",
        "IAS 16"
      ],
      "exhibits": [
        {
          "title": "Exhibit 1 — Segment reports",
          "paragraphs": [
            "Harbour Thread plc has listed shares. Its chief executive allocates resources and evaluates performance separately for five components; each has discrete financial information and conducts business activities generating revenue and expenses. No segments qualify for aggregation. The following data are reviewed routinely by the chief executive (CU'000). Segment profit or loss is the measure reported internally. There are no other revenue-generating components."
          ],
          "table": {
            "headers": [
              "Component",
              "External revenue",
              "Internal revenue",
              "Profit / (loss)",
              "Assets"
            ],
            "rows": [
              [
                "A",
                "420",
                "80",
                "65",
                "450"
              ],
              [
                "B",
                "200",
                "60",
                "30",
                "250"
              ],
              [
                "C",
                "70",
                "30",
                "8",
                "80"
              ],
              [
                "D",
                "80",
                "10",
                "(22)",
                "150"
              ],
              [
                "E",
                "40",
                "10",
                "7",
                "70"
              ]
            ]
          }
        },
        {
          "title": "Exhibit 2 — Commodity fair value",
          "paragraphs": [
            "Pewter Quay Ltd must measure one unit of an identical commodity at fair value. It can access market X (the market with the greatest volume and activity) and market Y (smaller). At reporting date X quotes CU48, transaction fees are CU2, transportation from the asset's current location is CU3; Y quotes CU52, fees CU1 and transportation CU4. Location is a characteristic of the commodity. Both markets are orderly. Transport inputs are observable. In separate valuations: (i) an identical asset already located in the principal market has an unadjusted active-market quote; (ii) a valuation uses observable prices for comparable assets, with significant observable adjustments; (iii) a valuation uses a significant unobservable forecast."
          ]
        },
        {
          "title": "Exhibit 3 — Property classification and change in use (CU'000)",
          "paragraphs": [
            "Quartz Ferry Ltd purchased a warehouse for 2,000 on 1 January 20X8, paying 80 directly attributable transfer fees. It rented the entire warehouse to an unrelated logistics company under an operating lease. Quartz applies the IAS 40 fair value model consistently. The fair value at 31 December 20X8 is 2,300. On 1 July 20X9 the tenant vacates and Quartz occupies the warehouse for its own manufacturing; fair value then is 2,450. Remaining useful life at that date is 20 years, residual nil, straight-line depreciation. No revaluation or impairment after occupation; ignore tax.",
            "A separate building has two floors independently saleable: one is let to outsiders and the other is used for Quartz's administrative office. The two parts are separately measured and there are no material ancillary services."
          ]
        }
      ],
      "parts": [
        {
          "id": "q4a",
          "label": "(a)",
          "marks": 8,
          "requirement": "Explain the operating segment and reportability tests under IFRS 8; determine the reportable segments and verify the external-revenue coverage test."
        },
        {
          "id": "q4b",
          "label": "(b)",
          "marks": 8,
          "requirement": "Explain and calculate the fair value of the commodity, distinguish transaction and transportation costs and identify the fair-value hierarchy levels for the three separate valuations."
        },
        {
          "id": "q4c",
          "label": "(c)",
          "marks": 9,
          "requirement": "Explain the classification and measurement of the warehouse, calculate the impact on profit or loss and carrying amounts in 20X8 and 20X9, and explain the treatment of the two-floor building."
        }
      ]
    }
  ]
};

