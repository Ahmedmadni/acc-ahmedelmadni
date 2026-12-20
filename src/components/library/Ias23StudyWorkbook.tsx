import { Link } from "@tanstack/react-router";
import { Ias16HtmlCheatSheet } from "./Ias16HtmlCheatSheet";
import { ias23CoreSheets } from "./dipifr-ias23-core-sheets";
import { ias23TimingSheet, ias23SpecialCasesSheet, ias23DisclosureSheet, ias23CapstoneSheet } from "./dipifr-ias23-late";

const sheets = [...ias23CoreSheets, ias23TimingSheet, ias23SpecialCasesSheet, ias23DisclosureSheet, ias23CapstoneSheet] as const;
const jump = "inline-flex min-h-11 max-w-full items-center rounded px-1 text-sm font-semibold text-[#634932] hover:bg-[#F5F1EB] focus-visible:outline focus-visible:outline-2 [overflow-wrap:anywhere]";

export function Ias23StudyWorkbook({ lang }: { lang: "ar" | "en" }) {
  const ar = lang === "ar";
  return (
    <section id="ias23-workbook" tabIndex={-1} data-ias23-workbook lang={lang} dir={ar ? "rtl" : "ltr"}
      aria-labelledby="ias23-workbook-title" className="min-w-0 space-y-5 scroll-mt-28">
      <header className="rounded-2xl border border-[#A88765]/40 bg-[#1C1B19] p-4 text-[#F5F1EB] sm:p-5">
        <p className="text-sm font-bold text-[#d6b38f]"><bdi>IAS 23</bdi></p>
        <h2 id="ias23-workbook-title" className="mt-1 font-display text-2xl font-bold">
          {ar ? "أوراق مراجعة تكاليف الاقتراض" : "Borrowing costs worksheets"}
        </h2>
        <p className="mt-2 text-sm leading-7 text-[#D8D1C8]">
          {ar ? "سبع أوراق من تحديد الأصل المؤهل حتى مثال شامل؛ ابدأ بالترتيب أو اختر موضوعًا للمراجعة." : "Seven worksheets from qualifying assets to a full worked example; follow the sequence or choose a topic."}
        </p>
        <a href={"#" + sheets[0].id} className="mt-2 inline-flex min-h-11 items-center rounded-lg bg-[#F5F1EB] px-3 text-sm font-bold text-[#1C1B19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
          {ar ? "ابدأ بالأصل المؤهل" : "Start with qualifying assets"}
        </a>
      </header>

      <details data-ias23-workbook-contents className="rounded-2xl border border-[#A88765]/40 bg-[#FCFBF9] text-[#1C1B19]">
        <summary className="min-h-11 cursor-pointer rounded-2xl px-4 py-3 font-bold focus-visible:outline focus-visible:outline-2">
          {ar ? "فهرس الموضوعات السبعة" : "All seven worksheet topics"}
        </summary>
        <nav data-ias23-workbook-nav aria-label={ar ? "فهرس أوراق IAS 23" : "IAS 23 worksheet contents"} className="px-4 pb-4">
          <ol className="grid min-w-0 gap-x-4 sm:grid-cols-2">
            {sheets.map(sheet => <li key={sheet.id} className="min-w-0"><a href={"#" + sheet.id} className={jump}>{sheet.title[lang]}</a></li>)}
          </ol>
        </nav>
      </details>

      {sheets.map(sheet => <Ias16HtmlCheatSheet key={sheet.id} sheet={sheet} lang={lang} standard="IAS 23" />)}
      <nav aria-label={ar ? "تطبيقات ومصطلحات IAS 23" : "IAS 23 practice and terms"}
        className="flex min-w-0 flex-wrap gap-2 rounded-2xl border border-[#A88765]/40 bg-[#FCFBF9] p-4 text-[#1C1B19]">
        <a href="#ias23-capitalisation-practice" className={jump}>{ar ? "تمرين الرسملة التفاعلي" : "Interactive capitalisation practice"}</a>
        <a href="#ias16-ias23-capstone" className={jump}>{ar ? "الحالة المشتركة لـ IAS 16 وIAS 23" : "Joint IAS 16 and IAS 23 case"}</a>
        <Link to="/library/glossary" search={{ standard: "ias-23" }} className={jump}>
          {ar ? "مصطلحات IAS 23 في المسرد المستقل" : "IAS 23 terms in the standalone glossary"}
        </Link>
      </nav>
    </section>
  );
}
