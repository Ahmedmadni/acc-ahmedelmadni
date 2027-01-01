import type { DipIfrMockPaper } from "../lib/dipifr-mock-types";

export const paper18: DipIfrMockPaper = {
  id: "dipifr-mock-18",
  number: 18,
  durationMinutes: 195,
  session: "December 2026 / June 2027",
  title: {
    ar: "النموذج الثامن عشر | الشركات الزميلة والمدفوعات بالأسهم",
    en: "Mock 18 | Associates and share-based payments",
  },
  questions: [
    {
      id: "q1",
      number: 1,
      title: "Consolidated financial position — domestic packaging group",
      standards: ["IFRS 3", "IFRS 10", "IAS 28", "IAS 16"],
      exhibits: [
        {
          title: "1 — The entities",
          paragraphs: [
            "On 1 January 20X9, Flint Board acquired 80% of the ordinary shares of Reed Pack, obtaining control. Flint correctly recorded cash consideration of 3,600. On 1 July 20X9 Flint acquired 30% of the ordinary shares of Woven Carton for 1,200 cash and obtained significant influence. All entities are domestic, use the same functional currency and report to 31 December. Figures are CU000; ignore tax. Share capital is unchanged; no impairment is required.",
          ],
        },
        {
          title: "2 — Draft separate statements of financial position at 31 December 20X9",
          table: {
            headers: ["Line item", "Flint", "Reed"],
            rows: [
              ["Property, plant and equipment", "10,500", "4,000"],
              ["Investment in Reed", "3,600", "—"],
              ["Investment in Woven", "1,200", "—"],
              ["Inventories", "1,800", "1,000"],
              ["Trade and other receivables", "1,400", "900"],
              ["Cash", "500", "300"],
              ["Total assets", "19,000", "6,200"],
              ["Ordinary share capital", "6,000", "2,000"],
              ["Retained earnings", "7,400", "1,500"],
              ["Non-current borrowings", "3,500", "1,500"],
              ["Current trade and other payables", "2,100", "1,200"],
              ["Total equity and liabilities", "19,000", "6,200"],
            ],
          },
        },
        {
          title: "3 — Subsidiary valuation",
          paragraphs: [
            "Reed's retained earnings at the acquisition date were 1,000. Printing machinery had a fair-value uplift of 400 and four years' remaining life, nil residual value, straight-line depreciation. Reed has not adjusted its records. There were no other acquisition-date fair value differences. NCI is measured at its proportionate share of acquisition net assets. Reed paid no dividends during the year.",
          ],
        },
        {
          title: "4 — Associate information",
          paragraphs: [
            "Woven had share capital of 2,500 and retained earnings of 900 on 1 July. Its cutting equipment had a fair value 200 above carrying amount and five years' remaining useful life, with nil residual value and straight-line depreciation. No other fair-value differences exist. Woven's post-acquisition profit was 300 before additional depreciation. It paid an ordinary dividend of 60 in November, of which Flint received 18 and credited its retained earnings. Flint's separate investment account remains at cost. In September Flint sold packaging material to Woven at a profit of 100. All the material remains in Woven's year-end inventory; Woven paid Flint in full. NRV exceeds original cost.",
          ],
        },
        {
          title: "5 — Goods despatched but not received",
          paragraphs: [
            "On 29 December, Flint despatched goods costing 120 to Reed, invoicing 160 on credit. Contractual terms transferred control to Reed on despatch; the goods arrived on 3 January 20Y0. Flint recorded the sale, removed the goods from inventory and recognised the receivable. Reed, having not yet received the goods, omitted both the inventory and payable from its draft figures. No external sale has occurred, no decline in net realisable value is indicated, and there are no other intragroup transactions or balances. All inventories, receivables and cash are current.",
          ],
        },
      ],
      parts: [
        {
          id: "q1a",
          label: "Required",
          marks: 25,
          requirement:
            "Prepare the consolidated statement of financial position of Flint Board as at 31 December 20X9. Show clear workings for goodwill, the investment in the associate, retained earnings, non-controlling interests and the intragroup adjustment. Explanatory narrative is not required.",
        },
      ],
    },

    {
      id: "q2",
      number: 2,
      title: "An equity investment, a currency change and a conflict of interest",
      standards: ["IFRS 9", "IAS 21", "IAS 40", "IFRS 18", "Ethics"],
      exhibits: [
        {
          title: "1 — Elm Sensors",
          paragraphs: [
            "Elm Sensors manufactures environmental monitoring devices; investing in financial assets is not a specified main business activity and Elm does not trade in securities. On 1 January 20X9 it purchased ordinary shares in an unrelated listed supplier for CU480,000, with broker commission of CU12,000. The non-trading investment confers neither control nor significant influence. Elm made the irrevocable fair value through other comprehensive income (FVOCI) election at initial recognition. In November a dividend of CU24,000 became receivable and was paid; it clearly represents a return on the investment rather than recovery of its purchase cost. At 31 December the shares were worth CU530,000. On 15 February 20Y0 they were sold for CU510,000, with no selling fees. Management wishes to treat the dividend and gain on sale as ordinary operating revenue and recycle all gains previously included in OCI. Ignore tax.",
          ],
        },
        {
          title: "2 — Dune Ceramics",
          paragraphs: [
            "Dune Ceramics is a separate entity, not part of Elm. Its domestic currency L was its functional currency until 30 June 20X9. A permanent business restructuring effective 1 July changed the currency that mainly influences its sale prices and its labour, material and overhead costs to currency M; all new operating contracts and financing are denominated in M. On that date its plant had a carrying amount of L400,000, trade receivables L80,000 and a loan L120,000. The spot rate was M1.60 per L1. In an independent transaction after the functional currency change, Dune purchased an investment property held for rental on 1 August for FC300,000, when the rate was M1.50 per FC1. It applies IAS 40's fair value model consistently. On 31 December the property's market value is FC320,000, and the rate is M1.70 per FC1. There is no rental income or other change to this property during the period. Draft accounts retain L as functional currency and recognise the property's exchange gain in OCI.",
          ],
        },
        {
          title: "3 — Professional conduct",
          paragraphs: [
            "Elm's reporting accountant has a substantial undisclosed personal shareholding in the supplier. The investment committee asks for a recommendation about acquiring more shares; the chair requests a favourable presentation suppressing recent volatility.",
          ],
        },
      ],
      parts: [
        {
          id: "q2a",
          label: "(a)",
          marks: 10,
          requirement:
            "Explain and calculate the accounting treatment of Elm's investment at purchase, year end and disposal, including the presentation of dividends and fair value changes.",
        },
        {
          id: "q2b",
          label: "(b)",
          marks: 10,
          requirement:
            "Advise Dune on determining and changing functional currency; calculate the translation on 1 July and the property measurement at year end, including the appropriate treatment of exchange effects.",
        },
        {
          id: "q2c",
          label: "(c)",
          marks: 5,
          requirement:
            "Identify and explain ethical threats and recommend the accountant's appropriate response.",
        },
      ],
    },

    {
      id: "q3",
      number: 3,
      title: "IFRS 2 — vesting estimates, market conditions and cancellation",
      standards: ["IFRS 2"],
      exhibits: [
        {
          title: "1 — Market-linked equity award",
          paragraphs: [
            "Cairn Tools prepares financial statements to 31 December. On 1 January 20X7 it granted 100 equity-settled share options to each of 60 employees, conditional on completing three years of service, achieving a cumulative operating-profit target for the three-year period, and its share price exceeding CU25 at the end of 20X9. A valuation specialist measured the grant-date fair value at CU9 per option, incorporating the share-price condition. At 31 December 20X7 Cairn expects 48 employees to complete service and the profit target to be met; at 31 December 20X8 this estimate falls to 45 employees, with the profit target still expected to be met. At the end of 20X9, 42 employees have completed service and the profit target is met, but the share price is CU23. Leavers forfeit their options. No other changes, settlements, modifications or tax effects occur.",
          ],
        },
        {
          title: "2 — Operating target alone",
          paragraphs: [
            "A second award on 1 January 20X7 granted 300 shares to each of 20 engineers, conditional on three years of service and achieving a separate product-sales target at the end of the period; there is no market condition. Grant-date fair value is CU6 per share. All engineers are initially expected to complete service and the target is expected to be reached. At the end of 20X8 a permanent market closure makes the sales target unattainable; all workers remain employed, and the target fails at the end of 20X9. Management proposes to retain previous charges because the employees continued working.",
          ],
        },
        {
          title: "3 — Savings plan",
          paragraphs: [
            "On 1 January 20X8, a third equity-settled award was granted to one employee, requiring three years' service and regular monthly contributions to a savings account controlled by the employee. The savings requirement is not linked to service or performance and its effect is reflected in the grant-date fair value of CU30,000 for the entire award. The employee remains employed throughout the contract and the first year's contributions have been maintained. On 30 June 20X9, the employee voluntarily stops contributing; under the award terms the outstanding award is cancelled. No cash is paid in settlement. Finance proposes reversing the CU10,000 charged in 20X8.",
          ],
        },
      ],
      parts: [
        {
          id: "q3a",
          label: "(a)",
          marks: 11,
          requirement:
            "Explain the effect of each condition and calculate annual and cumulative charges for the market-linked award for 20X7–20X9, with the financial statement treatment.",
        },
        {
          id: "q3b",
          label: "(b)",
          marks: 7,
          requirement:
            "Explain and calculate the charges or reversals for the second award and evaluate management's proposal.",
        },
        {
          id: "q3c",
          label: "(c)",
          marks: 7,
          requirement:
            "Explain the classification of the savings condition and calculate the 20X9 treatment of the third award, with the journal entry and contrast with the second award.",
        },
      ],
    },

    {
      id: "q4",
      number: 4,
      title: "Three separate advisory requests",
      standards: ["IAS 16", "IAS 8", "IAS 37", "IFRS S1", "IFRS S2"],
      exhibits: [
        {
          title: "1 — Brook Laundry",
          paragraphs: [
            "Brook acquired a washing plant on 1 January 20X6 for CU600,000, using the cost model. Estimated residual value was CU60,000 and useful life nine years. On 1 January 20X9 an engineering review supported a new estimated residual value of CU24,000 and a remaining useful life of six years; no past error or impairment arose. Brook also owns a separately recorded removable drying unit, excluded from the plant's cost, acquired on 1 January 20X6 for CU90,000, with five-year life and zero residual value. The drying unit was disposed of on 30 June 20X9 for CU22,000; depreciation is straight-line to the date of disposal. The finance manager proposes restating earlier depreciation for the plant and charging depreciation on the drying unit for the full year.",
          ],
        },
        {
          title: "2 — Valley Chem",
          paragraphs: [
            "A pre-year-end chemical leakage imposes a present obligation to restore the site. The probable, reliably estimated outflow is CU300,000, settled shortly after year end; discounting is immaterial. Valley has lodged a claim against its insurer, expected to reimburse CU220,000 if the company settles the obligation. External legal advisers believe payment is probable, but the insurer disputes part of the policy coverage and receipt is not virtually certain. In a separate action Valley is suing a former contractor for commercial damages of CU90,000. Receipt is probable but not virtually certain; the contractor's liability is not connected to the environmental provision. Management plans to net the insurance recovery against the provision and record the contractor damages as income.",
          ],
        },
        {
          title: "3 — Beacon Delivery",
          paragraphs: [
            "Beacon's delivery hubs use fossil-fired heating. New local energy efficiency requirements and changing customer procurement criteria create transition risks, but Beacon's planned heat-pump and insulation programme is expected to reduce operating energy costs and help retain contracts. Investors assess its effect on prospects. In 20X8, hubs used 24,000 MWh of purchased and on-site energy handling 6 million parcels. In 20X9 they used 21,600 MWh handling 7.2 million parcels. Beacon's board has approved a target of reducing energy intensity by 40% from the 20X8 baseline by 20Y2. Beacon attributes improvement solely to the programme without assessing weather, utilisation or network changes. It proposes reporting only the absolute energy reduction and omitting oversight arrangements and key uncertainties because no provision has been recorded.",
          ],
        },
      ],
      parts: [
        {
          id: "q4a",
          label: "(a)",
          marks: 8,
          requirement:
            "Advise on the revised estimates and disposal, calculating the current year's depreciation and disposal result and explaining whether prior figures are restated.",
        },
        {
          id: "q4b",
          label: "(b)",
          marks: 8,
          requirement:
            "Advise on Valley's provision, insurance reimbursement and separate contingent asset, including amounts recognised and relevant disclosures. Explain the treatment if the insurance reimbursement becomes virtually certain before the reporting date.",
        },
        {
          id: "q4c",
          label: "(c)",
          marks: 9,
          requirement:
            "Discuss why the climate-related risks and opportunities are useful to investors, explain the core disclosure areas, and use the energy data to evaluate reporting on progress towards the target and the board's proposed omissions.",
        },
      ],
    },
  ],
};
