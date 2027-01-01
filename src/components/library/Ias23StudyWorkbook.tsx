import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, List } from "lucide-react";
import { Ias23MindMap, Ias23StudyCover, Ias23Blueprint, offsetIas23Anchor as offsetFragment } from "./Ias23LifecycleGuide";
import { Ias23QuickReview } from "./Ias23QuickReview";
import { Ias16HtmlCheatSheet } from "./Ias16HtmlCheatSheet";
import { Ias23ExamReview } from "./Ias23ExamReview";
import { ias23CoreSheets } from "./dipifr-ias23-core-sheets";
import { ias23EirSheet, ias23FxSheet, ias23ExcludedCostsSheet, ias23PostCapitalisationSheet } from "./dipifr-ias23-deep-dive";
import { ias23TimingSheet, ias23SpecialCasesSheet, ias23DisclosureSheet, ias23CapstoneSheet } from "./dipifr-ias23-late";

const sheets = [ias23CoreSheets[0], ias23ExcludedCostsSheet, ias23TimingSheet, ias23CoreSheets[1], ias23EirSheet, ias23FxSheet,
  ias23CoreSheets[2], ias23SpecialCasesSheet, ias23PostCapitalisationSheet, ias23DisclosureSheet, ias23CapstoneSheet] as const;
const jump = "inline-flex min-h-11 max-w-full items-center gap-2 rounded-lg px-2 text-sm font-semibold text-[#634932] no-underline hover:bg-[#F5F1EB] focus-visible:outline focus-visible:outline-2 [overflow-wrap:anywhere]";
const lifecycle = [
  { target: ias23CoreSheets[0].id, ar: "حدّد الأصل المؤهل", en: "Identify the qualifying asset" },
  { target: ias23TimingSheet.id, ar: "حدّد متى تبدأ وتعلّق وتوقف", en: "Determine when to start, suspend and stop" },
  { target: ias23CoreSheets[1].id, ar: "احسب ما يُرسمل", en: "Calculate what to capitalise" },
  { target: ias23PostCapitalisationSheet.id, ar: "عالِج الأصل بعد الرسملة", en: "Account for the asset after capitalisation" },
  { target: ias23DisclosureSheet.id, ar: "اعرض النتائج وأفصح عنها", en: "Present and disclose the result" },
] as const;

export function Ias23StudyWorkbook({ lang }: { lang: "ar" | "en" }) {
  const ar = lang === "ar";
  const PrevIcon = ar ? ArrowRight : ArrowLeft;
  const NextIcon = ar ? ArrowLeft : ArrowRight;
  const jumpTo = (id: string, side: "prev" | "next") => {
    const topic = sheets.find(sheet => sheet.id === id);
    const label = side === "prev" ? (ar ? "السابق" : "Previous") : (ar ? "التالي" : "Next");
    const title = topic?.title[lang] ?? (side === "prev" ? (ar ? "خريطة دورة الحياة" : "Life cycle map") : (ar ? "كيف تجاوب؟" : "How to answer"));
    const Icon = side === "prev" ? PrevIcon : NextIcon;
    return <a href={"#" + id} onClick={offsetFragment} {...(side === "prev" ? { "data-ias23-prev": true } : { "data-ias23-next": true })} className={jump + " border border-[#A88765]/40"}>
      <Icon aria-hidden="true" className="size-4 shrink-0" /><span>{label}: {title}</span>
    </a>;
  };

  return (
    <section id="ias23-workbook" tabIndex={-1} data-ias23-workbook lang={lang} dir={ar ? "rtl" : "ltr"}
      aria-labelledby="ias23-workbook-title" className="min-w-0 space-y-5 scroll-mt-28">
      <Ias23MindMap lang={lang} sheets={sheets} />
      <header className="rounded-2xl border border-[#A88765]/40 bg-[#1C1B19] p-4 text-[#F5F1EB] sm:p-5">
        <p className="text-sm font-bold text-[#d6b38f]"><bdi>IAS 23</bdi></p>
        <h2 id="ias23-workbook-title" className="mt-1 font-display text-2xl font-bold">
          {ar ? "أوراق مراجعة تكاليف الاقتراض" : "Borrowing costs worksheets"}
        </h2>
        <p className="mt-2 text-sm leading-7 text-[#D8D1C8]">
          {ar ? "من تحديد الأصل المؤهل إلى العرض والإفصاح، مع أمثلة محلولة وتدريب امتحاني." : "From identifying qualifying assets to presentation and disclosure, with worked examples and exam practice."}
        </p>
        <nav id="ias23-lifecycle" tabIndex={-1} data-ias23-lifecycle aria-labelledby="ias23-lifecycle-title"
          className="mt-4 scroll-mt-28 rounded-xl border border-[#A88765]/40 p-3">
          <h3 id="ias23-lifecycle-title" className="text-base font-bold">{ar ? "خريطة دورة الحياة" : "Life cycle map"}</h3>
          <ol className="mt-2 grid min-w-0 gap-2 lg:grid-cols-3">
            {lifecycle.map((phase, index) => <li key={phase.target} className="min-w-0">
              <a href={"#" + phase.target} onClick={offsetFragment} className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg bg-[#F5F1EB] px-3 py-2 text-sm font-bold text-[#1C1B19] hover:bg-[#EADAC9] [overflow-wrap:anywhere]">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#634932] text-xs text-white" aria-hidden="true">{index + 1}</span>
                {phase[lang]}
              </a>
            </li>)}
          </ol>
        </nav>
        <a href="#ias23-exam-review" onClick={offsetFragment}
          className="mt-3 inline-flex min-h-11 items-center rounded-lg border border-[#A88765]/55 px-3 text-sm font-bold text-[#F5F1EB] hover:bg-white/10">
          {ar ? "كيف تجاوب؟ وتدريب الامتحان" : "How to answer and exam practice"}
        </a>
      </header>

      <Ias23StudyCover lang={lang} />
      <Ias23Blueprint lang={lang} />


      {sheets.map((sheet, index) => <div key={sheet.id} className="min-w-0 space-y-3">
        <Ias16HtmlCheatSheet sheet={sheet} lang={lang} standard="IAS 23" />
        <nav data-ias23-sheet-pagination aria-label={ar ? `التنقل: ${sheet.title.ar}` : `Navigate: ${sheet.title.en}`}
          className="grid min-w-0 gap-2 rounded-2xl border border-[#A88765]/40 bg-[#FCFBF9] p-3 sm:grid-cols-2">
          {jumpTo(sheets[index - 1]?.id ?? "ias23-lifecycle", "prev")}
          {jumpTo(sheets[index + 1]?.id ?? "ias23-exam-review", "next")}
        </nav>
      </div>)}
      <Ias23ExamReview lang={lang} />
      <Ias23QuickReview lang={lang} />
      <nav aria-label={ar ? "تطبيقات ومصطلحات IAS 23" : "IAS 23 practice and terms"}
        className="flex min-w-0 flex-wrap gap-2 rounded-2xl border border-[#A88765]/40 bg-[#FCFBF9] p-4 text-[#1C1B19]">
        <a href="#ias23-capitalisation-practice" onClick={offsetFragment} className={jump}>{ar ? "تمرين الرسملة التفاعلي" : "Interactive capitalisation practice"}</a>
        <a href="#ias16-ias23-capstone" onClick={offsetFragment} className={jump}>{ar ? "الحالة المشتركة لـ IAS 16 وIAS 23" : "Joint IAS 16 and IAS 23 case"}</a>
        <Link to="/library/glossary" search={{ standard: "ias-23" }} className={jump}>
          <List aria-hidden="true" className="size-4 shrink-0" />
          {ar ? "فهرس المصطلحات" : "Terminology Index"}
        </Link>
      </nav>
    </section>
  );
}
