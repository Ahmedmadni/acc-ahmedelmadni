import { DipIfrWrittenPractice } from "./DipIfrWrittenPractice";
import { ias16WrittenPractice } from "./ias16-written-practice";
import { Ias16HtmlCheatSheet } from "./Ias16HtmlCheatSheet";
import { ias16CostModelSheet } from "./dipifr-ias16-cost-model";
import { ias16RevaluationSheet } from "./dipifr-ias16-revaluation";
import {
  ias16RecognitionSheet,
  ias16SubsequentCostsSheet,
  ias16InitialMeasurementSheet,
} from "./dipifr-ias16-early";
import { ias16FinalSheets } from "./dipifr-ias16-final-sheets";

const introduction = [ias16RecognitionSheet, ias16SubsequentCostsSheet, ias16InitialMeasurementSheet] as const;
const models = [ias16CostModelSheet, ias16RevaluationSheet] as const;
const all = [...introduction, ...models, ...ias16FinalSheets] as const;
const link = "inline-flex min-h-11 max-w-full items-center rounded-lg border border-[#A88765]/55 px-3 text-sm font-bold text-[#634932] underline underline-offset-4 focus-visible:outline focus-visible:outline-2";

export function Ias16StudyWorkbook({ lang }: { lang: "ar" | "en" }) {
  const ar = lang === "ar";
  return (
    <section id="ias16-workbook" tabIndex={-1} data-ias16-workbook lang={lang} dir={ar ? "rtl" : "ltr"}
      aria-labelledby="ias16-workbook-title" className="min-w-0 space-y-5 scroll-mt-28">
      <header className="rounded-2xl border border-[#A88765]/40 bg-[#1C1B19] p-4 text-[#F5F1EB] sm:p-5">
        <p className="text-sm font-bold text-[#d6b38f]"><bdi>IAS 16</bdi></p>
        <h2 id="ias16-workbook-title" className="mt-1 font-display text-2xl font-bold">
          {ar ? "أوراق مراجعة العقارات والآلات والمعدات" : "Property, plant and equipment worksheets"}
        </h2>
        <p className="mt-2 text-sm leading-7 text-[#D8D1C8]">
          {ar ? "تسع أوراق مرتبة من الاعتراف حتى العرض والإفصاح. ابدأ بالترتيب أو انتقل إلى الموضوع المطلوب." : "Nine worksheets from recognition through presentation and disclosure. Follow the sequence or jump to a topic."}
        </p>
        <a href={"#" + introduction[0].id} className="mt-2 inline-flex min-h-11 items-center rounded-lg bg-[#F5F1EB] px-3 text-sm font-bold text-[#1C1B19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
          {ar ? "ابدأ بالنطاق والاعتراف" : "Start with scope and recognition"}
        </a>
        <a href="#ias16-written-exam" className="ms-2 mt-2 inline-flex min-h-11 max-w-full items-center rounded-lg border border-[#A88765]/70 px-3 text-sm font-bold text-[#F5F1EB] hover:bg-[#634932] focus-visible:outline focus-visible:outline-2 [overflow-wrap:anywhere]">
          {ar ? "كيف تجاوب في الامتحان؟" : "How to answer in the exam"}
        </a>
      </header>

      <details data-ias16-workbook-contents className="rounded-2xl border border-[#A88765]/40 bg-[#FCFBF9] text-[#1C1B19]">
        <summary className="min-h-11 cursor-pointer rounded-2xl px-4 py-3 font-bold focus-visible:outline focus-visible:outline-2">
          {ar ? "فهرس الموضوعات التسعة" : "All nine worksheet topics"}
        </summary>
        <nav data-ias16-workbook-nav aria-label={ar ? "فهرس أوراق IAS 16" : "IAS 16 worksheet contents"} className="px-4 pb-4">
          <ol className="grid min-w-0 gap-x-4 sm:grid-cols-2">
            {all.map(sheet => <li key={sheet.id} className="min-w-0">
              <a href={"#" + sheet.id} className="inline-flex min-h-11 max-w-full items-center rounded px-1 text-sm font-semibold text-[#634932] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 [overflow-wrap:anywhere]">{sheet.title[lang]}</a>
            </li>)}
          </ol>
        </nav>
      </details>

      {introduction.map(sheet => <Ias16HtmlCheatSheet key={sheet.id} sheet={sheet} lang={lang} />)}
      <section id="ias16-model-sheets" aria-labelledby="ias16-model-sheets-title" className="min-w-0 scroll-mt-28 space-y-4">
        <div className="rounded-2xl border border-[#A88765]/35 bg-[#FCFBF9] p-4 text-[#1C1B19]">
          <h3 id="ias16-model-sheets-title" className="font-display text-xl font-bold">
            {ar ? "القياس اللاحق: نموذجا التكلفة وإعادة التقييم" : "Subsequent measurement: cost and revaluation models"}
          </h3>
          <nav aria-label={ar ? "نماذج القياس اللاحق" : "Subsequent measurement models"} className="mt-2 flex min-w-0 flex-wrap gap-2">
            {models.map(sheet => <a key={sheet.id} href={"#" + sheet.id} className={link}>{sheet.title[lang]}</a>)}
          </nav>
        </div>
        {models.map(sheet => <Ias16HtmlCheatSheet key={sheet.id} sheet={sheet} lang={lang} />)}
      </section>
      {ias16FinalSheets.map(sheet => <Ias16HtmlCheatSheet key={sheet.id} sheet={sheet} lang={lang} />)}
      <DipIfrWrittenPractice id="ias16-written-exam" lang={lang} content={ias16WrittenPractice[lang]} />
    </section>
  );
}
