import type { DipIfrMockPaper } from "../lib/dipifr-mock-types";

/** Independently authored DipIFR practice material, not an ACCA examination. */
export const paper05: DipIfrMockPaper = {
  id: "dipifr-mock-05",
  number: 5,
  title: { ar: "النموذج الخامس | العملات الأجنبية والتمويل والأصول", en: "Mock 05 | Foreign operations, financing and assets" },
  session: "December 2026 / June 2027",
  durationMinutes: 195,
  questions: [
    {
      id: "q1", number: 1, title: "Consolidated financial position of a foreign operation",
      standards: ["IFRS 3", "IFRS 10", "IAS 21", "IAS 16", "IFRS 18"],
      exhibits: [
        {
          title: "Exhibit 1 — Acquisition and functional currencies",
          paragraphs: [
            "Orchid Meridian plc designs water purification equipment. Its functional and presentation currency is the dollar (USD). On 1 January 20X8 it acquired 80% of the ordinary share capital of Fjord Current AS, a specialist manufacturer operating autonomously with the euro (EUR) as its functional currency. Control began that day. Orchid paid USD3,300 thousand in cash and measures non-controlling interests at their proportionate share of identifiable net assets. Fjord's retained earnings were EUR1,400 thousand at acquisition and its share capital remained unchanged during the year.",
            "Both companies have a 31 December year end. There are no other investments, distributions, changes in ownership, or components of equity."
          ]
        },
        {
          title: "Exhibit 2 — Draft separate statements of financial position at 31 December 20X8",
          table: {
            headers: ["Line item", "Orchid (USD'000)", "Fjord (EUR'000)"],
            rows: [
              ["Property, plant and equipment", "8,000", "2,500"],
              ["Investment in Fjord", "3,300", "—"],
              ["Loan to Fjord", "650", "—"],
              ["Inventories", "1,900", "900"],
              ["Trade receivables", "1,300", "700"],
              ["Cash and cash equivalents", "850", "400"],
              ["Total assets", "16,000", "4,500"],
              ["Ordinary share capital", "6,000", "1,000"],
              ["Retained earnings", "5,000", "1,850"],
              ["Loan from Orchid", "—", "500"],
              ["External borrowings", "3,000", "700"],
              ["Trade payables", "2,000", "450"],
              ["Total equity and liabilities", "16,000", "4,500"]
            ]
          }
        },
        {
          title: "Exhibit 3 — Acquisition-date adjustment",
          paragraphs: [
            "At acquisition the fair value of a coating machine in Fjord was EUR300 thousand higher than its local carrying amount. Its remaining useful life was five years, with nil residual value. Straight-line depreciation is charged for the whole year, but Fjord has not recognised the uplift or the associated extra depreciation in its own accounts. There are no other fair value adjustments. Goodwill was not impaired during the year."
          ]
        },
        {
          title: "Exhibit 4 — Intragroup monetary balance",
          paragraphs: [
            "On 1 January 20X8 Orchid advanced an interest-free EUR500 thousand loan to Fjord, repayable on 31 December 20X9. For this exercise its initial fair value equalled face value and there is no discounting or impairment. The loan is an ordinary financing balance intended to be settled on that date and is not part of Orchid's net investment in the foreign operation. Orchid correctly recorded it at the closing rate and recognised the corresponding USD exchange gain in its own profit or loss. Fjord recorded the liability in EUR. There are no other intragroup balances or transactions."
          ]
        },
        {
          title: "Exhibit 5 — Exchange rates and reporting assumptions",
          table: {
            headers: ["Date or period", "USD per EUR1"],
            rows: [["1 January 20X8", "1.10"], ["20X8 average", "1.20"], ["31 December 20X8", "1.30"]]
          },
          paragraphs: [
            "The average rate is a reasonable approximation of transaction-date rates for income and expenses throughout the year. Ignore income taxes. All loans and external borrowings mature after 31 December 20X9 except the intragroup loan, which is to be eliminated. Trade balances and inventories are current. Use one decimal place for monetary totals as needed."
          ]
        }
      ],
      parts: [
        { id: "q1a", enrichment: {"ar": "تجميع شركة تابعة أجنبية", "en": "Foreign subsidiary consolidation"}, label: "Required", marks: 25, requirement: "Prepare Orchid Meridian group's consolidated statement of financial position as at 31 December 20X8 in USD'000. Show all material workings, including the translation component of equity and non-controlling interests." }
      ]
    },
    {
      id: "q2", number: 2, title: "Property financing and professional judgement",
      standards: ["IFRS 16", "IFRS 15", "IAS 23", "IESBA Code"],
      exhibits: [
        {
          title: "Exhibit 1 — Sale and leaseback",
          paragraphs: [
            "Harbour Kiln Ltd makes architectural ceramic panels. All amounts in this question are CU'000 and tax is ignored. On 1 January 20X8 it transfers a warehouse with a carrying amount of 800 and a fair value of 1,200 to a bank for cash of 1,200, then leases back part of its capacity for five years. Control of the warehouse passes to the buyer under IFRS 15, and it is not a repurchase arrangement. Both the sale price and lease payments are at market rates.",
            "The present value of fixed end-of-year rentals is 480 at the implicit annual rate of 6%. The annual rental, rounded to three decimals, is 113.950. There are no initial direct costs, incentives or purchase options. The warehouse's remaining useful life exceeds five years, and the transfer of ownership at the end of the lease is not expected. The draft accounts remove the warehouse, record a gain of 400 and recognise rentals purely as an operating expense."
          ]
        },
        {
          title: "Exhibit 2 — Construction of a new kiln",
          paragraphs: [
            "Harbour obtained specific borrowings of 1,000 at 8% annually on 1 January to finance a new high-temperature kiln. Construction activities and the first qualifying expenditure begin on 1 March. A dispute stops all substantive construction and necessary technical or administrative activity from 1 July through 31 August; it is an abnormal interruption. Work resumes on 1 September and all activities necessary to make the kiln ready for its intended use are substantially complete on 30 November. The loan remains outstanding throughout 20X8.",
            "During eligible months temporary investment of the unspent specific borrowing generates income of 5; no such income is earned in other months. On 1 September additional qualifying expenditure of 400 is incurred from general borrowings, with no related grants or progress receipts. It remains invested in the project through completion. The general loans are unchanged throughout the year: 600 at 6% and 1,400 at 9%; neither relates to another qualifying asset. There is no other qualifying expenditure funded by general borrowings."
          ]
        },
        {
          title: "Exhibit 3 — Pressure on reporting",
          paragraphs: [
            "The finance director tells you, the newly appointed reporting accountant, that a bank covenant depends on this year's operating profit. He instructs you to retain the full 400 property gain and capitalise all interest for the whole year, even during the construction shutdown. He offers you a performance award conditional on the draft remaining unchanged and asks you to omit any written objection from the reporting file. The audit committee is independent and there is an internal escalation policy."
          ]
        }
      ],
      parts: [
        { id: "q2a", label: "(a)", marks: 10, requirement: "Explain and demonstrate the correct sale-and-leaseback accounting, including the initial journal entry, the year-end right-of-use asset and lease liability, and the amounts recognised in profit or loss." },
        { id: "q2b", label: "(b)", marks: 10, requirement: "Explain the capitalization period and calculate the borrowing costs included in the kiln's cost, showing the specific and general elements separately and the remaining costs charged to profit or loss." },
        { id: "q2c", label: "(c)", marks: 5, requirement: "Discuss the ethical threats and the practical actions you should take as reporting accountant." }
      ]
    },
    {
      id: "q3", number: 3, title: "Financial instruments: convertible finance and cash flow hedging",
      standards: ["IAS 32", "IFRS 9", "IFRS 7", "IAS 2"],
      exhibits: [
        {
          title: "Exhibit 1 — Convertible debt",
          paragraphs: [
            "Dune Circuit Ltd manufactures specialised electrical connectors. All amounts are CU'000. On 1 January 20X8 it issues three-year convertible bonds at par of 1,000. Coupons of 4% are paid every 31 December; principal is repayable at the end of year three unless bondholders exercise their right to convert all bonds into a fixed number of the issuer's own ordinary shares. There are no alternative cash settlement clauses, variable-share clauses or issue costs. Similar non-convertible bonds yield 8%. Use the following discount factors at 8%: year one 0.925926, year two 0.857339, year three 0.793832.",
            "The draft records all proceeds as a financial liability at face value and charges the 40 coupon as the year's finance cost. The finance director wants to understand whether the conversion option must be remeasured and how to account for conversion at maturity if it occurs under the original terms."
          ]
        },
        {
          title: "Exhibit 2 — Hedged inventory purchase",
          paragraphs: [
            "On 1 November 20X8 Dune forecasts a highly probable purchase of copper for use in inventory on 28 February 20X9. It enters into a qualifying copper-price derivative to hedge the resulting commodity-price cash flow variability. At inception the derivative has zero fair value; the designation, risk management objective, hedge ratio and effectiveness methodology are formally documented, and an economic relationship exists. Credit risk does not dominate the value changes. Assume the hedge meets IFRS 9 eligibility conditions throughout.",
            "At 31 December 20X8 the derivative has a cumulative gain of 30, while the present value of the cumulative adverse change in the designated cash flows is 28. At 28 February 20X9, just before settlement, the cumulative derivative gain is 48 and the cumulative adverse change in the designated cash flows is 44. The derivative is net settled in cash for 48 and the copper is purchased at actual cost 544, payable immediately. The copper is a non-financial asset and remains in inventory at that date. No hedge cost component or other gains exist."
          ]
        },
        {
          title: "Exhibit 3 — Risk management advice",
          paragraphs: [
            "Separately, Dune's directors are considering two alternative outcomes for a different ongoing forecast-purchase hedge: first, a hedge is discontinued because the economic relationship fails but the forecast purchase is still expected; second, a forecast purchase is abandoned permanently. In either scenario assume the applicable cash flow hedge reserve contains a cumulative gain of 18 at discontinuation. Ignore tax throughout this question."
          ]
        }
      ],
      parts: [
        { id: "q3a", label: "(a)", marks: 10, requirement: "Explain the classification and measurement of the convertible bonds at issue and at 31 December 20X8. Show calculations and journal entries and explain the conversion outcome at maturity." },
        { id: "q3b", label: "(b)", marks: 11, requirement: "Explain why the copper-price relationship qualifies as a cash flow hedge and show the journal entries at 31 December 20X8 and on 28 February 20X9, including the inventory's initial carrying amount. Explain the effect on profit or loss and other comprehensive income." },
        { id: "q3c", enrichment: {"ar": "إفصاحات المخاطر والتحوط فقط (IFRS 7)", "en": "Risk and hedge disclosures only (IFRS 7)"}, label: "(c)", marks: 4, requirement: "Advise on the treatment of the reserve under each alternative discontinuation outcome, and identify relevant risk or hedge-accounting disclosures." }
      ]
    },
    {
      id: "q4", number: 4, title: "Independent advisory matters",
      standards: ["IAS 36", "IAS 38", "IAS 41", "IAS 16", "IAS 2"],
      exhibits: [
        {
          title: "Exhibit 1 — Impairment of a cash-generating unit",
          paragraphs: [
            "Loom Vale Ltd's design-printing division is a cash-generating unit (CGU). Its carrying amounts at 31 December 20X8 are goodwill 100, production machinery 600 and finite-life design rights 200 (CU'000). No other assets or liabilities enter the CGU valuation. Value in use of the unit is 650; fair value less costs of disposal is 620. Machinery cannot generate largely independent cash inflows, but its own fair value less costs of disposal is reliably measured at 520, exceeding any other applicable individual-asset floor. The design rights have no determinable individual recoverable amount and no higher allocation floor than zero. No revaluation reserves exist. A director proposes to allocate all impairment pro rata across all three assets."
          ]
        },
        {
          title: "Exhibit 2 — Purchased and internally generated intangibles",
          paragraphs: [
            "Quay Lantern Ltd purchases an exclusive software licence on 1 March 20X8 for 180 (CU'000). Legal registration costs of 12 are directly attributable to preparing the licence for use. Staff training costs of 8 and launch advertising of 10 are incurred. The software is ready for its intended use on 1 July. The legal and economic useful life is four years from that date, residual value is nil and no more representative amortization pattern is available. There is no active market. A separate customer list developed internally during the year cost 25 to create and management estimates it is worth 140; none of this work is a qualifying development project."
          ]
        },
        {
          title: "Exhibit 3 — Agricultural activity",
          paragraphs: [
            "Moss Reach Farms Ltd raises sheep for wool. At 1 January 20X8 its flock of 40 sheep has a fair value less costs to sell of 120 (CU'000). There are no purchases, disposals or deaths during the year. Ten lambs are born, with fair value less costs to sell of 20 at birth. At 31 December the flock of 50 has fair value less costs to sell of 160. Wool is harvested on 30 November, when its fair value less costs to sell is 30; subsequent qualifying processing costs are 4 and there is no loss of value. All wool remains in inventory at the end of the year. Separately, mature citrus trees are used to grow fruit for repeated harvests over many years, with remote likelihood of being sold other than as scrap; their fruit is still growing at year end. Reliable market-based measurements exist."
          ]
        }
      ],
      parts: [
        { id: "q4a", label: "(a)", marks: 9, requirement: "Explain the recoverable amount and allocate the impairment to the design-printing CGU, showing each asset's closing carrying amount and any relevant limits on later reversal." },
        { id: "q4b", label: "(b)", marks: 8, requirement: "Explain recognition, initial cost, amortization and measurement of the licence and the internally generated list, and calculate the 20X8 profit or loss charge and carrying amount of each." },
        { id: "q4c", label: "(c)", marks: 8, requirement: "Explain and calculate the 20X8 flock and harvested-wool accounting, separating the effects in profit or loss and inventory. Explain which standards govern the citrus trees and their growing fruit." }
      ]
    }
  ]
};
