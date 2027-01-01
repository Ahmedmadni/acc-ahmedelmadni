import { BookOpen, Calculator, GitBranch, Lightbulb, ListChecks, Table2, TriangleAlert, ExternalLink } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { Ias16StudySheet, BilingualSheetText } from "./dipifr-ias16-sheet-schema";
import { ias16ExamLens } from "./dipifr-ias16-exam-lens";
import { ias23ExamLens, ias23Working } from "./dipifr-ias23-exam-lens";
import type { IfrsTopicCode, IfrsTopicReview } from "./ifrs-topic-workbooks";

import type { IfrsGroupCode, IfrsGroupReview } from "./ifrs-group-topic-workbooks";

import type { IfrsFinancialCode } from "./ifrs-financial-topic-workbooks";

import type { IasTaxImpairmentCode } from "./ias-tax-impairment-topic-workbooks";

import type { IasAssetCode } from "./ias-asset-topic-workbooks";

import type { IasInvestmentCode } from "./ias-investment-topic-workbooks";

import type { IfrsDisclosureValueCode } from "./ifrs-disclosure-value-topic-workbooks";

import type { IasProvisionPropertyCode } from "./ias-provision-property-topic-workbooks";

import type { IasEmployeeShareCode } from "./ias-employee-share-topic-workbooks";

import type { IfrsDisclosureCashCode } from "./ifrs-disclosure-cash-topic-workbooks";
import type { IasLegacyAdoptionCode } from "./ias-legacy-adoption-topic-workbooks";
import type { IasRetirementInflationCode } from "./ias-retirement-inflation-topic-workbooks";
import type { IfrsRegulatoryInsuranceCode } from "./ifrs-regulatory-insurance-topic-workbooks";
import type { IfrsRegulatoryInterimCode } from "./ifrs-regulatory-interim-topic-workbooks";
import type { IasAgriExplorationCode } from "./ias-agri-exploration-topic-workbooks";
import type { IfrsSegmentSubsidiaryCode } from "./ifrs-segment-subsidiary-topic-workbooks";
import type { IasEventsRelatedCode } from "./ias-events-related-topic-workbooks";
import type { IasEpsHeldSaleCode } from "./ias-eps-held-sale-topic-workbooks";
import type { IfrsPresentationPolicyCode } from "./ifrs-presentation-policy-topic-workbooks";
import type { IasCurrencyGrantCode } from "./ias-currency-grant-topic-workbooks";

type Lang = "ar" | "en";
const sources = {
  "SIC-10": "https://www.ifrs.org/issued-standards/list-of-standards/sic-10-government-assistance-no-specific-relation-to-operating-activities/",
  "IFRS 6": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-6-exploration-for-and-evaluation-of-mineral-resources/",
  "IAS 41": "https://www.ifrs.org/issued-standards/list-of-standards/ias-41-agriculture/",
  "IFRIC 22": "https://www.ifrs.org/issued-standards/list-of-standards/ifric-22-foreign-currency-transactions-and-advance-consideration/",
  "IFRS 2": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-2-share-based-payment/",
  "IAS 19": "https://www.ifrs.org/issued-standards/list-of-standards/ias-19-employee-benefits/",
  "IAS 16": "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
  "IAS 38": "https://www.ifrs.org/issued-standards/list-of-standards/ias-38-intangible-assets/",
  "IAS 36": "https://www.ifrs.org/issued-standards/list-of-standards/ias-36-impairment-of-assets/",
  "IAS 8": "https://www.ifrs.org/issued-standards/list-of-standards/ias-8-basis-of-preparation-of-financial-statements/",
  "IAS 12": "https://www.ifrs.org/issued-standards/list-of-standards/ias-12-income-taxes/",
  "IAS 2": "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
  "IFRS 1": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-1-first-time-adoption-of-ifrs/",
  "IAS 7": "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows.html/",
  "IAS 21": "https://www.ifrs.org/issued-standards/list-of-standards/ias-21-the-effects-of-changes-in-foreign-exchange-rates/",
  "IAS 32": "https://www.ifrs.org/issued-standards/list-of-standards/ias-32-financial-instruments-presentation/",
  "IAS 23": "https://www.ifrs.org/issued-standards/list-of-standards/ias-23-borrowing-costs/",
  "IAS 20": "https://www.ifrs.org/issued-standards/list-of-standards/ias-20-accounting-for-government-grants-and-disclosure-of-government-assistance/",
  "IAS 40": "https://www.ifrs.org/issued-standards/list-of-standards/ias-40-investment-property/",
  "IAS 37": "https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/",
  "IAS 26": "https://www.ifrs.org/issued-standards/list-of-standards/ias-26-accounting-and-reporting-by-retirement-benefit-plans/",
  "IFRS 14": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-14-regulatory-deferral-accounts/",
  "IFRS 20": "https://www.ifrs.org/content/dam/ifrs/project/rate-regulated-activities/standard/iasb-ifrs20-projectsummary.pdf",
  "IAS 34": "https://www.ifrs.org/issued-standards/list-of-standards/ias-34-interim-financial-reporting/",
  "IFRS 17": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-17-insurance-contracts/",
  "IAS 29": "https://www.ifrs.org/issued-standards/list-of-standards/ias-29-financial-reporting-in-hyperinflationary-economies/",
  "IAS 1": "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
  "IAS 10": "https://www.ifrs.org/issued-standards/list-of-standards/ias-10-events-after-the-reporting-period/",
  "IAS 24": "https://www.ifrs.org/issued-standards/list-of-standards/ias-24-related-party-disclosures/",
  "IFRS 8": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-8-operating-segments/",
  "IFRS 19": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-19-subsidiaries-without-public-accountability-disclosures/",
  "IAS 33": "https://www.ifrs.org/issued-standards/list-of-standards/ias-33-earnings-per-share/",
  "IFRS 5": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-5-non-current-assets-held-for-sale-and-discontinued-operations/",
  "IFRS 3": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-3-business-combinations/",
  "IFRS 10": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/",
  "IFRS 11": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-11-joint-arrangements/",
  "IAS 27": "https://www.ifrs.org/issued-standards/list-of-standards/ias-27-separate-financial-statements/",
  "IAS 28": "https://www.ifrs.org/issued-standards/list-of-standards/ias-28-investments-in-associates-and-joint-ventures/",
  "IFRS 15": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
  "IFRS 16": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/",
  "IFRS 18": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  "IFRIC 1": "https://www.ifrs.org/issued-standards/list-of-standards/ifric-1-changes-in-existing-decommissioning-restoration-and-similar-liabilities/",
  "IFRS 7": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-7-financial-instruments-disclosures/",
  "IFRS 9": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/",
  "IFRS 12": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-12-disclosure-of-interests-in-other-entities/",
  "IFRS 13": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-13-fair-value-measurement/",
} as const;
const frame = "min-w-0 overflow-hidden rounded-2xl border border-[#A88765]/40 bg-[#FCFBF9] text-[#1C1B19]";
const similar = "flex min-w-0 items-center gap-2 bg-[#1C1B19] px-4 py-3 font-bold text-[#F5F1EB]";
const action = "inline-flex min-h-11 max-w-full items-center rounded px-1 font-semibold text-[#634932] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

function Refer({ value, noUnderline = false }: { value: string; noUnderline?: boolean }) {
  const style = noUnderline ? action.replace("underline underline-offset-4", "no-underline hover:bg-[#EADAC9]") : action;
  const icon = noUnderline ? <ExternalLink aria-hidden="true" className="me-1 size-3 shrink-0" /> : null;
  return <span className="inline-flex max-w-full flex-wrap items-center gap-x-2 text-xs">
    {value.split(/[؛;](?=\s*(?:IAS|IFRS|IFRIC))/).map(raw => {
      const label = raw.trim();
      if (label.startsWith("IFRIC agenda decisions, September 2018:")) {
        return <a key={label} className={style} href="https://www.ifrs.org/news-and-events/updates/ifric/2018/ifric-update-september-2018/">{icon}<bdi>{label}</bdi></a>;
      }
      if (label === "IFRIC agenda decision, Jan 2008") {
        return <a key={label} className={style} href="https://www.ifrs.org/content/dam/ifrs/supporting-implementation/agenda-decisions/2008/ias-23-foreign-exchange-and-capitalisable-borrowing-costs-january-2008.pdf">{icon}<bdi>{label}</bdi></a>;
      }
      const code = (Object.keys(sources) as Array<keyof typeof sources>).find(name => label === name || label.startsWith(name + ":") || label.startsWith(name + " ¶"));
      return code ? <a key={label} className={style} href={sources[code]}>{icon}<bdi>{label}</bdi></a> : <bdi key={label}>{label}</bdi>;
    })}
  </span>;
}

function Panel({ title, Icon, children }: { title: string; Icon: LucideIcon; children: ReactNode }) {
  return <section className={frame}>
    <h3 className={similar}><Icon aria-hidden="true" className="size-5 shrink-0 text-[#d6b38f]" />{title}</h3>
    <div className="min-w-0 p-4 text-sm leading-7 [overflow-wrap:anywhere]">{children}</div>
  </section>;
}

export function Ias16HtmlCheatSheet({ sheet, lang, standard = "IAS 16", topicReview }: { sheet: Ias16StudySheet; lang: Lang; standard?: "IAS 16" | "IAS 23" | IfrsTopicCode | IfrsGroupCode | IfrsFinancialCode | IasTaxImpairmentCode | IasAssetCode | IasInvestmentCode | IfrsDisclosureValueCode | IasProvisionPropertyCode | IasEmployeeShareCode | IasCurrencyGrantCode | IfrsPresentationPolicyCode | IasEpsHeldSaleCode | IasEventsRelatedCode | IfrsSegmentSubsidiaryCode | IasAgriExplorationCode | IfrsDisclosureCashCode | IasLegacyAdoptionCode | IasRetirementInflationCode | IfrsRegulatoryInsuranceCode | IfrsRegulatoryInterimCode; topicReview?: IfrsTopicReview | IfrsGroupReview }) {
  const ias16 = standard === "IAS 16";
  const ias23 = standard === "IAS 23";
  const isTopic = !ias16 && !ias23;
  const compactJournal = standard === "IFRS 19" || standard === "IAS 41" || standard === "IFRS 6" || standard === "IFRS 7" || standard === "IAS 7" || standard === "IAS 1" || standard === "IFRS 1" || standard === "IAS 26" || standard === "IAS 29" || standard === "IFRS 14" || standard === "IFRS 17" || standard === "IFRS 20" || standard === "IAS 34";
  const journalNumberClass = compactJournal ? "px-1 py-2 text-end text-xs tabular-nums whitespace-nowrap [overflow-wrap:normal] sm:p-2 sm:text-sm" : "p-2 text-end";
  const ar = lang === "ar";
  const lens = topicReview?.lens ?? (ias16 ? ias16ExamLens[sheet.id] : ias23 ? ias23ExamLens[sheet.id] : undefined);
  const numbers = new Intl.NumberFormat(ar ? "ar-SA" : "en-GB");
  const num = (value: number) => value ? numbers.format(value) : "—";

  return (
    <section id={sheet.id} data-ias16-html-sheet={ias16 ? true : undefined} data-ias23-html-sheet={ias23 ? true : undefined} data-ifrs-topic-sheet={isTopic ? true : undefined} lang={lang} dir={ar ? "rtl" : "ltr"}
      aria-labelledby={sheet.id + "-title"} tabIndex={-1} className="min-w-0 scroll-mt-28 space-y-4">
      <header className="rounded-2xl border border-[#A88765]/40 bg-[#1C1B19] p-4 text-[#F5F1EB] sm:p-5">
        <p className="text-sm font-bold text-[#d6b38f]"><bdi>{standard}</bdi>{" · "}{ar ? "ورقة ملخص تفاعلية" : "Interactive cheat sheet"}</p>
        <h2 id={sheet.id + "-title"} className="mt-1 flex min-w-0 items-center gap-2 font-display text-2xl font-bold">
          <BookOpen aria-hidden="true" className="size-5 shrink-0 text-[#d6b38f]" />{sheet.title[lang]}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#D8D1C8]">{sheet.summary[lang]}</p>
      </header>

      <div className="grid min-w-0 items-start gap-3 lg:grid-cols-2">
        <Panel title={ar ? "القاعدة — خطوة بخطوة" : "Rule — step by step"} Icon={ListChecks}>
          <ol className="list-decimal space-y-2 ps-5">
            {sheet.rules.map(rule => <li key={rule.title.en}>
              <strong>{ias16 ? rule.title[lang] : rule.title[lang].replace(/^[0-9٠-٩]+\.\s*/, "")}.</strong>{" "}{rule.detail[lang]}{" "}<Refer value={rule.ref} noUnderline />
            </li>)}
          </ol>
        </Panel>
        <div className="min-w-0 space-y-3">
          {lens && <Panel title={ar ? "لماذا؟" : "Why?"} Icon={Lightbulb}><p>{lens.why[lang]}</p></Panel>
          }
          {topicReview && <Panel title={ar ? "كيف تجيب في الامتحان؟" : "How to answer in the exam"} Icon={BookOpen}><p data-ifrs-topic-exam>{topicReview.exam[lang]}</p></Panel>}
          <Panel title={ar ? "التطبيق — خريطة القرار" : "Apply — decision flow"} Icon={GitBranch}>
            <ol className="list-decimal space-y-2 ps-5">{sheet.flow.map(step => <li key={step.en}>{step[lang]}</li>)}</ol>
          </Panel>
          <Panel title={ar ? "في لمحة" : "At a glance"} Icon={Table2}>
            <table className="w-full table-fixed border-collapse text-start text-sm [overflow-wrap:anywhere]">
              <thead className="bg-[#F5F1EB]"><tr>
                <th scope="col" className="w-[31%] p-2 text-start">{ar ? "البند" : "Item"}</th>
                <th scope="col" className="p-2 text-start">{ar ? "المعالجة والمرجع" : "Treatment and reference"}</th>
              </tr></thead>
              <tbody>{sheet.compare.map(row => <tr key={row.item.en} className="border-t border-[#A88765]/35 align-top">
                <th scope="row" className="p-2 text-start font-semibold">{row.item[lang]}</th>
                <td className="p-2">{row.treatment[lang]} <Refer value={row.ref} noUnderline /></td>
              </tr>)}</tbody>
            </table>
          </Panel>
        </div>
      </div>

      <Panel title={ar ? "مثال — جرّب قبل كشف الحل" : "Example — try before revealing the answer"} Icon={Calculator}>
        <div className="space-y-4">{sheet.cases.map((item, index) => {
          const debit = item.journals.reduce((sum, row) => sum + row.debit, 0);
          const credit = item.journals.reduce((sum, row) => sum + row.credit, 0);
          const working = topicReview?.working[index] ?? (ias23 ? ias23Working[sheet.id]?.[index] : undefined);
          const groupReview = topicReview && "entryModes" in topicReview ? topicReview : undefined;
          const mode = groupReview?.entryModes[index];
          const unit = groupReview?.entryUnits[index];
          const report = groupReview?.reports[index];
          const formulas = item.calculation.filter(part => "math" in part);
          const explanations = item.calculation.filter((part): part is BilingualSheetText => !("math" in part));
          return <article key={item.title.en} className="min-w-0 rounded-xl border border-[#A88765]/45 p-3" data-ias16-sheet-case={ias16 ? true : undefined} data-ias23-sheet-case={ias23 ? true : undefined} data-ifrs-topic-case={isTopic ? true : undefined} data-ifrs-topic-entry-mode={mode}>
            <h4 className="font-bold">{index + 1}. {item.title[lang]}</h4>
            <p className="mt-1">{item.prompt[lang]}</p>
            <details className="mt-2 rounded-lg border border-[#A88765]/35 bg-white p-2">
              <summary className="min-h-11 cursor-pointer rounded px-1 py-2 font-bold text-[#634932] focus-visible:outline focus-visible:outline-2">
                {mode && mode !== "transaction" ? (ar ? "اكشف ورقة العمل" : "Reveal the working") : (ar ? "اكشف الحساب والقيد" : "Reveal calculation and journal")}
              </summary>
              {working ? <div data-ias23-sheet-calculation={ias23 ? true : undefined} data-ias23-show={ias23 ? true : undefined} data-ifrs-topic-show={isTopic ? true : undefined} className="mt-3 min-w-0 rounded-lg border border-[#A88765]/45 bg-[#FCFBF9] p-3">
                <h5 className="flex items-center gap-2 font-bold text-[#634932]"><Calculator aria-hidden="true" className="size-4 shrink-0" /><bdi className="shrink-0 whitespace-nowrap">SHOW</bdi><span className="min-w-0">{ar ? "ورقة العمل والحساب" : "Working and calculation"}</span></h5>
                <ol className="mt-2 divide-y divide-[#A88765]/25">
                  {working.steps.map((step, i) => <li key={step.en} className="grid min-w-0 gap-1 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] sm:items-baseline">
                    <span className="min-w-0 font-semibold"><bdi className="me-1 text-[#634932]">{i + 1}.</bdi>{step[lang]}</span>
                    <bdi dir="ltr" data-ias23-formula={ias23 ? true : undefined} data-ifrs-topic-formula={isTopic ? true : undefined} className="block min-w-0 max-w-full whitespace-normal rounded bg-[#F5F1EB] px-2 py-1 text-start font-mono font-semibold [overflow-wrap:anywhere] [unicode-bidi:isolate]">{formulas[i]?.math ?? working.extra?.[i]}</bdi>
                  </li>)}
                </ol>
              </div> : <p className="mt-2 [overflow-wrap:anywhere]" data-ias16-sheet-calculation={ias16 ? true : undefined} data-ias23-sheet-calculation={ias23 ? true : undefined}>
                {item.calculation.map((part, partIndex) => "math" in part ? (
                  <bdi key={partIndex} dir="ltr" data-ias16-formula={ias16 ? true : undefined} data-ias23-formula={ias23 ? true : undefined}
                    className="inline-block max-w-full whitespace-normal align-baseline font-mono font-semibold [overflow-wrap:anywhere] [unicode-bidi:isolate]">{part.math}</bdi>
                ) : <span key={partIndex}>{part[lang]}</span>)}
              </p>}
              {report && <table data-ifrs-topic-report className="mt-3 w-full table-fixed border-collapse text-xs [overflow-wrap:anywhere]">
                <caption className="py-2 text-start font-bold">{report.title[lang]} · {report.unit[lang]}</caption>
                <thead className="bg-[#F5F1EB]"><tr><th scope="col" className="w-[29%] p-1 text-start">{ar ? "البند" : "Item"}</th>{report.columns.map(column => <th key={column.en} scope="col" className="p-1 text-end">{column[lang]}</th>)}</tr></thead>
                <tbody>{report.rows.map((row, i) => <tr key={i} data-ifrs-report-total={row.total ? true : undefined} className={"border-t border-[#A88765]/30 align-top " + (row.total ? "bg-[#F5F1EB] font-bold" : "")}><th scope="row" className="p-1 text-start">{row.label[lang]}</th>{row.values.map((value, j) => <td key={j} data-ifrs-report-value={value} className="p-1 text-end"><bdi dir="ltr">{num(value)}</bdi></td>)}</tr>)}</tbody>
              </table>}
              {mode === "adjustment" && <p data-ifrs-topic-worksheet-note className="mt-2 text-sm font-semibold">{ar ? "تسويات ورقة التجميع فقط؛ لا تُرحّل في الدفاتر المنفصلة." : "Consolidation worksheet adjustments only; not posted to separate ledgers."}</p>}
              {item.journals.length ? <table data-ifrs19-journal={standard === "IFRS 19" ? true : undefined} data-ias41-ifrs6-journal={standard === "IAS 41" || standard === "IFRS 6" ? true : undefined} data-ifrs20-ias34-journal={standard === "IFRS 20" || standard === "IAS 34" ? true : undefined} data-ifrs14-ifrs17-journal={standard === "IFRS 14" || standard === "IFRS 17" ? true : undefined} data-ias26-ias29-journal={standard === "IAS 26" || standard === "IAS 29" ? true : undefined} data-ias1-ifrs1-journal={standard === "IAS 1" || standard === "IFRS 1" ? true : undefined} data-ifrs7-ias7-journal={standard === "IFRS 7" || standard === "IAS 7" ? true : undefined} className="mt-2 w-full table-fixed border-collapse text-sm [overflow-wrap:anywhere]">
                <caption className="py-2 text-start font-semibold">{mode ? (mode === "adjustment" ? (ar ? "تسويات التجميع" : "Consolidation worksheet adjustments") : (ar ? "القيود" : "Journal")) + " — " + (unit === "thousands" ? (ar ? "ألف ريال" : "SAR thousands") : (ar ? "ريال سعودي" : "SAR")) : (ar ? "القيود — ريال سعودي" : "Journal — SAR")}</caption>
                <thead className="bg-[#F5F1EB]"><tr>
                  <th scope="col" className={compactJournal ? "w-[40%] px-1 py-2 text-start sm:p-2" : "w-[48%] p-2 text-start"}>{ar ? "الحساب" : "Account"}</th>
                  <th scope="col" className={journalNumberClass}>{ar ? "مدين" : "Debit"}</th>
                  <th scope="col" className={journalNumberClass}>{ar ? "دائن" : "Credit"}</th>
                </tr></thead>
                <tbody>{item.journals.map((row, i) => <tr key={row.account.en + ":" + i} className="border-t border-[#A88765]/30 align-top">
                  <th scope="row" className={compactJournal ? "px-1 py-2 text-start font-medium sm:p-2" : "p-2 text-start font-medium"}>{row.account[lang]}</th>
                  <td className={journalNumberClass}><bdi>{num(row.debit)}</bdi></td>
                  <td className={journalNumberClass}><bdi>{num(row.credit)}</bdi></td>
                </tr>)}</tbody>
                <tfoot className="border-t border-[#A88765]/60 bg-[#F5F1EB] font-bold"><tr>
                  <th scope="row" className={compactJournal ? "px-1 py-2 text-start sm:p-2" : "p-2 text-start"}>{ar ? "الإجمالي" : "Total"}</th>
                  <td className={journalNumberClass} data-journal-debit={debit}><bdi>{num(debit)}</bdi></td>
                  <td className={journalNumberClass} data-journal-credit={credit}><bdi>{num(credit)}</bdi></td>
                </tr></tfoot>
              </table> : <p data-ias16-no-journal={ias16 ? true : undefined} data-ias23-no-journal={ias23 ? true : undefined} data-ifrs-topic-reconciliation={mode === "reconciliation" ? true : undefined} className="mt-2 text-sm font-semibold">{mode === "reconciliation" ? ((standard === "IFRS 12" || standard === "IFRS 13") ? (ar ? "تحليل إفصاح أو قياس؛ لا قيد مستقل لهذه الحالة." : "Disclosure or measurement working; no separate journal for this case.") : (standard === "IFRS 9" || standard === "IAS 32" || standard === "IAS 12" || standard === "IAS 36" || standard === "IAS 38" || standard === "IAS 2" || standard === "IAS 28" || standard === "IFRS 11" || standard === "IAS 27" || standard === "IAS 37" || standard === "IAS 40" || standard === "IAS 19" || standard === "IFRS 2" || standard === "IAS 21" || standard === "IAS 20" || standard === "IFRS 18" || standard === "IAS 8" || standard === "IAS 33" || standard === "IFRS 5" || standard === "IAS 10" || standard === "IAS 24" || standard === "IFRS 8" || standard === "IFRS 19" || standard === "IAS 41" || standard === "IFRS 6" || standard === "IFRS 7" || standard === "IAS 7" || standard === "IAS 1" || standard === "IFRS 1" || standard === "IAS 26" || standard === "IAS 29" || standard === "IFRS 14" || standard === "IFRS 17" || standard === "IFRS 20" || standard === "IAS 34") ? (ar ? "حساب أو تحليل تصنيفي؛ لا قيد مستقل لهذه الحالة." : "Working or classification analysis; no separate journal for this case.") : (ar ? "ورقة حساب أو قائمة مجمعة؛ لا قيد مستقل لهذه المصالحة." : "Working or consolidated statement; no separate journal for this reconciliation.")) : (ar ? "لا قيد محاسبي إضافي في هذه الحالة." : "No additional journal entry is required in this case.")}</p>}
              {working && <div data-ias23-explain={ias23 ? true : undefined} data-ifrs-topic-explain={isTopic ? true : undefined} className="mt-3 rounded-lg border-s-4 border-[#A88765] bg-[#F5F1EB] p-3">
                <h5 className="font-bold text-[#634932]"><bdi>EXPLAIN</bdi> · {ar ? "لماذا هذه المعالجة؟" : "Why this treatment?"}</h5>
                <p className="mt-1 font-medium">{working.why[lang]}</p>
                {explanations.map((part, i) => <p key={i} className="mt-1">{part[lang]}</p>)}
                <p className="mt-1"><Refer value={item.ref} noUnderline /></p>
              </div>}
              {!working && <Refer value={item.ref} noUnderline />}
            </details>
          </article>;
        })}</div>
      </Panel>

      {lens && <aside data-ias16-exam-trap={ias16 ? true : undefined} data-ias23-exam-trap={ias23 ? true : undefined} data-ifrs-topic-trap={isTopic ? true : undefined} className="rounded-xl border border-[#A88765]/55 bg-[#F5F1EB] p-3 text-sm leading-6 text-[#463222]">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#634932] px-2 py-0.5 font-bold text-white">
          <TriangleAlert aria-hidden="true" className="size-4" /> {ar ? "فخ امتحاني" : "Exam trap"}
        </span>
        <p className="mt-1">{lens.trap[lang]}</p>
      </aside>}
      <Panel title={ar ? "نقاط تستحق التذكّر" : "Key takeaways"} Icon={Lightbulb}>
        <ul className="list-disc space-y-1 ps-5">{sheet.takeaways.map(value => <li key={value.en}>{value[lang]}</li>)}</ul>
      </Panel>
    </section>
  );
}
