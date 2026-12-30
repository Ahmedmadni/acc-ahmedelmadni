import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookMarked,
  BookOpenText,
  Calculator,
  CircleHelp,
  ArrowDown,
  SlidersHorizontal,
  ExternalLink,
  Info,
  Lightbulb,
  Scale,
  Search,
  ShieldCheck,

} from "lucide-react";
import {
  IFRS_NAVIGATOR_URL,
  IFRS_STANDARDS,
  standardSlug,
  type StandardFamily,
  type StandardTopic,
} from "@/data/ifrs-standards";
import { DIPIFR_JUNE_2027_DOCUMENTS, DIPIFR_JUNE_2027_SYLLABUS, DIPIFR_JUNE_2027_VERIFIED, dipIfrJune2027Scope, dipIfrJune2027ExtraReason, type DipIfrExamScope } from "@/data/dipifr-june-2027-scope";
import { CmaDeferredTool } from "@/components/library/CmaDeferredTool";
const IfrsQuestionBank = lazy(() => import("@/components/library/IfrsQuestionBank").then(m => ({ default: m.IfrsQuestionBank })));
import { IFRS_LOCAL_QUESTION_COUNTS, IFRS_LOCAL_QUESTION_TOTAL } from "@/data/ifrs-question-metadata";
import { IFRSQUIZ_EXTERNAL_TOTAL, IFRSQUIZ_EXTERNAL_STANDARDS } from "@/data/ifrsquiz-public-catalogue";
import { IFRS_COMPANION_MODULES } from "@/data/ifrs-companion-foundations";
import { DipIfrStart } from "@/components/library/DipIfrResources";
import { DipIfrStudyProgress } from "@/components/library/DipIfrStudyProgress";
import { useLibLang } from "@/routes/library";

export const Route = createFileRoute("/library/standards")({
  head: () => {
    const url = "https://ahmedelmadni.com/library/standards";
    return {
      meta: [
        { title: "IFRS & IAS Standards — Arabic-first Study Library | Ahmed Elmadani" },
        {
          name: "description",
          content:
            "Study IFRS and IAS standards in Arabic by default, with complete English learning views, worked examples and a bilingual exam question bank.",
        },
        { property: "og:title", content: "IFRS & IAS Standards — Study Library" },
        {
          property: "og:description",
          content: "Arabic-first IFRS and IAS learning guides with practical cases, reference materials and exam practice.",
        },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "IFRS & IAS Standards Study Library",
            url,
            inLanguage: ["ar-SA", "en"],
            description:
              "Arabic-first IFRS and IAS guides, interactive questions and applied examples with English available on demand.",
            author: {
              "@type": "Person",
              name: "Ahmed Elmadani",
            },
            isPartOf: { "@id": "https://ahmedelmadni.com/#website" },
          }),
        },
      ],
    };
  },
  component: StandardsPage,
});

const TOPIC_LABELS: Record<StandardTopic, { ar: string; en: string }> = {
  presentation: { ar: "العرض والتقارير", en: "Presentation & reporting" },
  "financial-instruments": { ar: "الأدوات المالية", en: "Financial instruments" },
  "group-reporting": { ar: "المجموعات والاستثمارات", en: "Groups & investments" },
  revenue: { ar: "الإيرادات", en: "Revenue" },
  assets: { ar: "الأصول والقياس", en: "Assets & measurement" },
  "tax-benefits": { ar: "الضرائب والمنافع", en: "Tax & benefits" },
  industry: { ar: "معايير قطاعية", en: "Industry standards" },
  other: { ar: "موضوعات أخرى", en: "Other topics" },
};

const TOOL_LABELS: Record<string, { ar: string; en: string }> = {
  loan: { ar: "جدول إطفاء قرض", en: "Loan amortization" },
  bond: { ar: "تسعير السندات", en: "Bond pricing" },
  dcf: { ar: "تحليل DCF", en: "DCF analysis" },
  lease: { ar: "حاسبة التزام الإيجار IFRS 16", en: "IFRS 16 lease calculator" },
  "financial-statements": {
    ar: "معدّ القوائم المالية",
    en: "Financial statements builder",
  },
  "goodwill-impairment": {
    ar: "اختبار انخفاض قيمة الشهرة",
    en: "Goodwill impairment test",
  },
  "inventory-nrv": {
    ar: "تقييم المخزون والتكلفة / NRV",
    en: "Inventory cost / NRV",
  },
};

const RESEARCH_SOURCES = [
  {
    name: "IFRS Foundation",
    url: IFRS_NAVIGATOR_URL,
    ar: "المصدر الرسمي للمعايير. نربط إليه للتحقق من النصوص والتحديثات ولا نعيد نشر النص الكامل للمعايير.",
    en: "Official standards source. We link to it for authoritative wording and updates rather than republishing full standard text.",
  },
  {
    name: "IFRSQuiz — بنك خارجي",
    url: "https://ifrsquiz.com/",
    ar: `${IFRSQUIZ_EXTERNAL_TOTAL} سؤالًا معلنًا في ${IFRSQUIZ_EXTERNAL_STANDARDS} معيارًا في الموقع الأصلي. هذه الأسئلة ليست مضافة إلى بنك موقعنا بعد؛ زر المصدر للتدرب عليها خارجيًا.`,
    en: `${IFRSQUIZ_EXTERNAL_TOTAL} publicly listed questions across ${IFRSQUIZ_EXTERNAL_STANDARDS} standards. These questions are NOT yet imported into our local bank. Open the external source to practice.`,
  },
  {
    name: "IFRS Skill — MIT",
    url: "https://github.com/ramyatrouny/ifrs-skill",
    ar: "مرجع مفتوح المصدر للشروح والإجراءات والأمثلة؛ أضفنا روابط ومراجعات مفاهيمية وتمارين مستقلة إلى صفحات المعايير، مع الحفاظ على نسب المحتوى إلى مصدره.",
    en: "Open-source guidance and workflows. Standard pages include cited resources and separately authored study demonstrations.",
  },
  {
    name: "Systemorph IFRS 17 Calculation Engine",
    url: "https://github.com/Systemorph/IFRS17CalculationEngine",
    ar: "مستودع متخصص لحسابات عقود التأمين والقيمة الحالية؛ أضفنا مثالًا حسابيًا مستقلًا في صفحة IFRS 17 دون نسخ محركه أو افتراض تشغيله محليًا.",
    en: "Insurance valuation and present-value repository. Our IFRS 17 page includes an independent teaching example; the external engine is not run here.",
  },
];

type FamilyFilter = "all" | StandardFamily;

function StandardsPage() {
  const lang = useLibLang();
  const [section, setSection] = useState<"articles" | "questions">("articles");
  const [questionStandardCode, setQuestionStandardCode] = useState("IAS 2");
  const [family, setFamily] = useState<FamilyFilter>("all");
  const [topic, setTopic] = useState<"all" | StandardTopic>("all");
  const [query, setQuery] = useState("");
  const [examScope, setExamScope] = useState<DipIfrExamScope>("exam");
  const scopeCounts = useMemo(() => ({exam: IFRS_STANDARDS.filter(s => dipIfrJune2027Scope(s.code) === "exam").length, extra: IFRS_STANDARDS.filter(s => dipIfrJune2027Scope(s.code) === "extra").length}), []);

  const highlighted = IFRS_STANDARDS.filter((standard) => standard.highlight && dipIfrJune2027Scope(standard.code) === examScope);

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase(lang === "ar" ? "ar" : "en");
    const codeTerm = term.replace(/[\s-]+/g, "").replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));

    return IFRS_STANDARDS.filter((standard) => {
      if (dipIfrJune2027Scope(standard.code) !== examScope) return false;
      if (family !== "all" && standard.family !== family) return false;
      if (topic !== "all" && standard.topic !== topic) return false;
      if (!term) return true;

      const searchable = [
        standard.code,
        standard.titleAr,
        standard.titleEn,
        standard.summaryAr,
        standard.summaryEn,
        TOPIC_LABELS[standard.topic].ar,
        TOPIC_LABELS[standard.topic].en,
        ...(standard.searchTerms ?? []),
      ]
        .join(" ")
        .toLocaleLowerCase(lang === "ar" ? "ar" : "en");

      return searchable.includes(term) || (codeTerm.length > 0 && standard.code.toLowerCase().replace(/\s+/g, "").includes(codeTerm));
    }).sort((a, b) => a.family.localeCompare(b.family) || Number(a.code.split(" ")[1]) - Number(b.code.split(" ")[1]));
  }, [examScope, family, lang, query, topic]);

  const totals = useMemo(
    () => ({
      all: IFRS_STANDARDS.length,
      ifrs: IFRS_STANDARDS.filter((standard) => standard.family === "IFRS").length,
      ias: IFRS_STANDARDS.filter((standard) => standard.family === "IAS").length,
      questions: IFRS_LOCAL_QUESTION_TOTAL,
    }),
    [],
  );

  function openQuestions(code: string) {
    setQuestionStandardCode(code);
    setSection("questions");
  }

  useEffect(() => {
    if (section !== "questions") return;
    const target = document.getElementById("ifrs-question-bank");
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [section, questionStandardCode]);

  return (
    <main data-standards-library lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="accounting-library-no-underlines relative overflow-hidden py-6 sm:py-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(168,135,101,0.16),transparent_62%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12">
        <section aria-labelledby="dipifr-library-title" className="mx-auto max-w-6xl space-y-4">
          <header className="overflow-hidden rounded-3xl border border-[#A88765]/40 bg-[#1C1B19] p-5 shadow-xl shadow-black/10 sm:p-7 lg:p-8">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#d6b38f]">
              <Scale aria-hidden="true" className="size-4 shrink-0" />
              <bdi>DipIFR · IFRS / IAS</bdi>
            </div>
            <h1 id="dipifr-library-title" className="max-w-4xl font-display text-3xl font-black leading-tight text-[#FCFBF9] sm:text-4xl lg:text-5xl">
              {lang === "ar" ? "مكتبة معايير التقرير المالي الدولية" : "IFRS Accounting Standards Study Library"}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#D8D1C8] sm:text-base">
              {lang === "ar" ? "افهم المعيار، طبّقه على حالة، واختبر نفسك. شروح وتمارين أصلية تُراجع بجوار المصادر الرسمية." : "Understand a standard, apply it to a case, and test yourself. Use original study notes and practice alongside official sources."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="#dipifr-exam-scope" onClick={(event) => { if (section === "questions") { event.preventDefault(); setSection("articles"); window.requestAnimationFrame(() => document.getElementById("dipifr-exam-scope")?.scrollIntoView({ block: "start" })); } }} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#c9a986] px-4 font-bold text-[#1C1B19] no-underline focus-visible:outline focus-visible:outline-2">
                <ArrowDown aria-hidden="true" className="size-4 shrink-0" />{lang === "ar" ? "تصفح المعايير" : "Browse standards"}
              </a>
              <a href="#dipifr-start" className="inline-flex min-h-11 max-w-full items-center rounded-xl bg-[#F5F1EB] px-4 font-bold text-[#1C1B19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                {lang === "ar" ? "ابدأ مسار DipIFR" : "Start the DipIFR path"}
              </a>
              <Link to="/library/glossary" className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl border border-[#A88765]/55 px-4 font-bold text-[#F5F1EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                <BookMarked aria-hidden="true" className="size-4 shrink-0 text-[#d6b38f]" />
                {lang === "ar" ? "فهرس المصطلحات" : "Terminology Index"}
              </Link>
            </div>
          <div data-standards-library-stats className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { value: totals.all, ar: "إجمالي المعايير", en: "All standards" },
              { value: totals.ifrs, ar: "معايير IFRS", en: "IFRS standards" },
              { value: totals.ias, ar: "معايير IAS", en: "IAS standards" },
              { value: totals.questions, ar: "أسئلة البنك الأساسي", en: "Built-in questions" },
            ].map(item => <div key={item.en} className="min-w-0 rounded-2xl border border-[#A88765]/25 bg-white/[0.04] px-3 py-3 sm:px-4">
              <bdi className="block font-display text-2xl font-black tabular-nums text-[#e5c39c] sm:text-3xl">{item.value}</bdi>
              <span className="mt-1 block text-xs font-semibold leading-5 text-[#D8D1C8]">{lang === "ar" ? item.ar : item.en}</span>
            </div>)}
          </div>
          </header>
        </section>

        <nav
          className="mx-auto mt-4 grid max-w-6xl grid-cols-1 gap-2 rounded-2xl border border-[#A88765]/25 bg-[#1C1B19] p-2 sm:grid-cols-3"
          aria-label={lang === "ar" ? "أقسام معايير IFRS" : "IFRS standards sections"}
        >
          <button
            type="button"
            onClick={() => setSection("articles")}
            aria-pressed={section === "articles"}
            className={`inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-extrabold transition ${
              section === "articles"
                ? "bg-[#F5F1EB] text-[#1C1B19] shadow-lg"
                : "text-[#AFA69D] hover:bg-white/[0.04] hover:text-[#FCFBF9]"
            }`}
          >
            <BookOpenText className="size-4" />
            {lang === "ar" ? "شرح المعايير بالتفصيل" : "Detailed Standard Guides"}
          </button>
          <button
            type="button"
            onClick={() => setSection("questions")}
            aria-pressed={section === "questions"}
            className={`inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-extrabold transition ${
              section === "questions"
                ? "bg-[#F5F1EB] text-[#1C1B19] shadow-lg"
                : "text-[#AFA69D] hover:bg-white/[0.04] hover:text-[#FCFBF9]"
            }`}
          >
            <CircleHelp className="size-4" />
            {lang === "ar" ? "بنك الأسئلة والاختبارات" : "Question Bank & Quizzes"}
          </button>
          <Link to="/library/glossary" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-extrabold text-[#e5c39c] hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2">
            <BookMarked aria-hidden="true" className="size-4" />
            {lang === "ar" ? "فهرس المصطلحات" : "IFRS Terminology Index"}
          </Link>
        </nav>

        {section === "articles" ? (
          <>
            <section id="dipifr-exam-scope" data-dipifr-exam-scope={examScope} className="mx-auto mt-4 max-w-6xl scroll-mt-28 rounded-3xl border border-[#A88765]/35 bg-[#1C1B19] p-4 sm:p-6" aria-labelledby="dipifr-exam-scope-title">
              <h2 id="dipifr-exam-scope-title" className="font-display text-xl font-extrabold text-[#FCFBF9] sm:text-2xl">{lang === "ar" ? "نطاق امتحان DipIFR — يونيو 2027" : "DipIFR exam scope — June 2027"}</h2>
              <div role="group" aria-label={lang === "ar" ? "تبويبات نطاق المنهج" : "Syllabus scope tabs"} className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(["exam", "extra"] as const).map(scope => <button key={scope} type="button" data-dipifr-scope-tab={scope} aria-pressed={examScope === scope} aria-controls="ifrs-scope-results" onClick={() => {setExamScope(scope); setFamily("all"); setTopic("all"); setQuery("");}} className={`flex min-h-12 min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-start text-sm font-extrabold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${examScope === scope ? "border-[#A88765] bg-[#F5F1EB] text-[#1C1B19]" : "border-[#A88765]/35 text-[#D8D1C8] hover:border-[#A88765]"}`}>
                  <span>{scope === "exam" ? (lang === "ar" ? "المعايير المقررة — يونيو 2027" : "Exam standards — June 2027") : (lang === "ar" ? "خارج قائمة الامتحان — مراجع إضافية" : "Outside the exam list — additional references")}</span>
                  <bdi data-dipifr-scope-count={scope} className="rounded-xl border border-[#A88765]/55 px-3 py-1 text-xl font-black tabular-nums">{scopeCounts[scope]}</bdi>
                </button>)}
              </div>
              <p className="mt-3 text-sm leading-7 text-[#D8D1C8]">{examScope === "exam" ? (lang === "ar" ? "هذه المعايير مدرجة صراحة في وثائق ACCA لهذه الدورة. راجع دليل الدراسة لمعرفة حدود كل موضوع؛ الإدراج لا يعني أن كل فقرة مطلوبة." : "These standards are explicitly listed by ACCA for this sitting. Check the study guide for each topic’s limits; listing does not mean every paragraph is examinable.") : (lang === "ar" ? "ليست هذه المعايير مدرجة كمعايير مستقلة في قائمة الدورة. احتفظنا بالشروح والأسئلة للمرجعية والتوسع؛ قد ترد إحالات مرتبطة دون أن تكون دراسة المعيار كاملًا مطلوبة." : "These standards are not independently listed for this sitting. Their guides and questions remain available for reference and further study; related cross-references may still arise.")}</p>
              <p className="mt-2 text-xs leading-6 text-[#AFA69D]">{lang === "ar" ? "المصدر: دورة ديسمبر 2026 / يونيو 2027؛ تاريخ قطع الوثائق 31 أغسطس 2025، والتحقق في" : "Source: December 2026 / June 2027 sitting; examinable-document cutoff 31 August 2025, verified"} <bdi>{DIPIFR_JUNE_2027_VERIFIED}</bdi>.</p>
              <p className="mt-2 text-xs leading-6 text-[#AFA69D]">{lang === "ar" ? "العدد خاص بالمعايير المرقمة الموجودة في هذه المكتبة، لا بالمنهج كله؛ موضوعات IFRS للمنشآت الصغيرة والمتوسطة وIFRS S1 وS2 والإطار المفاهيمي والأخلاقيات مدرجة أيضًا في الوثائق الرسمية." : "The count covers numbered standards in this library, not the entire syllabus; IFRS for SMEs, IFRS S1/S2, the Conceptual Framework and ethics are also listed in the official documents."}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a href={DIPIFR_JUNE_2027_DOCUMENTS} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-[#A88765]/35 px-3 text-xs font-bold text-[#e5c39c] no-underline" target="_blank" rel="noreferrer">{lang === "ar" ? "قائمة ACCA الرسمية" : "Official ACCA examinable documents"}<ExternalLink className="size-3.5" aria-hidden="true" /></a>
                <a href={DIPIFR_JUNE_2027_SYLLABUS} className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-[#A88765]/35 px-3 text-xs font-bold text-[#e5c39c] no-underline" target="_blank" rel="noreferrer">{lang === "ar" ? "دليل المنهج وحدود الامتحان" : "Syllabus and exam boundaries"}<ExternalLink className="size-3.5" aria-hidden="true" /></a>
              </div>
            </section>
            <section id="ifrs-scope-results" data-dipifr-scope-results={examScope} className="mx-auto mt-4 max-w-6xl scroll-mt-24">
              <div className="rounded-3xl border border-[#A88765]/30 bg-[#1C1B19] p-4 sm:p-5">
                <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-black text-[#FCFBF9]"><SlidersHorizontal aria-hidden="true" className="size-5 text-[#e5c39c]" />{lang === "ar" ? "استكشف المعايير" : "Explore standards"}</h2>
                <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
                  <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-[#8F877F] rtl:right-4 ltr:left-4" />
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder={
                        lang === "ar"
                          ? "ابحث: IFRS 9، الإيجار، الإيراد، المخزون..."
                          : "Search: IFRS 9, leases, revenue, inventory..."
                      }
                      className="w-full rounded-2xl border border-[#A88765]/25 bg-[#151412] py-3 text-sm text-[#FCFBF9] outline-none transition focus:border-[#A88765]/70 rtl:pr-11 rtl:pl-4 ltr:pl-11 ltr:pr-4"
                      aria-label={lang === "ar" ? "البحث في المعايير" : "Search standards"}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(["all", "IFRS", "IAS"] as const).map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setFamily(item)}
                        aria-pressed={family === item}
                        className={`min-h-11 rounded-lg border px-4 py-2 text-xs font-extrabold transition ${
                          family === item
                            ? "border-[#A88765] bg-[#A88765]/15 text-[#d2b390]"
                            : "border-[#A88765]/20 text-[#9E958D] hover:border-[#A88765]/45 hover:text-[#c9a986]"
                        }`}
                      >
                        {item === "all" ? (lang === "ar" ? "الكل" : "All") : item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-[#A88765]/15 pt-4">
                  <button
                    type="button"
                    onClick={() => setTopic("all")}
                    aria-pressed={topic === "all"}
                    className={`min-h-11 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                      topic === "all"
                        ? "border-[#A88765] bg-[#A88765]/15 text-[#d2b390]"
                        : "border-[#A88765]/15 text-[#8F877F] hover:text-[#c9a986]"
                    }`}
                  >
                    {lang === "ar" ? "كل الموضوعات" : "All topics"}
                  </button>
                  {(Object.keys(TOPIC_LABELS) as StandardTopic[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTopic(key)}
                      aria-pressed={topic === key}
                      className={`min-h-11 rounded-lg border px-3 py-2 text-xs font-bold transition ${
                        topic === key
                          ? "border-[#A88765] bg-[#A88765]/15 text-[#d2b390]"
                          : "border-[#A88765]/15 text-[#8F877F] hover:text-[#c9a986]"
                      }`}
                    >
                      {TOPIC_LABELS[key][lang]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p aria-live="polite" className="text-sm font-bold text-[#D8D1C8]">
                  {lang === "ar"
                    ? `${filtered.length} معيار مطابق`
                    : `${filtered.length} matching standards`}
                </p>
                {(query || family !== "all" || topic !== "all") && <button type="button" onClick={() => { setQuery(""); setFamily("all"); setTopic("all"); }} className="min-h-10 rounded-lg border border-[#A88765]/45 px-3 text-xs font-bold text-[#e5c39c]">{lang === "ar" ? "إعادة ضبط البحث والتصفية" : "Reset search and filters"}</button>}
                <a
                  href={IFRS_NAVIGATOR_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c9a986] hover:text-[#E4C9A8]"
                >
                  {lang === "ar" ? "متصفح IFRS الرسمي" : "Official IFRS Navigator"}
                  <ExternalLink className="size-3.5" />
                </a>
              </div>

              {filtered.length === 0 ? (
                <div className="mt-5 rounded-3xl border border-[#A88765]/20 bg-[#F5F1EB] p-10 text-center">
                  <Search className="mx-auto size-9 text-[#7c6045]/60" />
                  <p className="mt-3 text-sm font-bold text-[#6B6259]">
                    {lang === "ar"
                      ? "لا توجد معايير مطابقة. جرّب رقم المعيار أو موضوعًا آخر."
                      : "No matching standards. Try a standard number or another topic."}
                  </p>
                </div>
              ) : (
                <div className="mt-4 grid items-stretch gap-3 sm:gap-4 lg:grid-cols-2">
                  {filtered.map((standard) => {
                    const questionCount = IFRS_LOCAL_QUESTION_COUNTS[standard.code] ?? 0;

                    return (
                      <article
                        key={standard.code}
                        data-dipifr-standard-code={standard.code}
                        data-dipifr-standard-scope={examScope}
                        className="group relative flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#A88765]/35 bg-[#FCFBF9] p-4 text-[#1C1B19] shadow-sm transition hover:border-[#A88765] hover:shadow-lg sm:p-5"
                      >
                        <Link
                          to="/library/standards/$standardSlug"
                          params={{ standardSlug: standardSlug(standard.code) }}
                            hash="standard-guide"
                            hashScrollIntoView={false}
                          aria-label={
                            lang === "ar"
                              ? `فتح شرح ${standard.code}: ${standard.titleAr}`
                              : `Open ${standard.code}: ${standard.titleEn}`
                          }
                          className="absolute inset-0 z-0 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c6045] focus-visible:ring-offset-2"
                        />

                        <div className="pointer-events-none relative z-10 flex flex-wrap items-start justify-between gap-3">
                          <div className="flex min-w-0 flex-wrap items-center gap-2">
                            <bdi className="shrink-0 rounded-xl bg-[#1C1B19] px-3 py-2 text-lg font-black tracking-tight text-[#e5c39c] sm:text-xl">
                              {standard.code}
                            </bdi>
                            <span className="rounded-full border border-[#A88765]/25 bg-[#A88765]/10 px-2.5 py-1 text-[10px] font-bold text-[#7c6045]">
                              {TOPIC_LABELS[standard.topic][lang]}
                            </span>
                            <span className="rounded-full border border-emerald-700/20 bg-emerald-50 px-2.5 py-1 text-[10px] font-black text-emerald-800">
                              {questionCount} {lang === "ar" ? "سؤال" : "questions"}
                            </span>
                          </div>
                          {standard.highlight && (
                            <span className="rounded-full bg-[#9C6B4F]/10 px-2.5 py-1 text-[10px] font-bold text-[#8A5236]">
                              {lang === "ar" ? "تغيير زمني مهم" : "Transition update"}
                            </span>
                          )}
                        </div>

                        <h3 className="pointer-events-none relative z-10 mt-3 font-display text-lg font-black leading-snug sm:text-xl">
                          {lang === "ar" ? standard.titleAr : standard.titleEn}
                        </h3>
                        <p className="pointer-events-none relative z-10 mt-2 flex-1 text-sm leading-7 text-[#6B6259]">
                          {lang === "ar" ? standard.summaryAr : standard.summaryEn}
                        </p>

                        {examScope === "extra" && <p data-dipifr-extra-reason className="pointer-events-none relative z-10 mt-3 rounded-xl bg-[#F5F1EB] p-3 text-xs font-semibold leading-6 text-[#634932]">{dipIfrJune2027ExtraReason(standard.code, lang)}</p>}
                        {(standard.statusAr || standard.statusEn) && (
                          <div className="pointer-events-none relative z-10 mt-4 flex items-start gap-2 rounded-2xl border border-[#A88765]/20 bg-[#F5F1EB] p-3 text-xs leading-5 text-[#6B6259]">
                            <Info className="mt-0.5 size-4 shrink-0 text-[#7c6045]" />
                            <span>{lang === "ar" ? standard.statusAr : standard.statusEn}</span>
                          </div>
                        )}

                        <div className="pointer-events-none relative z-10 mt-5 flex flex-wrap gap-2 border-t border-[#A88765]/20 pt-4">
                          <Link
                            to="/library/standards/$standardSlug"
                            params={{ standardSlug: standardSlug(standard.code) }}
                            hash="standard-guide"
                            hashScrollIntoView={false}
                            className="pointer-events-auto inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-lg bg-[#1C1B19] px-3 py-2 text-xs font-extrabold text-[#F5F1EB] transition hover:bg-[#3A332D]"
                          >
                            <BookOpenText className="size-3.5" />
                            {lang === "ar" ? "اقرأ الصفحة التعليمية" : "Read the learning guide"}
                          </Link>

                          <button
                            type="button"
                            onClick={() => openQuestions(standard.code)}
                            className="pointer-events-auto inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-lg bg-[#7c6045] px-3 py-2 text-xs font-extrabold text-white transition hover:bg-[#644b37]"
                          >
                            <CircleHelp className="size-3.5" />
                            {lang === "ar"
                              ? `حل ${questionCount} سؤال عن ${standard.code}`
                              : `Practice ${questionCount} ${standard.code} questions`}
                          </button>

                          <a
                            href={standard.officialUrl ?? IFRS_NAVIGATOR_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="pointer-events-auto inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-lg border border-[#A88765]/35 px-3 py-2 text-xs font-extrabold text-[#7c6045] transition hover:bg-[#A88765]/10"
                          >
                            <ExternalLink className="size-3.5" />
                            {lang === "ar" ? "المصدر الرسمي" : "Official source"}
                          </a>

                          {standard.toolIds?.map((toolId) => (
                            <a
                              key={toolId}
                              href={`/tools/${toolId}`}
                              className="pointer-events-auto inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-lg border border-[#7A7A4A]/35 bg-[#7A7A4A]/10 px-3 py-2 text-xs font-extrabold text-[#5F5F38] transition hover:bg-[#7A7A4A]/20"
                            >
                              <Calculator className="size-3.5" />
                              {TOOL_LABELS[toolId]?.[lang] ??
                                (lang === "ar" ? "أداة تطبيقية" : "Practical tool")}
                            </a>
                          ))}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="mx-auto mt-8 max-w-6xl" data-dipifr-scope-highlights={examScope}>
              <div className="mb-4 flex items-center gap-2">
                <Scale className="size-5 text-[#c9a986]" />
                <h3 className="font-display text-lg font-extrabold text-[#FCFBF9]">
                  {lang === "ar" ? "تغييرات مهمة أمامك" : "Key changes ahead"}
                </h3>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {highlighted.map((standard) => (
                  <Link
                    key={standard.code}
                    to="/library/standards/$standardSlug"
                    params={{ standardSlug: standardSlug(standard.code) }}
                            hash="standard-guide"
                            hashScrollIntoView={false}
                    className="rounded-3xl border border-[#A88765]/25 bg-[#F5F1EB] p-5 text-[#1C1B19]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-[#7c6045] px-3 py-1 text-xs font-black text-white">
                        {standard.code}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8A7766]">
                        {standard.family}
                      </span>
                    </div>
                    <h4 className="mt-4 font-display text-base font-extrabold leading-snug">
                      {lang === "ar" ? standard.titleAr : standard.titleEn}
                    </h4>
                    <p className="mt-3 text-xs leading-6 text-[#6B6259]">
                      {lang === "ar" ? standard.statusAr : standard.statusEn}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            <section id="companion-foundations" className="mx-auto mt-10 max-w-6xl">
              <div className="rounded-3xl border border-[#A88765]/25 bg-[#1C1B19] p-5 sm:p-7">
                <div className="mb-5 flex items-center gap-3">
                  <BookOpenText className="size-5 text-[#c9a986]" />
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#FCFBF9]">
                      {lang === "ar" ? "موضوعات مكملة خارج قائمة المعايير المحاسبية" : "Companion topics outside the Accounting Standards list"}
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-[#AFA69D]">
                      {lang === "ar"
                        ? "حوكمة المعايير والإطار المفاهيمي والاستدامة وIFRS للمنشآت الصغيرة والمتوسطة؛ لكل موضوع أسئلة تحليلية بإجابات مشروحة، دون إدراجه خطأً ضمن معايير IAS وIFRS الكاملة."
                        : "Standard-setting, the Conceptual Framework, sustainability and IFRS for SMEs, with explained open-response questions, without misclassifying them as full IAS/IFRS Accounting Standards."}
                    </p>
                  </div>
                </div>
                <div className="grid gap-3 lg:grid-cols-2">
                  {IFRS_COMPANION_MODULES.map((module) => (
                    <details key={module.id} className="group rounded-2xl border border-[#A88765]/20 bg-[#151412] p-4">
                      <summary className="cursor-pointer text-sm font-extrabold text-[#F5F1EB]">
                        {module.title[lang]}
                        <span className="ms-2 text-xs font-medium text-[#AFA69D]">
                          ({module.questions.length} {lang === "ar" ? "أسئلة مفتوحة" : "open questions"})
                        </span>
                      </summary>
                      <p className="mt-3 text-xs leading-6 text-[#AFA69D]">{module.note[lang]}</p>
                      <div className="mt-4 space-y-4">
                        {module.questions.map((question, index) => (
                          <article key={index} className="rounded-xl border border-[#A88765]/15 bg-[#1C1B19] p-4">
                            <h4 className="text-sm font-bold leading-7 text-[#E6D5BF]">{index + 1}. {question.prompt[lang]}</h4>
                            <p className="mt-2 text-xs leading-7 text-[#D8D1C8]">{question.answer[lang]}</p>
                          </article>
                        ))}
                      </div>
                      <a
                        href={module.referenceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#c9a986] no-underline"
                      >
                        {module.referenceLabel}
                        <ExternalLink className="size-3" />
                      </a>
                    </details>
                  ))}
                </div>
              </div>
            </section>

          </>
        ) : (
          <div id="ifrs-question-bank" tabIndex={-1} className="mt-8 scroll-mt-20 outline-none focus-visible:ring-2 focus-visible:ring-[#A88765]">
            <CmaDeferredTool lang={lang}><IfrsQuestionBank lang={lang} initialStandardCode={questionStandardCode} /></CmaDeferredTool>
          </div>
        )}

        <section aria-label={lang === "ar" ? "مسار الدراسة والمراجعة" : "Study and review path"} className="mx-auto mt-8 max-w-6xl space-y-4">
          <div data-dipifr-entry-board className="grid min-w-0 items-stretch gap-3 md:grid-cols-3">
            {[
              {
                id: "quick-start", Icon: BookOpenText, ar: "ابدأ بسرعة", en: "Quick start",
                textAr: "ابدأ بخريطة المنهج، ثم حدّد موعد جلسة مذاكرتك الأولى.",
                textEn: "Open the syllabus map, then choose your first study session.",
              },
              {
                id: "compare", Icon: Scale, ar: "قارن وطبّق", en: "Compare and apply",
                textAr: "IAS 16 يعالج الأصل ذاته؛ IAS 23 يحدّد متى تدخل تكاليف الاقتراض في تكلفة أصل مؤهل.",
                textEn: "IAS 16 addresses the asset itself; IAS 23 determines when borrowing costs enter a qualifying asset’s cost.",
              },
              {
                id: "key-takeaways", Icon: Lightbulb, ar: "نقاط أساسية", en: "Key takeaways",
                textAr: "استخدم فهرس المصطلحات، وارجع لنص المعيار للتحقق. جرّب الأسئلة بعد قراءة الأمثلة.",
                textEn: "Use the terminology index and the standards for verification. Try the questions after reading the examples.",
              },
            ].map(({ id, Icon, ar, en, textAr, textEn }) => (
              <article key={id} id={`dipifr-entry-${id}`} className="min-w-0 overflow-hidden rounded-2xl border border-[#A88765]/35 bg-[#FCFBF9] text-[#1C1B19]">
                <h2 className="flex min-w-0 items-center gap-2 bg-[#1C1B19] px-4 py-3 font-bold text-[#F5F1EB]">
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-[#d6b38f]" />
                  {lang === "ar" ? ar : en}
                </h2>
                <div className="min-w-0 p-4 [overflow-wrap:anywhere]">
                  <p className="text-sm leading-6">{lang === "ar" ? textAr : textEn}</p>
                  <div className="mt-1 flex flex-wrap gap-x-3 text-sm font-semibold text-[#634932] [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:rounded [&_a]:no-underline [&_a]:hover:text-[#1C1B19] [&_a]:focus-visible:outline">
                    {id === "quick-start" ? (
                      <><a href="#dipifr-start">{lang === "ar" ? "خريطة المنهج" : "Syllabus map"}</a><a href="#dipifr-progress">{lang === "ar" ? "خطة المذاكرة" : "Study plan"}</a></>
                    ) : id === "compare" ? (
                      <><Link to="/library/standards/$standardSlug" params={{ standardSlug: "ias-16" }}>IAS 16</Link><Link to="/library/standards/$standardSlug" params={{ standardSlug: "ias-23" }}>IAS 23</Link></>
                    ) : (
                      <><Link to="/library/glossary">{lang === "ar" ? "فهرس المصطلحات" : "Terminology Index"}</Link><a href={IFRS_NAVIGATOR_URL}>{lang === "ar" ? "المراجع الرسمية" : "Official references"}</a></>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>


          <p className="flex items-start gap-2 px-2 text-xs leading-6 text-[#D8D1C8]">
            <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#d6b38f]" />
            {lang === "ar" ? "مادة تعليمية أصلية؛ نُحيل للنص الرسمي بدل إعادة نشر المعايير كاملة." : "Original study material; we link to authoritative wording instead of reproducing full standards."}
          </p>

        </section>
        <DipIfrStart lang={lang} />
        <DipIfrStudyProgress lang={lang} />

        <section className="mx-auto mt-12 max-w-6xl">
          <div className="rounded-[2rem] border border-[#A88765]/20 bg-[#1C1B19] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <BookOpenText className="mt-1 size-5 shrink-0 text-[#c9a986]" />
              <div>
                <h3 className="font-display text-xl font-black text-[#FCFBF9]">
                  {lang === "ar" ? "المصادر ومنهجية الاستخدام" : "Sources & usage methodology"}
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-7 text-[#AFA69D]">
                  {lang === "ar"
                    ? "الشرح والتمارين الموجودة داخل موقعنا مُعدّة بصورة مستقلة، وتُذكر المصادر الخارجية للتوثيق والتوسع. أعداد أسئلة IFRSQuiz خارجية ولم نضمها إلى بنكنا المحلي بعد."
                    : "The lessons and examples on this website are independently prepared and external sources are linked for verification or further study. IFRSQuiz counts describe third-party questions, not imported local items."}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {RESEARCH_SOURCES.map((source) => (
                <a
                  key={source.name}
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border border-[#A88765]/15 bg-[#151412] p-4 transition hover:border-[#A88765]/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-extrabold text-[#D8D1C8]">{source.name}</span>
                    <ArrowUpRight className="size-4 text-[#8F877F] transition group-hover:text-[#c9a986]" />
                  </div>
                  <p className="mt-2 text-xs leading-6 text-[#8F877F]">
                    {lang === "ar" ? source.ar : source.en}
                  </p>
                </a>
              ))}
            </div>

            <p className="mt-5 border-t border-[#A88765]/15 pt-5 text-[11px] leading-6 text-[#766F68]">
              {lang === "ar"
                ? "إعداد وصياغة الشرح: المحاسب أحمد المدني. هذه الموسوعة أداة تعليمية ومهنية مساعدة وليست إصدارًا رسميًا من IFRS Foundation، ولا تمثل رأيًا تدقيقيًا أو استشارة محاسبية لحالة بعينها. المراجع الخارجية للتحقق والتحديث فقط."
                : "Guide explanations authored by accountant Ahmed Elmadani. This reference is an educational and professional aid, not an official IFRS Foundation publication, audit opinion, or case-specific accounting advice. External references are used only for verification and updates."}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
