import { createFileRoute, Link, notFound, useLocation } from "@tanstack/react-router";
import { lazy, useEffect, useState } from "react";
import {
  ArrowUpLeft,
  BookOpenText,
  CheckCircle2,
  CircleHelp,
  ClipboardCheck,
  Database,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  LibraryBig,
  ListChecks,
  Lightbulb,
  ReceiptText,
  Scale,
  Target,
  TriangleAlert,
  Wrench,
} from "lucide-react";
import { CmaDeferredTool } from "@/components/library/CmaDeferredTool";
import { StudyLessonNavigation } from "@/components/library/StudyLessonNavigation";
const IfrsQuestionBank = lazy(() => import("@/components/library/IfrsQuestionBank").then(m => ({ default: m.IfrsQuestionBank })));
import { IfrsOpenPracticeCases } from "@/components/library/IfrsOpenPracticeCases";
import { IfrsExternalStudySources } from "@/components/library/IfrsExternalStudySources";
import { IfrsStandardCase } from "@/components/library/IfrsStandardCase";
import { Ias16InitialCostPractice } from "@/components/library/Ias16InitialCostPractice";
import { Ias16LifecyclePractice } from "@/components/library/Ias16LifecyclePractice";
import { IfrsIas23CapitalisationPractice } from "@/components/library/IfrsIas23CapitalisationPractice";
import { Ifrs15FiveStepPractice } from "@/components/library/Ifrs15FiveStepPractice";
import { IfrsPpeBorrowingCapstone } from "@/components/library/IfrsPpeBorrowingCapstone";
import { IfrsStandardStudyExpansion } from "@/components/library/IfrsStandardStudyExpansion";
import { getIfrsPracticeCases } from "@/data/ifrs-book2-practice-cases";
import { IFRS_NAVIGATOR_URL } from "@/data/ifrs-standards";
import { DipIfrStandardGlossaryLink, DipIfrStandardLesson } from "@/components/library/DipIfrStandardLesson";
import { DipIfrStandardCheatSheet } from "@/components/library/DipIfrStandardCheatSheet";
import { Ias16StudyWorkbook } from "@/components/library/Ias16StudyWorkbook";
import { Ias23StudyWorkbook } from "@/components/library/Ias23StudyWorkbook";
import { IfrsTopicWorkbook } from "@/components/library/IfrsTopicWorkbook";
import { useLibLang } from "@/routes/library";

export const Route = createFileRoute("/library/standards_/$standardSlug")({
  loader: async ({ params }) => {
    const { getStandardLearningPage } = await import("@/data/ifrs-standard-pages");
    const page = getStandardLearningPage(params.standardSlug);
    if (!page) throw notFound();
    return { page };
  },
  head: ({ loaderData }) => {
    const page = loaderData?.page;
    if (!page) return { meta: [{ title: "معيار IFRS / IAS — أحمد المدني" }] };
    const { standard } = page;
    const url = `https://ahmedelmadni.com${page.href}`;
    const title = `${standard.code}: ${standard.titleAr} | ${standard.titleEn} — أحمد المدني`;

    return {
      meta: [
        { title },
        { name: "description", content: standard.summaryEn },
        { property: "og:title", content: title },
        { property: "og:description", content: standard.summaryEn },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": ["Article", "LearningResource"],
                "@id": `${url}#guide`,
                headline: title,
                name: `${standard.code} — ${standard.titleEn}`,
                description: standard.summaryEn,
                url,
                inLanguage: ["ar-SA", "en"],
                learningResourceType: "Applied accounting study guide",
                educationalLevel: "Professional",
                citation: [
                  standard.officialUrl ?? IFRS_NAVIGATOR_URL,
                  ...page.sources.map((source) => source.url),
                ],
                keywords: [
                  standard.code,
                  standard.titleAr,
                  standard.titleEn,
                  "IFRS",
                  "IAS",
                  "قيود محاسبية",
                  "أمثلة عملية",
                ],
                author: {
                  "@type": "Person",
                  name: "Ahmed Elmadani",
                  url: "https://ahmedelmadni.com/",
                },
                isPartOf: {
                  "@type": "CollectionPage",
                  name: "IFRS & IAS Standards Study Library",
                  url: "https://ahmedelmadni.com/library/standards",
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "الرئيسية",
                    item: "https://ahmedelmadni.com/",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "المكتبة",
                    item: "https://ahmedelmadni.com/library",
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: "معايير IFRS وIAS",
                    item: "https://ahmedelmadni.com/library/standards",
                  },
                  { "@type": "ListItem", position: 4, name: standard.code, item: url },
                ],
              },
            ],
          }),
        },
      ],
    };
  },
  component: StandardLearningPage,
});

const SECTION_LINKS = [
  { id: "summary", ar: "الملخص", en: "Summary" },
  { id: "scope", ar: "الهدف والنطاق", en: "Scope" },
  { id: "accounting", ar: "الاعتراف والقياس", en: "Recognition" },
  { id: "presentation", ar: "العرض والإفصاح", en: "Presentation" },
  { id: "workflow", ar: "خطوات التطبيق", en: "Workflow" },
  { id: "pitfalls", ar: "الأخطاء الشائعة", en: "Common pitfalls" },
  { id: "expanded-study", ar: "شرح تفصيلي", en: "Detailed study" },
  { id: "techniques", ar: "الفنيات", en: "Techniques" },
  { id: "data", ar: "البيانات والعلاقات", en: "Data & relations" },
  { id: "example", ar: "المثال والقيود", en: "Example & entries" },
  { id: "checklist", ar: "قائمة المراجعة", en: "Checklist" },
  { id: "sources", ar: "المصادر", en: "Sources" },
  { id: "questions", ar: "الأسئلة", en: "Questions" },
] as const;

function ContentSection({
  id,
  title,
  body,
  items,
  icon: Icon,
}: {
  id: string;
  title: string;
  body: string;
  items?: string[];
  icon: typeof Target;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-3xl border border-[#A88765]/20 bg-[#FCFBF9] p-5 sm:p-7"
    >
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#A88765]/12 text-[#7c6045]">
          <Icon className="size-5" />
        </span>
        <h2 className="font-display text-xl font-black text-[#1C1B19] sm:text-2xl">{title}</h2>
      </div>
      <p className="mt-4 text-sm leading-8 text-[#625950] sm:text-base">{body}</p>
      {items && items.length > 0 && (
        <ul className="mt-4 grid gap-3">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-[#A88765]/15 bg-white p-4 text-sm leading-7 text-[#625950]"
            >
              <CheckCircle2 className="mt-1 size-4 shrink-0 text-[#7c6045]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// Only verified, existing study-note PDFs are listed. Never provide placeholders.
const STANDARD_MEMO_DOWNLOADS: Readonly<Partial<Record<string, string>>> = {
  "IAS 16": "https://drive.google.com/uc?id=1YmxS-SrxcpRtqCTnGbqD7uaIVMG_hzBP&export=download",
  "IAS 21": "https://drive.google.com/uc?id=1i40GG_Ai6OXxyA8hbK3xyaCc3XTbLj4I&export=download",
  "IAS 23": "https://drive.google.com/uc?id=1r7MAyUc4UhTKeeblrzFbbBnM4Y2ODEGG&export=download",
  "IAS 36": "https://drive.google.com/uc?id=1kq9IoGpQJJchTWCC4_VlYNexmB9v7d85&export=download",
  "IAS 37": "https://drive.google.com/uc?id=1EvCHwNKFpYP2J3--3wkUpIUl4AfRyaTe&export=download",
  "IAS 38": "https://drive.google.com/uc?id=1r59Z7e2Z7LkwX8ymnb3B2GCXC3ax0gmy&export=download",
  "IAS 40": "https://drive.google.com/uc?id=1UMJsKmlUMmkIjq6jgwo37iCHmDp0FR_z&export=download",
  "IAS 41": "https://drive.google.com/uc?id=16UuTfbt_jNXsXchsYaw-j800IF4VkhyM&export=download",
  "IFRS 6": "https://drive.google.com/uc?id=1PZQAErwfvuSuNcwoFkb9VcF1ESzTax37&export=download",
  "IAS 10": "https://drive.google.com/uc?id=1v_hU3IQCpJWRGN7w1b_yPglqNRUlihbo&export=download",
};

// Only supplied summary PDFs are listed; no placeholder links.
const STANDARD_SUMMARY_DOWNLOADS: Readonly<Partial<Record<string, string>>> = {
  "IAS 16": "https://drive.google.com/uc?id=1TEqzdCQebQMIq1R-Defhv0o1Xmos-s23&export=download",
  "IAS 21": "https://drive.google.com/uc?id=1GyasVbLmqMezKevMTfm1uIQmjtAWj19q&export=download",
  "IAS 23": "https://drive.google.com/uc?id=1LVq7H-1cJUsdI2yRyuQgmp8oNulO0l_Y&export=download",
  "IAS 36": "https://drive.google.com/uc?id=1_81TNlU1zYoMxtgO9L4aeF92C0zMaM6o&export=download",
  "IAS 37": "https://drive.google.com/uc?id=1puLva_MGjwzQkEilRqqBftvfKnnJGUMP&export=download",
  "IAS 38": "https://drive.google.com/uc?id=1ap0fBrL_j2-bLbeZ1uGjPxlW5K34stI2&export=download",
  "IAS 40": "https://drive.google.com/uc?id=1FrJ0FxC81DhlajQDP5QEnCbcO7gIn82Z&export=download",
  "IAS 41": "https://drive.google.com/uc?id=1wDoJW1ezODObpRAJE804ft4nptw89VZ7&export=download",
  "IFRS 6": "https://drive.google.com/uc?id=1oDA-uRVcbUNQGwGzBKQQuK7t5KzYZ1Fd&export=download",
  "IAS 10": "https://drive.google.com/uc?id=1jh2p2iC3J2bPh2LyVtp85o57FdzpAjec&export=download",
};

function StandardLearningPage() {
  const { page } = Route.useLoaderData();
  const lang = useLibLang();
  const { standard, guide, deepDive, referenceNotes } = page;
  const memoUrl = STANDARD_MEMO_DOWNLOADS[standard.code];
  const summaryUrl = STANDARD_SUMMARY_DOWNLOADS[standard.code];
  const practiceCases = getIfrsPracticeCases(standard.code);
  const lessonCode = standard.code === "IAS 16" || standard.code === "IAS 23" ? standard.code : undefined;
  const additionalSheetCode = standard.code === "IAS 37" || standard.code === "IAS 40" ? standard.code : undefined;
  const topicWorkbookCode = standard.code === "IFRS 15" || standard.code === "IFRS 16" || standard.code === "IFRS 3" || standard.code === "IFRS 10" || standard.code === "IFRS 9" || standard.code === "IAS 32" || standard.code === "IAS 12" || standard.code === "IAS 36" || standard.code === "IAS 38" || standard.code === "IAS 2" || standard.code === "IAS 28" || standard.code === "IFRS 11" || standard.code === "IAS 27" || standard.code === "IFRS 12" || standard.code === "IFRS 13" || standard.code === "IAS 37" || standard.code === "IAS 40" || standard.code === "IAS 19" || standard.code === "IFRS 2" || standard.code === "IAS 21" || standard.code === "IAS 20" || standard.code === "IFRS 18" || standard.code === "IAS 8" || standard.code === "IAS 33" || standard.code === "IFRS 5" || standard.code === "IAS 10" || standard.code === "IAS 24" || standard.code === "IFRS 8" || standard.code === "IFRS 19" || standard.code === "IAS 41" || standard.code === "IFRS 6" || standard.code === "IFRS 7" || standard.code === "IAS 7" || standard.code === "IAS 1" || standard.code === "IFRS 1" || standard.code === "IAS 26" || standard.code === "IAS 29" || standard.code === "IFRS 14" || standard.code === "IFRS 17" || standard.code === "IFRS 20" || standard.code === "IAS 34" ? standard.code : undefined;
  const sectionLinks = SECTION_LINKS.filter(item => (item.id !== "expanded-study" || page.studyExpansion) && (!lessonCode || item.id !== "pitfalls")).flatMap(item =>
    item.id === "example"
      ? [
          item,
          ...(standard.code === "IAS 16" ? [{ id: "ias16-initial-cost-practice", ar: "تمرين تكلفة الأصل", en: "Initial-cost practice" }] : []),
          ...(standard.code === "IAS 16" ? [{ id: "ias16-lifecycle-practice", ar: "تمرين الإهلاك والاستبعاد", en: "Depreciation and disposal practice" }] : []),
          ...(standard.code === "IAS 23" ? [{ id: "ias23-capitalisation-practice", ar: "تمرين رسملة الاقتراض", en: "Borrowing cost practice" }] : []),
          ...(standard.code === "IAS 23" ? [{ id: "ias16-ias23-capstone", ar: "حالة مشتركة: الأصل والاقتراض", en: "Integrated PPE and borrowing case" }] : []),
          ...(standard.code === "IFRS 15" ? [{ id: "ifrs15-five-step-practice", ar: "تمرين الخطوات الخمس", en: "Five-step practice" }] : []),
          ...(practiceCases.length ? [{ id: "practice-cases", ar: "حالات تدريبية", en: "Practice cases" }] : []),
        ]
      : lessonCode && item.id === "summary"
        ? [...(standard.code === "IAS 16" ? [{ id: "ias16-workbook", ar: "أوراق المراجعة التسع", en: "Nine review worksheets" }] : [{ id: "ias23-workbook", ar: "أوراق المراجعة", en: "Review worksheets" }, { id: "ias23-exam-review", ar: "تدريب الامتحان", en: "Exam practice" }, { id: "ias23-quick-review", ar: "المراجعة السريعة", en: "Quick review" }]), { id: "dipifr-standard-cheat-sheet", ar: "ورقة مراجعة المعيار", en: "Standard cheat sheet" }, { id: "dipifr-lesson-start", ar: "الأهداف وخريطة القرار", en: "Objectives and decision map" }, item]
        : lessonCode && item.id === "checklist"
          ? [SECTION_LINKS.find(link => link.id === "pitfalls")!, { id: "dipifr-lesson-review", ar: "الملخص والاستذكار", en: "Quick sheet and recall" }, { id: "dipifr-glossary", ar: "فهرس المصطلحات", en: "Terminology Index" }, item]
          : additionalSheetCode && item.id === "summary"
            ? [...(topicWorkbookCode ? [{ id: "ifrs-topic-workbook", ar: "أوراق المراجعة", en: "Study worksheets" }, { id: "ifrs-topic-blueprint", ar: "خريطة المذاكرة", en: "Blueprint" }, { id: "ifrs-topic-exam", ar: "كيف تجيب؟", en: "How to answer" }, { id: "dipifr-glossary", ar: "فهرس المصطلحات", en: "Terminology Index" }] : []), { id: "dipifr-standard-cheat-sheet", ar: "ورقة مراجعة المعيار", en: "Standard cheat sheet" }, item]
            : topicWorkbookCode && item.id === "summary"
              ? [{ id: "ifrs-topic-workbook", ar: "أوراق المراجعة", en: "Study worksheets" }, { id: "ifrs-topic-blueprint", ar: "خريطة المذاكرة", en: "Blueprint" }, { id: "ifrs-topic-exam", ar: "كيف تجيب؟", en: "How to answer" }, { id: "dipifr-glossary", ar: "فهرس المصطلحات", en: "Terminology Index" }, item]
              : [item],
  );
  const [practiceCode, setPracticeCode] = useState<string | null>(null);
  const practiceOpen = practiceCode === standard.code;
  const isArabic = lang === "ar";
  // Let the router finish its navigation/restoration before positioning the guide.
  // Use the document viewport rather than scrolling an overflow-hidden ancestor.
  const guideHash = useLocation({ select: location => location.hash });
  useEffect(() => {
    if (guideHash.replace(/^#/, "") === "questions") setPracticeCode(standard.code);
  }, [guideHash, standard.code]);
  useEffect(() => {
    if (guideHash.replace(/^#/, "") !== "standard-guide") return;
    let secondFrame = 0;
    const frame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        const target = document.getElementById("standard-guide");
        if (!target) return;
        const headerBottom = document.querySelector("[data-library-header]")?.getBoundingClientRect().bottom ?? 0;
        target.focus({ preventScroll: true });
        window.scrollTo({ top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - Math.max(0, headerBottom) - 12), behavior: "instant" });
      });
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [standard.code, guideHash]);

  return (
    <main data-ias16-study-page={standard.code === "IAS 16" ? true : undefined} className="accounting-library-no-underlines relative overflow-clip py-8 sm:py-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,rgba(168,135,101,0.17),transparent_64%)]" />
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12">
        <nav
          aria-label={isArabic ? "مسار التنقل" : "Breadcrumb"}
          className="mb-5 flex flex-wrap items-center gap-2 text-xs font-bold text-[#7A7169]"
        >
          <Link to="/library/standards" className="transition hover:text-[#7c6045]">
            {isArabic ? "معايير IFRS وIAS" : "IFRS & IAS Standards"}
          </Link>
          <span>/</span>
          <span className="text-[#F5F1EB]">{standard.code}</span>
        </nav>

        <header id="standard-guide" tabIndex={-1} className="scroll-mt-20 rounded-[2rem] border border-[#A88765]/25 bg-[#1C1B19] p-5 text-[#FCFBF9] shadow-2xl shadow-black/15 outline-none focus-visible:ring-2 focus-visible:ring-[#A88765] sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#c9a986] px-3 py-1.5 text-xs font-black text-[#1C1B19]">
              {standard.code}
            </span>
            <span className="rounded-full border border-[#A88765]/30 bg-[#A88765]/10 px-3 py-1.5 text-xs font-bold text-[#D8C2A8]">
              {isArabic ? "صفحة تعليمية مستقلة" : "Standalone learning guide"}
            </span>
            <span className="rounded-full border border-emerald-500/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-bold text-emerald-200">
              {page.questionCount} {isArabic ? "سؤالًا في البنك الأساسي" : "questions in the built-in bank"}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            {isArabic ? standard.titleAr : standard.titleEn}
          </h1>
          {(isArabic ? standard.statusAr : standard.statusEn) && (
            <p className="mt-4 max-w-3xl rounded-2xl border border-amber-400/25 bg-amber-400/10 px-4 py-3 text-xs leading-6 text-amber-100">
              {isArabic ? standard.statusAr : standard.statusEn}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            {memoUrl && (
              <a
                data-standard-memo-download={standard.code}
                data-ias16-study-notes-download={standard.code === "IAS 16" ? true : undefined}
                data-ias23-study-notes-download={standard.code === "IAS 23" ? true : undefined}
                data-ias37-study-notes-download={standard.code === "IAS 37" ? true : undefined}
                data-ias40-study-notes-download={standard.code === "IAS 40" ? true : undefined}
                href={memoUrl}
                className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl border border-emerald-200/70 bg-emerald-300 px-5 py-2 text-sm font-black text-[#1C1B19] no-underline transition hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Download aria-hidden="true" className="size-4 shrink-0" />
                {isArabic ? `تنزيل مذكرة شرح ${standard.code} (PDF)` : `Download ${standard.code} study notes (PDF)`}
              </a>
            )}
            {summaryUrl && (
              <a
                data-standard-summary-download={standard.code}
                href={summaryUrl}
                className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl border border-emerald-200/70 bg-emerald-300 px-5 py-2 text-sm font-black text-[#1C1B19] no-underline transition hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Download aria-hidden="true" className="size-4 shrink-0" />
                {isArabic ? `تنزيل مختصر ${standard.code} (PDF)` : `Download ${standard.code} summary (PDF)`}
              </a>
            )}
            {additionalSheetCode && topicWorkbookCode && <a href="#ifrs-topic-workbook" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F5F1EB] px-5 py-2 text-sm font-black text-[#1C1B19]"><BookOpenText className="size-4" aria-hidden="true" />{isArabic ? "ابدأ بأوراق المراجعة" : "Start with the worksheets"}</a>}
            <a href={standard.code === "IAS 16" ? "#ias16-mind-map" : standard.code === "IAS 23" ? "#ias23-mind-map" : additionalSheetCode ? "#dipifr-standard-cheat-sheet" : topicWorkbookCode ? "#ifrs-topic-workbook" : "#summary"} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F5F1EB] px-5 py-2 text-sm font-black text-[#1C1B19]"><BookOpenText className="size-4" aria-hidden="true" />{lessonCode ? (isArabic ? "ابدأ بالخريطة الذهنية" : "Start with the mind map") : additionalSheetCode ? (isArabic ? "ابدأ بورقة المراجعة" : "Start with the cheat sheet") : topicWorkbookCode ? (isArabic ? "ابدأ بأوراق المراجعة" : "Start with the worksheets") : (isArabic ? "ابدأ قراءة الشرح" : "Start reading the guide")}</a>
            <a
              href="#questions"
              onClick={() => setPracticeCode(standard.code)}
              className="inline-flex items-center gap-2 rounded-full bg-[#c9a986] px-5 py-3 text-sm font-black text-[#1C1B19] transition hover:bg-[#E1C5A2]"
            >
              <CircleHelp className="size-4" />
              {isArabic
                ? "ابدأ تدريب المعيار"
                : "Start standard practice"}
            </a>
            <a
              href="#example"
              className="inline-flex items-center gap-2 rounded-full border border-[#A88765]/35 px-5 py-3 text-sm font-bold text-[#E3D9CE] transition hover:bg-white/5"
            >
              <ReceiptText className="size-4" />
              {isArabic ? "اقرأ الحالة العملية" : "Read the worked case"}
            </a>
            {practiceCases.length > 0 && (
              <a
                href="#practice-cases"
                className="inline-flex items-center gap-2 rounded-full border border-[#A88765]/35 px-5 py-3 text-sm font-bold text-[#E3D9CE] transition hover:bg-white/5"
              >
                <BookOpenText className="size-4" />
                {isArabic
                  ? `حل ${practiceCases.length} من الحالات المفتوحة`
                  : `Try ${practiceCases.length} open-response cases`}
              </a>
            )}
          </div>

          <p className="mt-7 border-t border-white/10 pt-5 text-xs leading-6 text-[#8F877F]">
            {isArabic
              ? "شرح أصلي بقلم المحاسب أحمد المدني لأغراض التعليم والتطبيق المهني، ولا يغني عن الرجوع إلى النص الرسمي أو دراسة وقائع الحالة."
              : "Original educational guidance by accountant Ahmed Elmadani. It does not replace the authoritative text or a fact-specific assessment."}
          </p>
        </header>

        <StudyLessonNavigation lang={lang} sections={sectionLinks} quickIds={lessonCode ? [standard.code === "IAS 16" ? "ias16-workbook" : "ias23-workbook", "example", "dipifr-lesson-review"] : additionalSheetCode ? ["ifrs-topic-workbook", "dipifr-standard-cheat-sheet", "questions"] : topicWorkbookCode ? ["ifrs-topic-workbook", "ifrs-topic-blueprint", "questions"] : ["summary", "example", "questions"]} sticky onJump={id => { if (id === "questions") setPracticeCode(standard.code); }} />

        <div className="mt-5">
          <div className="space-y-5">
            {standard.code === "IAS 16" && <Ias16StudyWorkbook lang={lang} />}
            {standard.code === "IAS 23" && <Ias23StudyWorkbook lang={lang} />}
            {topicWorkbookCode && <IfrsTopicWorkbook key={topicWorkbookCode} code={topicWorkbookCode} lang={lang} hasOpenPractice={practiceCases.length > 0} />}
            {lessonCode && <DipIfrStandardCheatSheet code={lessonCode} lang={lang} />}
            {additionalSheetCode && <DipIfrStandardCheatSheet key={"partial-cheat-sheet:" + additionalSheetCode} code={additionalSheetCode} lang={lang} />}
            {lessonCode && <DipIfrStandardLesson code={lessonCode} lang={lang} stage="start" />}
            <ContentSection
              id="summary"
              title={isArabic ? "الملخص التنفيذي" : "Executive summary"}
              body={page.executiveSummary[lang]}
              icon={FileText}
            />
            <ContentSection
              id="scope"
              title={isArabic ? "الهدف والنطاق" : "Objective & scope"}
              body={guide.scope[lang]}
              icon={Target}
            />
            <ContentSection
              id="accounting"
              title={isArabic ? "الاعتراف والقياس" : "Recognition & measurement"}
              body={guide.accounting[lang]}
              items={referenceNotes.keyRules.map((item) => item[lang])}
              icon={Scale}
            />
            <ContentSection
              id="presentation"
              title={isArabic ? "العرض والإفصاح" : "Presentation & disclosure"}
              body={guide.presentation[lang]}
              icon={BookOpenText}
            />
            <ContentSection
              id="workflow"
              title={isArabic ? "خطوات التطبيق" : "Implementation workflow"}
              body={guide.workflow[lang]}
              icon={ListChecks}
            />
            {!lessonCode && (
            <ContentSection
              id="pitfalls"
              title={isArabic ? "أخطاء شائعة" : "Common pitfalls"}
              body={guide.pitfalls[lang]}
              items={referenceNotes.pitfalls.map((item) => item[lang])}
              icon={TriangleAlert}
            />
            )}

            {page.studyExpansion && (
              <IfrsStandardStudyExpansion expansion={page.studyExpansion} lang={lang} />
            )}

            <section
              id="techniques"
              className="scroll-mt-28 rounded-3xl border border-[#A88765]/20 bg-[#FCFBF9] p-5 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-2xl bg-amber-50 text-amber-800">
                  <Lightbulb className="size-5" />
                </span>
                <h2 className="font-display text-xl font-black text-[#1C1B19] sm:text-2xl">
                  {isArabic ? "فنيات وملاحظات مهنية" : "Professional techniques & notes"}
                </h2>
              </div>
              <div className="mt-5 grid gap-3">
                {deepDive.technicalPoints.map((note, index) => (
                  <article
                    key={note.en}
                    className="rounded-2xl border border-[#A88765]/15 bg-white p-4"
                  >
                    <p className="text-xs font-black text-[#7c6045]">
                      {isArabic ? `ملاحظة ${index + 1}` : `Note ${index + 1}`}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[#625950]">{note[lang]}</p>
                  </article>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2">
                <Wrench className="size-5 text-[#7c6045]" />
                <h3 className="font-black text-[#1C1B19]">
                  {isArabic ? "طرق الاستخدام العملي" : "Practical application methods"}
                </h3>
              </div>
              <ol className="mt-4 grid gap-3">
                {deepDive.decisionPath.map((method, index) => (
                  <li
                    key={method.en}
                    className="flex items-start gap-3 rounded-2xl bg-[#F3ECE3] p-4 text-sm leading-7 text-[#564C43]"
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#7c6045] text-xs font-black text-white">
                      {index + 1}
                    </span>
                    <span>{method[lang]}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section
              id="data"
              className="scroll-mt-28 rounded-3xl border border-[#A88765]/20 bg-[#FCFBF9] p-5 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-2xl bg-sky-50 text-sky-800">
                  <Database className="size-5" />
                </span>
                <h2 className="font-display text-xl font-black text-[#1C1B19] sm:text-2xl">
                  {isArabic ? "البيانات والعلاقات" : "Data structure & relationships"}
                </h2>
              </div>

              <h3 className="mt-5 text-sm font-black text-[#1C1B19]">
                {isArabic ? "حقول سجل العمل المقترحة" : "Suggested working-record fields"}
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {deepDive.dataFields.map((field) => (
                  <li
                    key={field.en}
                    className="rounded-xl border border-sky-900/10 bg-sky-50/70 px-3 py-2 font-mono text-xs leading-6 text-sky-950"
                  >
                    {field[lang]}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[#A88765]/15 pt-5">
                <div className="flex items-center gap-2">
                  <GitBranch className="size-5 text-[#7c6045]" />
                  <h3 className="font-black text-[#1C1B19]">
                    {isArabic ? "معايير مترابطة" : "Related Standards"}
                  </h3>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {deepDive.relatedStandards.map((related) => (
                    <Link
                      key={related}
                      to="/library/standards/$standardSlug"
                      params={{ standardSlug: related.toLowerCase().replace(/\s+/g, "-") }}
                      hash="standard-guide"
                      hashScrollIntoView={false}
                      className="rounded-2xl border border-[#A88765]/15 bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#A88765]/40"
                    >
                      <strong className="text-sm text-[#7c6045]">{related}</strong>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            <IfrsStandardCase deepDive={deepDive} lang={lang} />

            {standard.code === "IAS 16" && <Ias16InitialCostPractice key={standard.code} lang={lang} />}

            {standard.code === "IAS 16" && <Ias16LifecyclePractice lang={lang} />}
            {standard.code === "IAS 16" && (
              <Link className="inline-flex min-h-11 items-center no-underline focus-visible:outline focus-visible:outline-2" to="/library/standards/$standardSlug" params={{ standardSlug: "ias-23" }} hash="ias16-ias23-capstone">
                {isArabic ? "طبّق IAS 16 وIAS 23 في حالة مشتركة" : "Apply IAS 16 and IAS 23 in an integrated case"}
              </Link>
            )}
            {standard.code === "IFRS 15" && <Ifrs15FiveStepPractice lang={lang} />}
            {standard.code === "IAS 23" && <IfrsIas23CapitalisationPractice lang={lang} />}
            {standard.code === "IAS 23" && <IfrsPpeBorrowingCapstone lang={lang} />}

            <IfrsOpenPracticeCases cases={practiceCases} lang={lang} />

            {lessonCode && (
              <>
            <ContentSection
              id="pitfalls"
              title={isArabic ? "أخطاء شائعة" : "Common pitfalls"}
              body={guide.pitfalls[lang]}
              items={referenceNotes.pitfalls.map((item) => item[lang])}
              icon={TriangleAlert}
            />
                <DipIfrStandardLesson code={lessonCode} lang={lang} stage="review" />
                <DipIfrStandardGlossaryLink lang={lang} code={lessonCode} />
              </>
            )}

            <IfrsExternalStudySources standardCode={standard.code} lang={lang} />

            <section
              id="checklist"
              className="scroll-mt-28 rounded-3xl border border-[#A88765]/20 bg-[#FCFBF9] p-5 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-2xl bg-emerald-50 text-emerald-800">
                  <ClipboardCheck className="size-5" />
                </span>
                <h2 className="font-display text-xl font-black text-[#1C1B19] sm:text-2xl">
                  {isArabic ? "Checklist قبل الإقفال" : "Pre-close checklist"}
                </h2>
              </div>
              {referenceNotes.checklistStatus === "overview_only" && (
                <p className="mt-4 rounded-2xl bg-amber-50 p-3 text-xs leading-6 text-amber-900">
                  {isArabic
                    ? "هذه نقاط تحضيرية لفهم المعيار الجديد، وليست قائمة متطلبات إفصاح نهائية."
                    : "These are preparation points for understanding the new Standard, not a final disclosure requirements checklist."}
                </p>
              )}
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  ...page.checklist[lang],
                  ...deepDive.disclosureChecks.map((item) => item[lang]),
                  ...referenceNotes.disclosureChecklist.map((item) => item[lang]),
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-[#A88765]/15 bg-white p-4 text-sm leading-7 text-[#625950]"
                  >
                    <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              id="sources"
              className="scroll-mt-28 rounded-3xl border border-[#A88765]/20 bg-[#F3ECE3] p-5 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-2xl bg-[#7c6045] text-white">
                  <LibraryBig className="size-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-black text-[#1C1B19] sm:text-2xl">
                    {isArabic ? "المصادر والمنهجية" : "Sources & methodology"}
                  </h2>
                  <p className="mt-1 text-xs leading-6 text-[#6B6259]">
                    {isArabic
                      ? "كل الشرح والحسابات والقيود والأسئلة موجودة في هذه الصفحة. الروابط التالية للتوثيق والمراجعة الاختيارية فقط؛ النص التعليمي بقلم المحاسب أحمد المدني."
                      : "The full explanation, calculations, entries and questions are on this page. The links below are optional editorial references; the learning text is by Ahmed Elmadani."}
                  </p>
                </div>
              </div>
              <div className="mt-5 grid gap-3">
                <a
                  href={standard.officialUrl ?? IFRS_NAVIGATOR_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#A88765]/15 bg-white p-4 text-sm font-bold text-[#7c6045] transition hover:border-[#A88765]/45"
                >
                  <ExternalLink className="size-4" />
                  {standard.officialUrl
                    ? isArabic
                      ? "صفحة المعيار لدى مؤسسة IFRS"
                      : "Standard at the IFRS Foundation"
                    : isArabic
                      ? "فهرس المعايير لدى مؤسسة IFRS"
                      : "IFRS Foundation Standards index"}
                </a>
                {page.sources.map((source) => (
                  <a
                    key={source.key}
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl border border-[#A88765]/15 bg-white p-4 transition hover:border-[#A88765]/45"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong className="text-sm text-[#1C1B19]">{source.name}</strong>
                    </div>
                    <p className="mt-2 text-xs leading-6 text-[#625950]">{source.purpose[lang]}</p>
                  </a>
                ))}
              </div>
            </section>
          </div>

          <Link to="/library/standards" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#A88765]/30 bg-[#F5F1EB] px-4 text-xs font-black text-[#7c6045]">
            <ArrowUpLeft className="size-4" aria-hidden="true"/>
            {isArabic ? "العودة إلى كل المعايير" : "Back to all standards"}
          </Link>

        </div>

        <section id="questions" className="mt-10 scroll-mt-24">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-black text-[#d8bd9c]">{standard.code}</p>
              <h2 data-ifrs-practice-heading className="mt-2 w-fit max-w-full rounded-md bg-[#806246] px-3 py-2 font-display text-2xl font-black leading-[1.45] text-white sm:text-3xl">
                {isArabic
                  ? `اختبر فهمك — ${page.questionCount} سؤالًا أساسيًا`
                  : `Test your understanding — ${page.questionCount} questions in the built-in bank`}
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#d8c9b8]">
              {isArabic
                ? "الأسئلة مرتبطة بهذا المعيار وتشمل الفهم والتطبيق والأخطاء الشائعة. قد يضم التدريب أسئلة إضافية معتمدة عند الاتصال بالإنترنت."
                : "Questions cover understanding, application, and common pitfalls for this Standard. Practice may include additional approved questions online."}
            </p>
          </div>
          {practiceOpen ? (
            <div data-ifrs-practice-mounted={standard.code}>
              <CmaDeferredTool lang={lang}><IfrsQuestionBank key={standard.code} lang={lang} initialStandardCode={standard.code} /></CmaDeferredTool>
            </div>
          ) : (
            <div data-ifrs-practice-idle className="rounded-2xl border border-[#A88765]/25 bg-[#F5F1EB] p-5 text-[#40382F]">
              <p className="text-sm leading-7">{isArabic ? "افتح التدريب عند الاستعداد. لن يبدأ تحميل أداة الأسئلة أو مزامنة التقدم لمجرد قراءة الشرح." : "Open practice when ready. Reading the lesson does not start the quiz tool or progress synchronisation."}</p>
              <button type="button" onClick={()=>setPracticeCode(standard.code)} className="mt-3 min-h-11 rounded-xl bg-[#7c6045] px-5 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c6045]">{isArabic ? "افتح تدريب المعيار" : "Open standard practice"}</button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
