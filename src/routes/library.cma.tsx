import { createFileRoute } from "@tanstack/react-router";
import { lazy, useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  BookOpenText,
  ClipboardList,
  ChartNoAxesCombined,
  ShieldCheck,
  ChevronDown,
  Calculator,
  CheckCircle2,
  CircleHelp,
  ExternalLink,
  GraduationCap,
  Search,
  XCircle,
} from "lucide-react";
import type { CmaLocalQuestion } from "@/data/cma-question-bank";
import curriculumMetadata from "@/data/cma-curriculum-metadata.json";
import { CMA_PART2_PRACTICE_SOURCES } from "@/data/cma-part2-practice-sources";
import { CmaTranslatedQuestion } from "@/components/library/CmaTranslatedQuestion";
import { CmaReadableText } from "@/components/library/CmaReadableText";
import { isCmaScorableQuestion } from "@/lib/cma-source-review.shared";
import { CmaFormulaText } from "@/components/library/CmaFormulaText";
import { FULL_EXAM_KEY, type FullExamHistory } from "@/lib/cma-full-exam.shared";
import { MOCK_STORAGE_KEY } from "@/lib/cma-mock-session.shared";
import { CASE_STORAGE_KEY } from "@/lib/cma-case-session.shared";
import { useCmaPracticeProgress } from "@/lib/use-cma-practice-progress";
import {
  CMA_DOMAINS,
  CMA_EXAM_FORMAT_URL,
  CMA_IR_FRAMEWORK_URL,
  CMA_LOS_URL,
  CMA_OUTLINE_URL,
  CMA_TOPICS,
  type CmaDomain,
  type CmaPart,
  type CmaStudyUnit,
} from "@/data/cma-topics";
import { useLibLang } from "@/lib/library-language-context";

import { CmaDeferredTool } from "@/components/library/CmaDeferredTool";
import { StudyLessonNavigation, jumpToStudySection } from "@/components/library/StudyLessonNavigation";

const CmaAnswerSupport = lazy(()=>import("@/components/library/CmaAnswerSupport").then(module=>({default:module.CmaAnswerSupport})));
const CmaDomainFlashcards = lazy(()=>import("@/components/library/CmaDomainFlashcards").then(module=>({default:module.CmaDomainFlashcards})));
const CmaTimedMock = lazy(()=>import("@/components/library/CmaTimedMock").then(module=>({default:module.CmaTimedMock})));
const CmaCasePractice = lazy(()=>import("@/components/library/CmaCasePractice").then(module=>({default:module.CmaCasePractice})));
const CmaComprehensiveExam = lazy(()=>import("@/components/library/CmaComprehensiveExam").then(module=>({default:module.CmaComprehensiveExam})));
const CmaPracticeDashboard = lazy(()=>import("@/components/library/CmaPracticeDashboard").then(module=>({default:module.CmaPracticeDashboard})));
const CmaMistakeReview = lazy(()=>import("@/components/library/CmaMistakeReview").then(module=>({default:module.CmaMistakeReview})));
const CmaReviewDashboard = lazy(()=>import("@/components/library/CmaReviewDashboard").then(module=>({default:module.CmaReviewDashboard})));
const CmaCentralProgress = lazy(()=>import("@/components/library/CmaCentralProgress").then(module=>({default:module.CmaCentralProgress})));
const CmaWeeklyReports = lazy(()=>import("@/components/library/CmaWeeklyReports").then(module=>({default:module.CmaWeeklyReports})));
const CmaProgressBackup = lazy(()=>import("@/components/library/CmaProgressBackup").then(module=>({default:module.CmaProgressBackup})));
const CmaPart2OnlineBank = lazy(()=>import("@/components/library/CmaPart2OnlineBank").then(module=>({default:module.CmaPart2OnlineBank})));

const {
  total: totalQuestionCount,
  bilingualQuestionCount,
  staticSourceArabicCount,
  newEnglishPart2Count,
  icma2024Part2Count,
  englishPart1SourceCount,
} = curriculumMetadata.summary;
const topicQuestionCounts: Readonly<Record<string, number>> = curriculumMetadata.topicCounts;
const publisherQuestionCount = staticSourceArabicCount + englishPart1SourceCount;
const scorableQuestionCount = Object.values(curriculumMetadata.scorableTopicCounts).reduce((sum, count) => sum + count, 0);
const provisionalQuestionCount = totalQuestionCount - scorableQuestionCount;
const guideTopicIds = new Set(curriculumMetadata.guideTopicIds);
const linkedCaseCount = curriculumMetadata.linkedCaseCount;

export const Route = createFileRoute("/library/cma")({
  head: () => {
    const url = "https://ahmedelmadni.com/library/cma";
    return {
      meta: [
        { title: "CMA Exam Study — Parts 1 & 2 | Ahmed Elmadani" },
        {
          name: "description",
          content: `English-first CMA study guides for Parts 1 and 2, with original bilingual practice and ${icma2024Part2Count} retired ICMA 2024 Part 2 questions, plus curated worked examples. Switch to Arabic whenever needed.`,
        },
        { property: "og:title", content: "CMA Exam Study — Parts 1 & 2 | Ahmed Elmadani" },
        {
          property: "og:description",
          content: "English-first CMA curriculum with worked examples, bilingual guides and question banks for Parts 1 and 2.",
        },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: "CMA Part 1 Units 1–20 and Part 2 Units 1–15",
            url,
            inLanguage: ["ar-SA", "en"],
            educationalLevel: "Professional",
            citation: [CMA_OUTLINE_URL, CMA_LOS_URL],
          }),
        },
      ],
    };
  },
  component: CmaPage,
});

function CmaPage() {
  const lang = useLibLang();
  const [part, setPart] = useState<CmaPart>("part-1");
  const [fullHistory,setFullHistory]=useState<FullExamHistory[]>([]);
  const [studyPart,setStudyPart]=useState<CmaPart>("part-1");
  const [studyUnit, setStudyUnit] = useState<"all" | CmaStudyUnit>("all");
  const [domain, setDomain] = useState<"all" | CmaDomain>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealedTasks, setRevealedTasks] = useState<Record<string, boolean>>({});
  const [visibleQuestions, setVisibleQuestions] = useState(12);
  const [reviewTarget, setReviewTarget] = useState<{ id: string; topicId: string } | null>(null);
  const [showUnitReview, setShowUnitReview] = useState(false);
  const [examsVisited,setExamsVisited]=useState(false);
  const [studyVisited,setStudyVisited]=useState(false);
  const [progressVisited,setProgressVisited]=useState(false);
  useEffect(() => {
    // Restore any saved exam, including historical scores, even if the group stays closed.
    // Do not parse or rewrite persisted data here: the exam tools own validation and expiry.
    try {
      if ([MOCK_STORAGE_KEY, CASE_STORAGE_KEY, FULL_EXAM_KEY].some(key=>window.localStorage.getItem(key)!==null)) setExamsVisited(true);
    } catch {
      // Storage may be blocked. The tools remain available on demand.
    }
  }, []);
  const [dataVisited,setDataVisited]=useState(false);
  const practiceProgress = useCmaPracticeProgress(selectedId !== null || studyVisited || progressVisited);

  const domains = CMA_DOMAINS.filter((item) => item.part === part);
  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return CMA_TOPICS.filter(
      (item) =>
        item.part === part &&
        (studyUnit === "all" || item.studyUnit === studyUnit) &&
        (domain === "all" || item.domain === domain) &&
        (!term ||
          [
            item.code,
            item.titleAr,
            item.titleEn,
            item.summaryAr,
            item.summaryEn,
            ...item.searchTerms,
          ]
            .join(" ")
            .toLocaleLowerCase()
            .includes(term)),
    );
  }, [part, studyUnit, domain, query]);
  const selected = filtered.find((item) => item.id === selectedId) ?? null;
  const previousLessonId = useRef<string | null>(null);
  const returnTopicId = useRef<string | null>(null);
  // Move once per lesson transition, not on asynchronous content updates or answers.
  // Mistake review owns its own exact-question focus/scroll destination.
  useEffect(() => {
    const id = selected?.id ?? null;
    if (previousLessonId.current === id) return;
    previousLessonId.current = id;
    if (id && reviewTarget) return;
    const targetId = id ? "cma-study-guide" : returnTopicId.current ? "cma-topic-" + returnTopicId.current : null;
    returnTopicId.current = null;
    if (!targetId) return;
    const target = document.getElementById(targetId);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [selected?.id, reviewTarget]);

  const closeLesson = () => {
    returnTopicId.current = selected?.id ?? null;
    setSelectedId(null);
    setReviewTarget(null);
    setShowUnitReview(false);
  };
  const lessonContent = useQuery({
    queryKey: ["cma-lesson-content-v1"],
    queryFn: () => import("@/data/cma-lesson-content"),
    enabled: selected !== null,
    staleTime: Infinity,
    retry: false,
  });
  const lesson = lessonContent.data;
  const guide = selected && lesson ? lesson.CMA_TOPIC_GUIDES[selected.id] : null;
  const editorial = selected && lesson ? lesson.CMA_EDITORIAL_CLARIFICATIONS[selected.id] : null;
  const beginnerNote = selected && lesson
    ? selected.part === "part-2"
      ? lesson.CMA_PART2_BEGINNER_NOTES[selected.id]
      : lesson.CMA_PART1_BEGINNER_NOTES[selected.id]
    : null;
  const selectedUnit = selected?.studyUnit ?? null;
  const unitBank = useQuery({
    queryKey: ["cma-curriculum-unit-v1", selectedUnit],
    queryFn: async () => {
      if (selectedUnit === null) throw Error("No CMA study unit selected");
      const { loadCmaStudyUnit } = await import("@/data/cma-study-unit-loader");
      return loadCmaStudyUnit(selectedUnit);
    },
    enabled: selectedUnit !== null,
    staleTime: Infinity,
    retry: false,
    placeholderData: undefined,
  });
  const unitReady = selectedUnit !== null && unitBank.data !== undefined && !unitBank.isPlaceholderData;
  const questions = useMemo(() => selected && unitReady
    ? (unitBank.data ?? []).filter(q => q.topicId === selected.id)
    : [], [selected, unitReady, unitBank.data]);
  // The generic unscored warning remains visible even if a detailed ledger fails to load.
  const sourceReview = useQuery({
    queryKey: ["cma-source-review-v1", selectedUnit],
    queryFn: async () => {
      switch (selectedUnit) {
        case 14: return (await import("@/lib/cma-unit14-source-review")).getCmaUnit14SourceReview;
        case 15: return (await import("@/lib/cma-unit15-source-review")).getCmaUnit15SourceReview;
        case 16: return (await import("@/lib/cma-unit16-source-review")).getCmaUnit16SourceReview;
        case 17: return (await import("@/lib/cma-unit17-source-review")).getCmaUnit17SourceReview;
        case 18: return (await import("@/lib/cma-unit18-source-review")).getCmaUnit18SourceReview;
        case 19: return (await import("@/lib/cma-unit19-source-review")).getCmaUnit19SourceReview;
        case 20: return (await import("@/lib/cma-unit20-source-review")).getCmaUnit20SourceReview;
        default: return null;
      }
    },
    enabled: typeof selectedUnit === "number" && selectedUnit >= 14 && selectedUnit <= 20 &&
      unitReady && questions.some(q => q.sourceLayoutReview),
    staleTime: Infinity,
    retry: false,
    placeholderData: undefined,
  });
  const monteroPriorCase = unitReady
    ? unitBank.data?.find(q => q.id === "cma-gleim-2025-vol2-su14-s5-q009")
    : undefined;

  useEffect(() => {
    if (!reviewTarget) return;
    if (!selected || selected.id !== reviewTarget.topicId) {
      setReviewTarget(null);
      return;
    }
    if (!unitReady) return;
    const index = questions.findIndex(q => q.id === reviewTarget.id && isCmaScorableQuestion(q));
    if (index < 0) {
      setReviewTarget(null);
      return;
    }
    if (index >= visibleQuestions) {
      setVisibleQuestions(index + 1);
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById("cma-practice-" + reviewTarget.id);
      if (target) {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start" });
      }
      setReviewTarget(null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [reviewTarget, selected, visibleQuestions, unitReady, questions]);

  const openMistake = (question: CmaLocalQuestion) => {
    if (!isCmaScorableQuestion(question)) return;
    const topic = CMA_TOPICS.find(entry => entry.id === question.topicId && entry.studyUnit === question.studyUnit);
    if (!topic) return;
    setPart(topic.part);
    setStudyUnit("all");
    setDomain(topic.domain);
    setQuery("");
    setSelectedId(topic.id);
    setAnswers({});
    setRevealedTasks({});
    setVisibleQuestions(12);
    setShowUnitReview(false);
    setReviewTarget({ id: question.id, topicId: topic.id });
  };

  const openStudyDomain = (id: CmaDomain) => {
          const item = CMA_DOMAINS.find(entry => entry.id === id);
          if (!item) return;
          const topic = CMA_TOPICS.find(entry => entry.domain === id && guideTopicIds.has(entry.id));
          setPart(item.part);
          setStudyUnit("all");
          setDomain(id);
          setQuery("");
          setSelectedId(topic?.id ?? null);
          setAnswers({});
          setRevealedTasks({});
          setVisibleQuestions(12);
          setShowUnitReview(false);
          if (topic?.id === selected?.id) document.getElementById("cma-study-guide")?.scrollIntoView({ block: "start", behavior: "instant" });
  };

  return (
    <main className="relative min-h-screen overflow-hidden py-4 sm:py-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(168,135,101,0.16),transparent_62%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <header data-cma-compact-header className="rounded-2xl border border-[#A88765]/25 bg-[#1C1B19] p-4 sm:p-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c9a986]"><GraduationCap className="size-4" /> CMA · Parts 1 &amp; 2 · A–F</span>
          <h2 className="mt-2 font-display text-2xl font-black leading-tight text-[#FCFBF9] sm:text-3xl">{lang === "ar" ? "منهج CMA" : "CMA curriculum"}</h2>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-[#c9a986]"><span>{CMA_TOPICS.length} {lang === "ar" ? "موضوعًا منشورًا" : "published topics"}</span><span>{totalQuestionCount} {lang === "ar" ? "سؤالًا بالمجموع" : "questions total"}</span></div>
          <details className="mt-3 text-xs text-[#BDB4AA]"><summary className="cursor-pointer font-semibold text-[#c9a986]">{lang === "ar" ? "تفاصيل المنهج ومصادر الأسئلة" : "Curriculum and question source details"}</summary>
          <p className="mt-2 max-w-3xl text-xs leading-6 text-[#BDB4AA]">
            {lang === "ar"
              ? `أدلة مفصلة وحالات لوحدات 1–20 من الجزء الأول ووحدات 1–15 من الجزء الثاني، و${bilingualQuestionCount} سؤالًا تدريبيًا ثنائي اللغة، و${publisherQuestionCount.toLocaleString("en-US")} سؤالًا من بنوك الجزء الأول 2025 (منها ${staticSourceArabicCount} مترجمًا إلى العربية داخل الموقع)، و${newEnglishPart2Count} سؤالًا تدريبيًا أصليًا بالإنجليزية للجزء الثاني، بالإضافة إلى ${icma2024Part2Count} سؤالًا رسميًا سابقًا من حزمة ICMA لعام 2024 مع نسبتها إلى المعهد. ترجمة الأسئلة على الأجهزة المدعومة مع خيار خارجي دون استدعاءات ذكاء اصطناعي مدفوعة؛ ومراجعة جداول المصدر مستمرة.`
              : `Detailed guides and cases for Part 1 Units 1–20 and Part 2 Units 1–15, ${bilingualQuestionCount} bilingual practice questions, ${publisherQuestionCount.toLocaleString("en-US")} Part 1 2025 source-bank questions (${staticSourceArabicCount} with Arabic text built into the site), plus ${newEnglishPart2Count} independently authored Part 2 English questions and ${icma2024Part2Count} credited official retired questions from the ICMA 2024 support package. Supported desktop browsers can translate locally with an external fallback; table review remains in progress.`}
          </p>
          <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold text-[#c9a986]">
            <span data-cma-scorable-count={scorableQuestionCount}>
              {scorableQuestionCount.toLocaleString("en-US")} {lang === "ar" ? "سؤالًا مؤهلًا لاحتساب الدرجات" : "questions eligible for scoring"}
            </span>
            <span data-cma-provisional-count={provisionalQuestionCount}>
              {provisionalQuestionCount.toLocaleString("en-US")} {lang === "ar" ? "سؤالًا تحت مراجعة المصدر لا يدخل في الدرجات" : "source-review questions excluded from scoring"}
            </span>
            <span>
              {staticSourceArabicCount}{" "}
              {lang === "ar"
                ? "سؤالًا مصدرًا مترجمًا للعربية دون الحاجة لأداة ترجمة"
                : "Part 1 source questions with built-in Arabic text"}
            </span>
            <span>
              {englishPart1SourceCount}{" "}
              {lang === "ar"
                ? "سؤالًا إنجليزيًا من بنك الجزء الأول (غير مترجم)"
                : "Untranslated Part 1 source questions"}
            </span>
            <span>
              {newEnglishPart2Count}{" "}
              {lang === "ar"
                ? "سؤالًا تدريبيًا أصليًا بالإنجليزية للجزء الثاني"
                : "Independently authored English Part 2 questions"}
            </span>
            <span>{icma2024Part2Count} {lang === "ar" ? "سؤالًا رسميًا سابقًا من ICMA 2024" : "ICMA 2024 retired official questions"}</span>
            <span>{lang === "ar" ? "مجالات CMA من A إلى F" : "CMA domains A–F"}</span>
          </div>

          </details>
        </header>

        {practiceProgress.indexError && (
          <div role="alert" className="mt-3 rounded-xl border border-amber-500/35 bg-[#FCFBF9] p-3 text-sm text-[#40382F]">
            <p>{lang === "ar" ? "تعذر تحميل فهرس التحقق من التقدم. لم تُحذف إجاباتك المحفوظة." : "Unable to load the progress validation index. Your saved answers have not been deleted."}</p>
            <button type="button" onClick={practiceProgress.retryIndex} className="mt-2 min-h-11 rounded-lg border border-[#A88765]/40 px-3 font-bold">{lang === "ar" ? "إعادة المحاولة" : "Retry progress loading"}</button>
          </div>
        )}
        <nav data-cma-tool-nav aria-label={lang === "ar" ? "أدوات الدراسة" : "Study tools"} className="mt-3 grid grid-cols-2 items-start gap-2 sm:mt-4 lg:grid-cols-4" dir={lang === "ar" ? "rtl" : "ltr"}>
          <details data-cma-tool-group="exams" data-tool-loaded={examsVisited} onToggle={event=>{if(event.target===event.currentTarget&&event.currentTarget.open)setExamsVisited(true);}} className="group min-w-0 rounded-xl border border-[#A88765]/25 bg-[#FCFBF9] text-[#40382F] open:col-span-full">
            <summary className="flex min-h-16 cursor-pointer list-none items-center gap-2 rounded-xl p-2.5 focus-visible:outline-2 focus-visible:outline-[#76543F] [&::-webkit-details-marker]:hidden sm:p-3">
              <ClipboardList aria-hidden="true" className="size-5 shrink-0 text-[#76543F]" />
              <span className="min-w-0 flex-1"><span className="block text-xs font-bold sm:text-sm">{lang === "ar" ? "الاختبارات" : "Practice & exams"}</span><span className="mt-0.5 block text-[10px] leading-4 text-[#6B6259] sm:text-xs">{lang === "ar" ? "مؤقتة · حالات · شامل" : "Mock · cases · full"}</span></span>
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-[#76543F] transition-transform group-open:rotate-180" />
            </summary>
            <div className="border-t border-[#A88765]/20 p-2 sm:p-3 [&>details]:mt-2 [&>section]:mt-2 [&>aside]:mt-2">
              {examsVisited&&<CmaDeferredTool lang={lang}>
              <CmaTimedMock lang={lang} />
              <CmaCasePractice lang={lang} />
              <CmaComprehensiveExam lang={lang} onSelectDomain={openStudyDomain} onHistoryChange={setFullHistory} />
              </CmaDeferredTool>}
            </div>
          </details>
          <details data-cma-tool-group="study" data-tool-loaded={studyVisited} onToggle={event=>{if(event.target===event.currentTarget&&event.currentTarget.open)setStudyVisited(true);}} className="group min-w-0 rounded-xl border border-[#A88765]/25 bg-[#FCFBF9] text-[#40382F] open:col-span-full">
            <summary className="flex min-h-16 cursor-pointer list-none items-center gap-2 rounded-xl p-2.5 focus-visible:outline-2 focus-visible:outline-[#76543F] [&::-webkit-details-marker]:hidden sm:p-3">
              <BookOpenText aria-hidden="true" className="size-5 shrink-0 text-[#76543F]" />
              <span className="min-w-0 flex-1"><span className="block text-xs font-bold sm:text-sm">{lang === "ar" ? "المذاكرة والمراجعة" : "Study & review"}</span><span className="mt-0.5 block text-[10px] leading-4 text-[#6B6259] sm:text-xs">{lang === "ar" ? "خطة · أخطاء · بطاقات" : "Plan · mistakes · cards"}</span></span>
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-[#76543F] transition-transform group-open:rotate-180" />
            </summary>
            <div className="border-t border-[#A88765]/20 p-2 sm:p-3 [&>details]:mt-2 [&>section]:mt-2 [&>aside]:mt-2">
              {studyVisited&&<CmaDeferredTool lang={lang}>
              <CmaPracticeDashboard part={studyPart} setPart={setStudyPart} fullHistory={fullHistory} lang={lang} progress={practiceProgress.progress} ready={practiceProgress.ready} storageAvailable={practiceProgress.storageAvailable} onSelectDomain={openStudyDomain} />
              <CmaMistakeReview lang={lang} progress={practiceProgress.progress} ready={practiceProgress.ready} onReview={openMistake} onAnswer={practiceProgress.record} />
              <CmaReviewDashboard lang={lang} onSelectDomain={openStudyDomain} />
              </CmaDeferredTool>}
            </div>
          </details>
          <details data-cma-tool-group="progress" data-tool-loaded={progressVisited} onToggle={event=>{if(event.target===event.currentTarget&&event.currentTarget.open)setProgressVisited(true);}} className="group min-w-0 rounded-xl border border-[#A88765]/25 bg-[#FCFBF9] text-[#40382F] open:col-span-full">
            <summary className="flex min-h-16 cursor-pointer list-none items-center gap-2 rounded-xl p-2.5 focus-visible:outline-2 focus-visible:outline-[#76543F] [&::-webkit-details-marker]:hidden sm:p-3">
              <ChartNoAxesCombined aria-hidden="true" className="size-5 shrink-0 text-[#76543F]" />
              <span className="min-w-0 flex-1"><span className="block text-xs font-bold sm:text-sm">{lang === "ar" ? "التقدم والتقارير" : "Progress & reports"}</span><span className="mt-0.5 block text-[10px] leading-4 text-[#6B6259] sm:text-xs">{lang === "ar" ? "الأداء · تقرير أسبوعي" : "Overview · weekly"}</span></span>
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-[#76543F] transition-transform group-open:rotate-180" />
            </summary>
            <div className="border-t border-[#A88765]/20 p-2 sm:p-3 [&>details]:mt-2 [&>section]:mt-2 [&>aside]:mt-2">
              {progressVisited&&<CmaDeferredTool lang={lang}>
              <CmaCentralProgress lang={lang} part={studyPart} setPart={setStudyPart} progress={practiceProgress.progress} practiceReady={practiceProgress.ready} practiceStorage={practiceProgress.storageAvailable} fullHistory={fullHistory} />
              <CmaWeeklyReports lang={lang} fullHistory={fullHistory} />
              </CmaDeferredTool>}
            </div>
          </details>
          <details data-cma-tool-group="data" data-tool-loaded={dataVisited} onToggle={event=>{if(event.target===event.currentTarget&&event.currentTarget.open)setDataVisited(true);}} className="group min-w-0 rounded-xl border border-[#A88765]/25 bg-[#FCFBF9] text-[#40382F] open:col-span-full">
            <summary className="flex min-h-16 cursor-pointer list-none items-center gap-2 rounded-xl p-2.5 focus-visible:outline-2 focus-visible:outline-[#76543F] [&::-webkit-details-marker]:hidden sm:p-3">
              <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-[#76543F]" />
              <span className="min-w-0 flex-1"><span className="block text-xs font-bold sm:text-sm">{lang === "ar" ? "البيانات والمصادر" : "Data & resources"}</span><span className="mt-0.5 block text-[10px] leading-4 text-[#6B6259] sm:text-xs">{lang === "ar" ? "نسخ احتياطي · دليل IMA" : "Backup · IMA guide"}</span></span>
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-[#76543F] transition-transform group-open:rotate-180" />
            </summary>
            <div className="border-t border-[#A88765]/20 p-2 sm:p-3 [&>details]:mt-2 [&>section]:mt-2 [&>aside]:mt-2">
              {dataVisited&&<CmaDeferredTool lang={lang}><CmaProgressBackup lang={lang} /></CmaDeferredTool>}
              <aside className="mt-7 rounded-3xl border border-[#A88765]/30 bg-[#F5F1EB] p-5 text-sm leading-7 text-[#3A332D] sm:p-6">
          <p className="font-black text-[#76543F]">
            {lang === "ar" ? "تحديث IMA لصيغة الاختبار · 2026" : "IMA exam format update · 2026"}
          </p>
          <p className="mt-2">
            {lang === "ar"
              ? `من نافذة سبتمبر/أكتوبر 2026، يتضمن كل جزء 100 سؤال اختيار متعدد ومجموعتي حالات في معظم المناطق بدل المقالات؛ تستمر المقالات في الصين وتايوان واليابان وفق توجيه IMA. لم يتغير مخطط المحتوى أو أهداف التعلم. تتضمن الصفحة أسئلة اختيار متعدد و${linkedCaseCount} حالات مترابطة للتطبيق؛ هذه الحالات تدريب أصلي وليست محاكاة رسمية لأنواع الأسئلة التفاعلية.`
              : `From the September/October 2026 window, each part has 100 MCQs and two case-based sets in most regions instead of essays; IMA retains essays in China, Taiwan and Japan. The content outline and learning outcomes are unchanged. This page offers MCQs and ${linkedCaseCount} linked original practice cases, not an official simulation of the interactive item types.`}
          </p>
          <a
            className="mt-2 inline-flex items-center gap-1 font-bold text-[#76543F] underline"
            href={CMA_EXAM_FORMAT_URL}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink className="size-3" />
            {lang === "ar" ? "دليل الاختبار من IMA" : "IMA exam handbook"}
          </a>
        </aside>
            </div>
          </details>
        </nav>

        <section
          data-cma-curriculum-filter
          aria-label={lang === "ar" ? "تصفية المنهج" : "Filter curriculum"}
          className="mt-3 rounded-3xl border border-[#A88765]/20 bg-[#1C1B19] p-5 sm:p-6"
        >
          <div className="flex flex-wrap gap-2">
            {(["part-1", "part-2"] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={part === value}
                onClick={() => {
                  setPart(value);
                  setStudyUnit("all");
                  setDomain("all");
                  setQuery("");
                  setSelectedId(null);
                  setAnswers({});
                  setShowUnitReview(false);
                }}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${part === value ? "bg-[#F5F1EB] text-[#1C1B19]" : "border border-[#A88765]/25 text-[#c9a986] hover:bg-white/[0.05]"}`}
              >
                {lang === "ar"
                  ? value === "part-1"
                    ? "الجزء الأول"
                    : "الجزء الثاني"
                  : value === "part-1"
                    ? "Part 1"
                    : "Part 2"}
              </button>
            ))}
          </div>
          <div
              className="mt-4 flex flex-wrap gap-2"
              aria-label={lang === "ar" ? "الوحدات الدراسية" : "Study units"}
            >
              {(part === "part-1"
                ? [
                  "all",
                  1,
                  2,
                  3,
                  4,
                  5,
                  6,
                  7,
                  8,
                  9,
                  10,
                  11,
                  12,
                  13,
                  14,
                  15,
                  16,
                  17,
                  18,
                  19,
                  20,
                ] as const
                : ["all", "p2-1", "p2-2", "p2-3", "p2-4", "p2-5", "p2-6", "p2-7", "p2-8", "p2-9", "p2-10", "p2-11", "p2-12", "p2-13", "p2-14", "p2-15"] as const
              ).map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={studyUnit === value}
                  onClick={() => {
                    setStudyUnit(value);
                    setDomain("all");
                    setQuery("");
                    setSelectedId(null);
                    setAnswers({});
                    setShowUnitReview(false);
                  }}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition ${studyUnit === value ? "border-[#A88765] bg-[#A88765]/20 text-[#F5F1EB]" : "border-[#A88765]/20 text-[#BDB4AA] hover:text-[#c9a986]"}`}
                >
                  {value === "all"
                    ? lang === "ar"
                      ? "كل الوحدات المنشورة"
                      : "All published units"
                    : lang === "ar"
                      ? `الوحدة ${String(value).replace("p2-", "")}`
                      : `Study Unit ${String(value).replace("p2-", "")}`}
                </button>
              ))}
          </div>
          <label className="relative mt-5 block">
            <Search
              aria-hidden="true"
              className="absolute start-4 top-1/2 size-4 -translate-y-1/2 text-[#7c6045]"
            />
            <span className="sr-only">
              {lang === "ar" ? "ابحث في المنهج" : "Search curriculum"}
            </span>
            <input
              value={query}
              onChange={(event) => { setQuery(event.target.value); setSelectedId(null); setShowUnitReview(false); }}
              placeholder={
                lang === "ar" ? "ابحث عن موضوع أو رمز أو مصطلح…" : "Search topic, code or term…"
              }
              className="w-full rounded-2xl border border-[#A88765]/25 bg-[#F5F1EB] py-3 pe-4 ps-11 text-sm text-[#1C1B19] outline-none placeholder:text-[#82766B] focus-visible:ring-2 focus-visible:ring-[#A88765]"
            />
          </label>
          <div
            className="mt-5 flex flex-wrap gap-2"
            aria-label={lang === "ar" ? "المجالات" : "Domains"}
          >
            <button
              type="button"
              aria-pressed={domain === "all"}
              onClick={() => {
                setDomain("all");
                setSelectedId(null);
                setShowUnitReview(false);
              }}
              className={`rounded-full border px-3 py-2 text-xs font-bold ${domain === "all" ? "border-[#A88765] bg-[#A88765]/20 text-[#F5F1EB]" : "border-[#A88765]/20 text-[#BDB4AA]"}`}
            >
              {lang === "ar" ? "كل المجالات" : "All domains"}
            </button>
            {domains.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={domain === item.id}
                onClick={() => {
                  setDomain(item.id);
                  setSelectedId(null);
                  setShowUnitReview(false);
                }}
                className={`rounded-full border px-3 py-2 text-xs font-bold transition ${domain === item.id ? "border-[#A88765] bg-[#A88765]/20 text-[#F5F1EB]" : "border-[#A88765]/20 text-[#BDB4AA] hover:text-[#c9a986]"}`}
              >
                {item.code} · {item[lang]} · {item.weight}%
              </button>
            ))}
          </div>
        </section>

        <section className="mt-7" aria-label={lang === "ar" ? "موضوعات CMA" : "CMA topics"}>
          <p className="mb-4 text-xs font-semibold text-[#AFA69D]">
            {lang === "ar"
              ? `${filtered.length} موضوع مطابق`
              : `${filtered.length} matching topics`}
          </p>
          {selected ? (
            <div data-cma-active-topic={selected.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#A88765]/25 bg-[#1C1B19] p-3 text-xs font-bold text-[#d8c9b8]">
              <span dir="ltr">{selected.code}</span>
              <button type="button" onClick={closeLesson} aria-controls="cma-study-guide" className="min-h-11 rounded-full border border-[#A88765]/45 px-4 text-[#F5F1EB] focus-visible:outline-2 focus-visible:outline-[#c9a986]">{lang === "ar" ? "العودة إلى الموضوعات" : "Back to topics"}</button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-3xl border border-[#A88765]/20 bg-[#F5F1EB] p-8 text-center text-sm leading-7 text-[#6B6259]">
              {lang === "ar"
                ? "لا توجد موضوعات مطابقة؛ جرّب بحثًا أو مجالًا آخر."
                : "No matching topics. Try another search or domain."}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filtered.map((item) => {
                const count = (topicQuestionCounts[item.id] ?? 0);
                return (
                  <article
                    key={item.id}
                    className="flex flex-col rounded-3xl border border-[#A88765]/25 bg-[#FCFBF9] p-6 text-[#1C1B19]"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span
                        className="rounded-lg bg-[#1C1B19] px-3 py-1.5 text-[#d2b390]"
                        dir="ltr"
                      >
                        {item.code}
                      </span>
                      <span className="rounded-full bg-[#A88765]/15 px-3 py-1.5 text-[#76543F]">
                        {count} {lang === "ar" ? "أسئلة" : "questions"}
                      </span>
                      <span className="rounded-full bg-[#A88765]/15 px-3 py-1.5 text-[#76543F]">
                        {lang === "ar"
                          ? `الوحدة ${String(item.studyUnit).replace("p2-", "")} · القسم ${item.section}`
                          : `Unit ${String(item.studyUnit).replace("p2-", "")} · §${item.section}`}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-black leading-snug">
                      {lang === "ar" ? item.titleAr : item.titleEn}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-[#6B6259]">
                      {lang === "ar" ? item.summaryAr : item.summaryEn}
                    </p>
                    {!guideTopicIds.has(item.id) && (
                      <span className="mt-3 text-xs font-bold text-[#76543F]">
                        {lang === "ar" ? "بنك أسئلة · الشرح قادم" : "Question bank · guide pending"}
                      </span>
                    )}
                    {item.keyFormulas?.slice(0, 1).map((formula) => (
                      <div
                        key={formula.formula}
                        className="mt-5 rounded-2xl bg-[#F5F1EB] p-3 text-xs text-[#76543F]"
                      >
                        <span className="font-bold">
                          {lang === "ar" ? formula.nameAr : formula.nameEn}
                        </span>
                        <code
                          dir="ltr"
                          className="mt-2 block whitespace-normal font-mono leading-6 text-[#1C1B19]"
                        >
                          {formula.formula}
                        </code>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setReviewTarget(null);
                        setRevealedTasks({});
                        setAnswers({});
                        setVisibleQuestions(12);
                        setShowUnitReview(false);
                      }}
                      id={"cma-topic-" + item.id}
                      aria-expanded={false}
                      aria-controls="cma-study-guide"
                      className="mt-5 inline-flex min-h-11 scroll-mt-24 items-center justify-center gap-2 rounded-full bg-[#1C1B19] px-5 py-2 text-xs font-bold text-[#F5F1EB] hover:bg-[#3A332D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A88765]"
                    >
                      <BookOpenText className="size-4" />
                      {lang === "ar"
                        ? "افتح الدليل والأسئلة"
                        : "Open guide and questions"}
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {filtered.length > 0 && !selected && (
          <p className="mt-5 rounded-2xl border border-[#A88765]/25 bg-[#1C1B19] p-4 text-sm leading-7 text-[#d8c9b8]">
            {lang === "ar"
              ? "اختر موضوعًا من الوحدة لقراءة الشرح والأمثلة التطبيقية أولًا، ثم حل أسئلة الموضوع. وفي الجزء الثاني ستجد مراجعة أسئلة الوحدة كاملة بعد الدرس."
              : "Choose a topic to read the explanation and worked examples first, then answer its questions. Part 2 also offers a full unit review after the lesson."}
          </p>
        )}

        {selected && (
          <section
            id="cma-study-guide"
            tabIndex={-1}
            data-cma-lesson-status={lesson ? "ready" : lessonContent.isError ? "error" : "loading"}
            className="mt-4 scroll-mt-20 rounded-3xl border border-[#A88765]/25 bg-[#F5F1EB] p-5 text-[#1C1B19] outline-none focus-visible:ring-2 focus-visible:ring-[#A88765] sm:p-7"
            aria-label={
              lang === "ar" ? `تدريب ${selected.titleAr}` : `${selected.titleEn} practice`
            }
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-black text-[#76543F]" dir="ltr">{selected.code}</p>
              <button type="button" onClick={closeLesson} className="min-h-11 rounded-full border border-[#A88765]/45 px-4 text-xs font-bold text-[#76543F] focus-visible:outline-2 focus-visible:outline-[#A88765]">{lang === "ar" ? "إغلاق التدريب" : "Close practice"}</button>
            </div>
            <h3 className="mt-2 font-display text-2xl font-black">
              {lang === "ar" ? selected.titleAr : selected.titleEn}
            </h3>
            {lang === "ar" && (
              <p className="mt-1 text-sm font-medium text-[#76543F]" dir="ltr">
                {selected.titleEn}
              </p>
            )}
            <p className="mt-2 text-xs leading-6 text-[#76543F]">
              {selected.part === "part-2"
                ? lang === "ar"
                  ? `جليم، الجزء الثاني، الوحدة ${String(selected.studyUnit).replace("p2-", "")}، القسم ${selected.section}، شرح 2024 ص ${selected.guidePages} · ${selected.losRef}`
                  : `Gleim Part 2, Study Unit ${String(selected.studyUnit).replace("p2-", "")}, §${selected.section}, 2024 outline pp. ${selected.guidePages} · ${selected.losRef}`
                : lang === "ar"
                  ? `جليم، الجزء الأول، الوحدة ${selected.studyUnit}، القسم ${selected.section}${guideTopicIds.has(selected.id) ? `، شرح 2024${selected.guidePages ? ` ص ${selected.guidePages}` : ""}` : ""}، بنك الأسئلة 2025 ص ${selected.sourcePages} · ${selected.losRef}`
                  : `Gleim Part 1, Study Unit ${selected.studyUnit}, §${selected.section}${guideTopicIds.has(selected.id) ? `, 2024 outline${selected.guidePages ? ` pp. ${selected.guidePages}` : ""}` : ""}, 2025 MCQ bank pp. ${selected.sourcePages} · ${selected.losRef}`}
            </p>
            <StudyLessonNavigation lang={lang} sections={guide ? [{id:"cma-lesson-explanation",ar:"الشرح",en:"Explanation"},{id:"cma-worked-example",ar:"المثال التطبيقي",en:"Worked example"},{id:"cma-topic-questions",ar:"الأسئلة",en:"Topic questions"}] : [{id:"cma-topic-questions",ar:"الأسئلة",en:"Topic questions"}]} />
            {!lesson ? (
              lessonContent.isError ? (
                <div role="alert" className="mt-6 rounded-2xl border border-[#A88765]/30 bg-white p-4 text-sm">
                  <p>{lang === "ar" ? "تعذر تحميل الشرح. لم تتغير إجاباتك أو تقدمك." : "Unable to load the lesson. Your answers and progress are unchanged."}</p>
                  <button type="button" className="mt-2 min-h-11 rounded-lg border border-[#A88765]/40 px-3 font-bold" onClick={()=>void lessonContent.refetch()}>{lang === "ar" ? "إعادة تحميل الشرح" : "Retry lesson"}</button>
                </div>
              ) : <p role="status" className="mt-6 rounded-2xl bg-white p-4 text-sm">{lang === "ar" ? "جارٍ تحميل الشرح…" : "Loading lesson content…"}</p>
            ) : guide ? (
              <>
                {beginnerNote && (
                  <div className="mt-6 rounded-2xl border border-[#A88765]/30 bg-white p-5 sm:p-6" dir={lang === "ar" ? "rtl" : "ltr"}>
                    <p className="text-xs font-black tracking-wide text-[#76543F]">
                      {lang === "ar" ? "المرحلة 1 · الفكرة ببساطة" : "Step 1 · Get the idea"}
                    </p>
                    <h4 className="mt-2 font-display text-xl font-black">
                      {lang === "ar" ? "الشرح ببساطة" : "In plain language"}
                    </h4>
                    <p className="mt-3 text-base leading-9 text-[#40382F]">
                      {beginnerNote.idea[lang]}
                    </p>
                    {beginnerNote.example && (
                      <div className="mt-5 rounded-xl border border-[#A88765]/25 bg-[#F5F1EB] p-4 sm:p-5">
                        <h5 className="font-display text-base font-black text-[#76543F]">
                          {lang === "ar" ? "مثال سهل — الحل خطوة بخطوة" : "Simple example — step by step"}
                        </h5>
                        <p className="mt-3 text-sm leading-8 text-[#40382F]">
                          {beginnerNote.example.scenario[lang]}
                        </p>
                        <ol className="mt-4 list-decimal space-y-2 ps-6 text-sm leading-8 text-[#40382F]">
                          {beginnerNote.example.steps[lang].map((step, index) => (
                            <li key={index}><CmaFormulaText text={step} /></li>
                          ))}
                        </ol>
                        <p className="mt-4 border-t border-[#A88765]/25 pt-3 text-sm font-semibold leading-8 text-[#604831]">
                          {lang === "ar" ? "ماذا تعلمنا؟ " : "Takeaway: "}
                          {beginnerNote.example.takeaway[lang]}
                        </p>
                      </div>
                    )}
                    <p className="mt-4 text-xs leading-6 text-[#76543F]">
                      {lang === "ar"
                        ? "بعد فهم الفكرة أو حل المثال، أكمل الشرح التفصيلي والقوانين والحالة التطبيقية، ثم أسئلة هذا الموضوع فقط."
                        : "After the introductory idea or example, continue to the detailed lesson, formulas, worked case and this topic’s questions."}
                    </p>
                  </div>
                )}
                <details className="mt-5 rounded-2xl border border-[#A88765]/25 bg-white/80 p-4 sm:p-5" dir={lang === "ar" ? "rtl" : "ltr"}>
                  <summary className="cursor-pointer text-sm font-bold leading-7 text-[#76543F]">
                    {lang === "ar"
                      ? "مصطلحات تساعدك في فهم الموضوع (اضغط للعرض)"
                      : "Key terms for understanding this topic (expand)"}
                  </summary>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    {lesson.groupCmaGlossaryTerms(lesson.CMA_DOMAIN_GLOSSARY[selected.domain]).map(({ key, primary: term, variants }) => (
                      <div key={key} className="rounded-xl border border-[#A88765]/15 bg-[#F5F1EB] p-4">
                        <dt className="text-sm font-black leading-7 text-[#40382F]">
                          {lang === "ar" ? term.ar : term.en}
                        </dt>
                        {lang === "ar" && <p className="mt-1 text-xs text-[#76543F]" dir="ltr">{term.en}</p>}
                        <dd className="mt-2 text-sm leading-7 text-[#554C44]">
                          {lang === "ar" ? term.meaningAr : term.meaningEn}
                        </dd>
                        {term.exampleAr && term.exampleEn && (
                          <dd className="mt-3 border-t border-[#A88765]/20 pt-3 text-xs leading-7 text-[#604831]">
                            <span className="block font-bold">{lang === "ar" ? "مثال تطبيقي" : "Applied example"}</span>
                            <CmaFormulaText text={lang === "ar" ? term.exampleAr : term.exampleEn} />
                          </dd>
                        )}
                        {variants.map(({ key: variantKey, term: variant }) => (
                          <dd key={variantKey} className="mt-3 border-t border-[#A88765]/20 pt-3 text-xs leading-7 text-[#604831]">
                            <span className="block font-bold">
                              {lang === "ar" ? "تعريف إضافي" : "Additional definition"}
                            </span>
                            <span className="block font-semibold">
                              {lang === "ar" ? variant.ar : variant.en}
                            </span>
                            {lang === "ar" && <span className="block" dir="ltr">{variant.en}</span>}
                            <span className="block">{lang === "ar" ? variant.meaningAr : variant.meaningEn}</span>
                            {variant.exampleAr && variant.exampleEn && (
                              <>
                                <span className="block font-bold">{lang === "ar" ? "مثال تطبيقي" : "Applied example"}</span>
                                <CmaFormulaText text={lang === "ar" ? variant.exampleAr : variant.exampleEn} />
                              </>
                            )}
                          </dd>
                        ))}
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 text-xs leading-6 text-[#76543F]">
                    {lang === "ar"
                      ? "هذه مصطلحات أساسية في المجال وليست تعريفات لجميع كلمات هذا الدرس."
                      : "These are key terms for the broader domain, not a definition of every term in this lesson."}
                  </p>
                </details>
                <details className="mt-5 rounded-2xl border border-[#A88765]/25 bg-white/80 p-4 sm:p-5" dir={lang === "ar" ? "rtl" : "ltr"}>
                  <summary className="cursor-pointer text-sm font-bold leading-7 text-[#76543F]">
                    {lang === "ar" ? "مراجعة سريعة للمجال والأخطاء الشائعة" : "Domain quick review and common mistakes"}
                  </summary>
                  <dl className="mt-4 space-y-3">
                    {([
                      ["principle", lang === "ar" ? "الفكرة الأساسية" : "Key principle"],
                      ["rule", lang === "ar" ? "القانون أو القاعدة" : "Formula or rule"],
                      ["trap", lang === "ar" ? "خطأ شائع في الاختبار" : "Common exam trap"],
                    ] as const).map(([key, title]) => (
                      <div key={key} className="rounded-xl border border-[#A88765]/15 bg-[#F5F1EB] p-3 sm:p-4">
                        <dt className="text-sm font-bold leading-7 text-[#40382F]">{title}</dt>
                        <dd className="mt-1 text-sm leading-7 text-[#554C44]">
                          <CmaFormulaText text={lesson.CMA_DOMAIN_REVISION[selected.domain][key][lang]} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-4 rounded-xl border border-[#A88765]/25 p-3 sm:p-4">
                    <h5 className="text-sm font-bold text-[#40382F]">{lang === "ar" ? "قارن بين المفاهيم" : "Compare the concepts"}</h5>
                    <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                      {([lesson.CMA_DOMAIN_REVISION[selected.domain].comparison.first, lesson.CMA_DOMAIN_REVISION[selected.domain].comparison.second]).map((concept) => (
                        <div key={concept.title.en} className="min-w-0 rounded-lg bg-[#F5F1EB] p-3">
                          <dt className="text-sm font-bold leading-7 text-[#40382F]">{concept.title[lang]}</dt>
                          <dd className="mt-1 text-sm leading-7 text-[#554C44]"><CmaFormulaText text={concept.description[lang]} /></dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-3 text-sm leading-7 text-[#604831]">
                      <span className="font-bold">{lang === "ar" ? "الفرق الأساسي: " : "Key distinction: "}</span>
                      <CmaFormulaText text={lesson.CMA_DOMAIN_REVISION[selected.domain].comparison.distinction[lang]} />
                    </p>
                  </div>
                  <div className="mt-4 rounded-xl border border-[#A88765]/25 p-3 sm:p-4">
                    <h5 className="text-sm font-bold text-[#40382F]">{lang === "ar" ? "اختبر فهمك" : "Check your understanding"}</h5>
                    <p className="mt-2 text-sm leading-7 text-[#554C44]">
                      <CmaFormulaText text={lesson.CMA_DOMAIN_REVISION[selected.domain].prompt[lang]} />
                    </p>
                    <details key={selected.domain + lang} className="mt-3">
                      <summary className="cursor-pointer text-sm font-bold text-[#76543F]">
                        {lang === "ar" ? "عرض الحل بعد المحاولة" : "Reveal solution after trying"}
                      </summary>
                      <p className="mt-2 text-sm leading-7 text-[#554C44]">
                        <CmaFormulaText text={lesson.CMA_DOMAIN_REVISION[selected.domain].answer[lang]} />
                      </p>
                    </details>
                  </div>
                  <CmaDeferredTool lang={lang} key={selected.domain + lang}><CmaDomainFlashcards domain={selected.domain} lang={lang} /></CmaDeferredTool>
                  <p className="mt-3 text-xs leading-6 text-[#76543F]">
                    {lang === "ar" ? "ملخص تعليمي للمجال وليس بديلًا عن دراسة الموضوع كاملًا." : "A domain-level study aid, not a substitute for the full lesson."}
                  </p>
                </details>
                <div id="cma-lesson-explanation" className="scroll-mt-24" />
                {beginnerNote && (
                  <h4 className="mt-8 font-display text-lg font-black text-[#76543F]">
                    {lang === "ar" ? "المرحلة 2 · الشرح المتعمق والتطبيقات" : "Step 2 · Detailed explanation and applications"}
                  </h4>
                )}
                {(
                  [
                    [
                      lang === "ar" ? "النطاق وأهداف التعلم" : "Scope and outcomes",
                      guide.scope[lang],
                    ],
                    [lang === "ar" ? "المفاهيم الأساسية" : "Core concepts", guide.concepts[lang]],
                  ] as const
                ).map(([title, content]) => (
                  <div key={title} className="mt-6 border-t border-[#A88765]/25 pt-5">
                    <h4 className="font-display text-lg font-black">{title}</h4>
                    <p className="mt-3 whitespace-pre-line text-base leading-9 text-[#554C44]">
                      {content}
                    </p>
                  </div>
                ))}
                {guide.lessonSections?.map((section) => (
                  <div
                    key={section.heading.en}
                    className="mt-6 rounded-2xl border border-[#A88765]/25 bg-white/70 p-5"
                  >
                    <h4 className="font-display text-lg font-black text-[#76543F]">
                      {section.heading[lang]}
                    </h4>
                    <p className="mt-3 whitespace-pre-line text-base leading-9 text-[#554C44]">
                      {section.body[lang]}
                    </p>
                  </div>
                ))}
                {(
                  [
                    [
                      lang === "ar" ? "خطوات التطبيق" : "Application workflow",
                      guide.workflow[lang],
                    ],
                    [lang === "ar" ? "أخطاء شائعة" : "Common pitfalls", guide.pitfalls[lang]],
                  ] as const
                ).map(([title, content]) => (
                  <div key={title} className="mt-6 border-t border-[#A88765]/25 pt-5">
                    <h4 className="font-display text-lg font-black">{title}</h4>
                    <p className="mt-3 whitespace-pre-line text-base leading-9 text-[#554C44]">
                      {content}
                    </p>
                  </div>
                ))}
                {selected.keyFormulas?.map((formula) => (
                  <div
                    key={formula.formula}
                    className="mt-4 flex flex-col gap-2 rounded-2xl border border-[#A88765]/25 bg-white p-4 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <span className="inline-flex items-center gap-2 text-xs font-black text-[#76543F]">
                      <Calculator className="size-4" />
                      {lang === "ar" ? formula.nameAr : formula.nameEn}
                    </span>
                    <code dir="ltr" className="break-words font-mono text-xs leading-6 sm:text-sm">
                      {formula.formula}
                    </code>
                  </div>
                ))}
                <div id="cma-worked-example" className="mt-7 scroll-mt-24 rounded-2xl bg-[#1C1B19] p-5 text-[#FCFBF9]">
                  <h4 className="font-display text-lg font-black text-[#d2b390]">
                    {lang === "ar" ? guide.practicalCase.titleAr : guide.practicalCase.titleEn}
                  </h4>
                  <p className="mt-3 text-sm leading-8">
                    {lang === "ar"
                      ? guide.practicalCase.scenarioAr
                      : guide.practicalCase.scenarioEn}
                  </p>
                  <p className="mt-4 border-t border-[#A88765]/30 pt-4 text-sm leading-8 text-[#d8c9b8]">
                    {lang === "ar"
                      ? guide.practicalCase.solutionAr
                      : guide.practicalCase.solutionEn}
                  </p>
                </div>
                {editorial && (
                  <aside
                    className="mt-7 rounded-2xl border border-[#A88765]/35 bg-white p-5 sm:p-6"
                    aria-label={lang === "ar" ? "تنبيه علمي وفحص الفهم" : "Editorial precision and understanding check"}
                    dir={lang === "ar" ? "rtl" : "ltr"}
                  >
                    <p className="text-xs font-black text-[#76543F]">
                      {lang === "ar" ? "مراجعة علمية · متى تتغير الإجابة؟" : "Editorial review · When does the answer change?"}
                    </p>
                    <h4 className="mt-2 font-display text-lg font-black text-[#40382F]">
                      {editorial.title[lang]}
                    </h4>
                    <p className="mt-3 whitespace-pre-line text-base leading-9 text-[#554C44]">
                      {editorial.explanation[lang]}
                    </p>
                    <p className="mt-4 rounded-xl bg-[#F5F1EB] p-4 text-sm leading-8 text-[#554C44]">
                      <strong className="text-[#76543F]">
                        {lang === "ar" ? "انتبه للخطأ الشائع: " : "Common pitfall: "}
                      </strong>
                      {editorial.trap[lang]}
                    </p>
                    <div className="mt-5 border-t border-[#A88765]/25 pt-4">
                      <p className="text-sm font-black text-[#40382F]">
                        {lang === "ar" ? "اختبر فهمك قبل الأسئلة" : "Check your understanding before the questions"}
                      </p>
                      <p className="mt-2 text-sm leading-8 text-[#554C44]">{editorial.check[lang]}</p>
                      <details className="mt-3 rounded-xl border border-[#A88765]/25 bg-[#F5F1EB] p-4">
                        <summary className="cursor-pointer text-sm font-bold text-[#76543F]">
                          {lang === "ar" ? "اعرض الإجابة المفسرة" : "Show the explained answer"}
                        </summary>
                        <p className="mt-3 text-sm leading-8 text-[#40382F]">
                          {editorial.answer[lang]}
                        </p>
                      </details>
                    </div>
                  </aside>
                )}
              </>
            ) : (
              <p className="mt-6 rounded-2xl border border-[#A88765]/30 bg-white p-4 text-sm leading-7 text-[#554C44]">
                {lang === "ar"
                  ? "تدريب الوحدة متاح الآن. سيضاف دليل الشرح والحالة التطبيقية عند وصول كتاب الوحدة."
                  : "Unit practice is available now. The study guide and worked case will follow with the unit textbook."}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
            <h4 id="cma-topic-questions" className="scroll-mt-24 flex items-center gap-2 font-display text-lg font-black">
              <CircleHelp className="size-5 text-[#76543F]" />
              {lang === "ar" ? "المرحلة 3 · تدرب على أسئلة هذا الموضوع" : "Step 3 · Practice this topic"}
            </h4>
            <button type="button" onClick={()=>jumpToStudySection("cma-study-guide")} className="min-h-10 rounded-xl border border-[#A88765]/35 px-3 text-xs font-bold text-[#76543F]">{lang === "ar" ? "بداية الدرس" : "Back to lesson start"}</button>
            </div>
            <div className="mt-4 space-y-4" data-cma-practice-progress-ready={practiceProgress.ready ? "true" : "false"} data-cma-unit-bank={String(selectedUnit)} data-bank-status={unitReady ? "ready" : unitBank.isError ? "error" : "loading"} aria-busy={!unitReady && !unitBank.isError}>
              {!unitReady && (unitBank.isError ? (
                <div role="alert" className="rounded-2xl border border-[#A88765]/30 bg-white p-4 text-sm">
                  <p>{lang === "ar" ? "تعذر تحميل أسئلة الوحدة. لم تتغير إجاباتك." : "Unable to load this unit's questions. Your answers have not changed."}</p>
                  <button type="button" className="mt-2 min-h-11 rounded-lg border border-[#A88765]/40 px-3 font-bold" onClick={() => void unitBank.refetch()}>{lang === "ar" ? "إعادة المحاولة" : "Retry"}</button>
                </div>
              ) : <p role="status" className="rounded-2xl bg-white p-4 text-sm">{lang === "ar" ? "جارٍ تحميل أسئلة الوحدة…" : "Loading unit questions…"}</p>)}
              {unitReady && questions.length === 0 && <p className="rounded-2xl bg-white p-4 text-sm">{lang === "ar" ? "لا توجد أسئلة لهذا الموضوع." : "No questions for this topic."}</p>}
              {questions.slice(0, visibleQuestions).map((q, index) => (
                <CmaTranslatedQuestion key={q.id} question={q} lang={lang} revealExplanation={answers[q.id] !== undefined}>
                  {(view) => (
                    <article id={"cma-practice-" + q.id} tabIndex={-1} data-practice-question={q.id} data-scorable={isCmaScorableQuestion(q)} className="rounded-2xl border border-[#A88765]/25 bg-white p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-[#76543F]">
                      {lang === "ar" ? `السؤال ${index + 1}` : `Question ${index + 1}`}
                    </span>
                    <span className="text-xs text-[#82766B]">{q.difficulty}</span>
                  </div>
                  {view.control}
                  {q.sourceLanguage === "en" && lang === "ar" && !view.translated && (
                    <p className="mt-2 text-xs leading-6 text-[#76543F]">
                      {q.id.startsWith("cma-p2-2019-concept-")
                        ? "سؤال تدريبي أصلي بالإنجليزية مستند إلى مفاهيم مذكرة 2019، وليس من أسئلة Gleim. العربية متاحة عبر الترجمة."
                        : q.id.startsWith("IMA2024-P2-")
                          ? "سؤال رسمي سابق صادر عن ICMA 2024 بالإنجليزية، والترجمة العربية متاحة عند الطلب."
                          : "السؤال من الكتاب باللغة الإنجليزية؛ الترجمة العربية قيد المراجعة."}
                    </p>
                  )}
                  {q.sourcePage !== undefined && (
                    <p className="mt-2 text-xs text-[#76543F]">
                      {lang === "ar"
                        ? q.id.startsWith("IMA2024-P2-") ? `ICMA 2024 · الصفحة ${q.sourcePage}` : `جليم 2025 · الصفحة ${q.sourcePage}`
                        : q.id.startsWith("IMA2024-P2-") ? `ICMA © 2024 · PDF p. ${q.sourcePage}` : `Gleim 2025 · p. ${q.sourcePage}`}
                    </p>
                  )}
                  {q.sourceOptionDuplicate && (
                    <p className="mt-2 rounded-lg border border-amber-500/40 bg-amber-50 p-3 text-xs text-amber-900">
                      {lang === "ar"
                        ? "يحتوي المصدر الأصلي من ICMA على اختيارين متطابقين لهذا السؤال؛ لم نغيّر نصهما."
                        : "ICMA source has two identical choices for this item; they are preserved verbatim."}
                    </p>
                  )}
                  {q.sourceLayoutReview && (
                    <p className="mt-2 rounded-lg border border-amber-500/40 bg-amber-50 p-3 text-xs text-amber-900">
                      {sourceReview.data?.(q.id)?.message[lang] ??
                        (lang === "ar"
                          ? "مراجعة مصدر مطلوبة: قد تحتاج بيانات السؤال أو تنسيقها أو إجابته إلى مطابقة الصفحة الأصلية. المقارنة بمفتاح الإجابة مبدئية وليست درجة معتمدة."
                          : "Source review required: the question data, layout or answer may need comparison with the original page. The answer-key comparison is provisional and unscored.")}
                    </p>
                  )}
                  {q.id === "cma-gleim-2025-vol2-su14-s5-q010" && monteroPriorCase && (
                    <details open className="mt-3 rounded-xl border border-[#A88765]/30 bg-[#F5F1EB] p-4">
                      <summary className="cursor-pointer text-sm font-bold text-[#76543F]">
                        {lang === "ar" ? "بيانات حالة مونتيرو من السؤال السابق" : "Montero case data from the preceding question"}
                      </summary>
                      <p dir={lang === "ar" ? "rtl" : "ltr"} className="mt-3 whitespace-pre-wrap text-sm leading-7 text-[#40382F]">
                        {monteroPriorCase.question[lang]}
                      </p>
                    </details>
                  )}
                  {q.sourceTextStatus === "reconstructed" && (
                    <p className="mt-2 text-xs text-[#76543F]">
                      {lang === "ar"
                        ? "يوجد خيار ناقص في ملف المصدر؛ أضيف بديل تدريبي مع تمييزه للمراجعة."
                        : "The source PDF omits a choice; an independently written practice distractor has been marked for review."}
                    </p>
                  )}
                  <CmaReadableText text={view.question} direction={view.direction}
                    allowTables={q.sourceArabicStatus === "draft" && view.direction === "rtl" && !q.sourceLayoutReview}
                    className="mt-3 text-sm font-bold leading-7" />
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {view.choices.map((choice, choiceIndex) => {
                      const revealed = answers[q.id] !== undefined;
                      const scorable = isCmaScorableQuestion(q);
                      const correct = revealed && scorable && choiceIndex === q.answerIndex;
                      const wrong = revealed && scorable && choiceIndex === answers[q.id] && !correct;
                      const provisional = revealed && !scorable && (choiceIndex === q.answerIndex || choiceIndex === answers[q.id]);
                      return (
                        <button
                          key={choiceIndex}
                          type="button"
                          data-practice-choice={choiceIndex}
                          disabled={revealed || !practiceProgress.ready}
                          onClick={() => {
                            if (revealed || !practiceProgress.ready) return;
                            practiceProgress.record(q, choiceIndex);
                            setAnswers((previous) => ({ ...previous, [q.id]: choiceIndex }));
                          }}
                          className={`min-h-11 rounded-xl border px-4 py-3 text-start text-sm leading-6 transition focus-visible:outline-2 focus-visible:outline-[#A88765] ${correct ? "border-emerald-600 bg-emerald-50 text-emerald-900" : wrong ? "border-red-500 bg-red-50 text-red-900" : provisional ? "border-amber-500 bg-amber-50 text-amber-900" : "border-[#A88765]/25 hover:border-[#A88765] disabled:opacity-70"}`}
                        >
                          <span
                            dir={view.direction}
                            className="whitespace-pre-wrap"
                          >
                            {choice}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {answers[q.id] !== undefined && (
                    <div
                      role="status"
                      className="mt-4 rounded-xl bg-[#F5F1EB] p-4 text-sm leading-7"
                    >
                      <span className="inline-flex items-center gap-2 font-bold">
                        {!isCmaScorableQuestion(q) ? (
                          <CircleHelp className="size-4 text-amber-700" />
                        ) : answers[q.id] === q.answerIndex ? (
                          <CheckCircle2 className="size-4 text-emerald-700" />
                        ) : (
                          <XCircle className="size-4 text-red-700" />
                        )}
                        {q.sourceLayoutReview
                          ? lang === "ar" ? "مقارنة بمفتاح مصدر قيد المراجعة" : "Compared with provisional source key"
                          : lang === "ar"
                            ? answers[q.id] === q.answerIndex ? "إجابة صحيحة" : "إجابة غير صحيحة"
                            : answers[q.id] === q.answerIndex ? "Correct" : "Incorrect"}
                      </span>
                      <CmaReadableText text={view.explanation} direction={view.direction}
                        allowTables={q.sourceArabicStatus === "draft" && view.direction === "rtl" && !q.sourceLayoutReview}
                        className="mt-2" />
                      {q.sourceLayoutReview && (
                        <p role="status" className="mt-2 text-xs font-bold text-amber-900">
                          {lang === "ar"
                            ? "هذه مقارنة مبدئية لأن بيانات المصدر أو تنسيقه أو مفتاحه لم تُحسم مراجعتها؛ ليست نتيجة اختبار معتمدة."
                            : "Provisional comparison only: source data, layout or answer key still needs review. This is not a scored result."}
                        </p>
                      )}
                      {isCmaScorableQuestion(q) && <CmaDeferredTool lang={lang}><CmaAnswerSupport question={q} lang={lang} isCorrect={answers[q.id] === q.answerIndex} /></CmaDeferredTool>}
                      {q.answerStatus === "inferred" && (
                        <p className="mt-2 text-xs text-[#76543F]">
                          {lang === "ar"
                            ? "الإجابة مستنتجة؛ لا يذكر الملف المرفق حل هذا السؤال."
                            : "Answer inferred: the supplied PDF does not give a solution."}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setAnswers((previous) => {
                            const next = { ...previous };
                            delete next[q.id];
                            return next;
                          })
                        }
                        className="mt-3 text-xs font-bold text-[#76543F] underline"
                      >
                        {lang === "ar" ? "أعد المحاولة" : "Try again"}
                      </button>
                    </div>
                  )}
                </article>
                  )}
                </CmaTranslatedQuestion>
              ))}
            </div>
            {visibleQuestions < questions.length && (
              <button
                type="button"
                onClick={() => setVisibleQuestions((count) => count + 12)}
                className="mt-5 rounded-full border border-[#A88765] px-5 py-2 text-sm font-bold text-[#76543F]"
              >
                {lang === "ar"
                  ? `عرض 12 سؤالًا إضافيًا (${questions.length - visibleQuestions} متبقٍ)`
                  : `Show 12 more (${questions.length - visibleQuestions} remaining)`}
              </button>
            )}
          </section>
        )}

        {(lesson?.CMA_STUDY_UNIT_CASES ?? []).filter(
            (item) => selected !== null && item.studyUnit === selected.studyUnit,
          ).map((item) => (
            <section
              key={`${item.studyUnit}-${item.title.en}`}
              className="mt-7 rounded-3xl border border-[#A88765]/25 bg-[#1C1B19] p-6 text-[#FCFBF9] sm:p-9"
              aria-label={item.title[lang]}
            >
              <span className="text-xs font-bold text-[#c9a986]">
                {lang === "ar"
                  ? `تدريب حالات · الوحدة ${String(item.studyUnit).replace("p2-", "")}`
                  : `Case practice · Unit ${String(item.studyUnit).replace("p2-", "")}`}
              </span>
              <h3 className="mt-2 font-display text-2xl font-black">{item.title[lang]}</h3>
              <p className="mt-4 whitespace-pre-line text-sm leading-8 text-[#d8c9b8]">
                {item.scenario[lang]}
              </p>
              <div className="mt-6 space-y-3">
                {item.tasks.map((task, index) => {
                  const key = `${item.studyUnit}-${item.title.en}-${index}`;
                  return (
                    <div key={key} className="rounded-2xl border border-[#A88765]/30 p-4">
                      <p className="text-sm font-bold leading-7">
                        {index + 1}. {task.prompt[lang]}
                      </p>
                      <button
                        type="button"
                        aria-expanded={Boolean(revealedTasks[key])}
                        onClick={() =>
                          setRevealedTasks((previous) => ({ ...previous, [key]: !previous[key] }))
                        }
                        className="mt-3 min-h-11 rounded-full border border-[#A88765]/50 px-4 py-2 text-xs font-bold text-[#d2b390] focus-visible:outline-2 focus-visible:outline-[#c9a986]"
                      >
                        {lang === "ar"
                          ? revealedTasks[key]
                            ? "إخفاء الحل"
                            : "أظهر الحل"
                          : revealedTasks[key]
                            ? "Hide solution"
                            : "Show solution"}
                      </button>
                      {revealedTasks[key] && (
                        <p className="mt-3 whitespace-pre-line border-t border-[#A88765]/25 pt-3 text-sm leading-8 text-[#d8c9b8]">
                          {task.solution[lang]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

        {part === "part-2" && selected?.part === "part-2" && (
          <section className="mt-7 rounded-3xl border border-[#A88765]/25 bg-[#1C1B19] p-5 text-[#FCFBF9] sm:p-7">
            <h3 className="font-display text-xl font-black text-[#d2b390]">
              {lang === "ar"
                ? `مراجعة أسئلة الوحدة ${String(selected.studyUnit).replace("p2-", "")}`
                : `Study Unit ${String(selected.studyUnit).replace("p2-", "")} — comprehensive review`}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#D4C9BB]">
              {lang === "ar"
                ? "بعد شرح الموضوع والمثال التطبيقي وأسئلته، يمكنك فتح مراجعة اختيارية تجمع أسئلة الوحدة المحددة فقط، بما فيها أسئلة ICMA المصنفة تحتها."
                : "After the lesson, worked example and topic questions, optionally open the full question review for this study unit only, including its classified ICMA questions."}
            </p>
            <button
              type="button"
              aria-expanded={showUnitReview}
              aria-controls="cma-part2-all-questions"
              disabled={!unitReady}
              onClick={() => setShowUnitReview((open) => !open)}
              className="mt-4 min-h-11 rounded-full border border-[#A88765] bg-[#F5F1EB] px-5 py-2 text-sm font-bold text-[#1C1B19] transition hover:bg-[#e7dccd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A88765]"
            >
              {lang === "ar"
                ? showUnitReview ? "إخفاء مراجعة الوحدة" : "عرض كل أسئلة هذه الوحدة"
                : showUnitReview ? "Hide unit review" : "Show all questions for this unit"}
            </button>
          </section>
        )}

        {part === "part-2" && selected?.part === "part-2" && showUnitReview && unitReady && unitBank.data && (
          <CmaDeferredTool lang={lang} key={selected.studyUnit}>
          <CmaPart2OnlineBank
            key={selected.studyUnit}
            lang={lang}
            studyUnit={selected.studyUnit}
            questions={unitBank.data}
          />
          </CmaDeferredTool>
        )}

        {selected && <button type="button" onClick={closeLesson} className="mt-5 min-h-11 rounded-full border border-[#A88765]/50 px-5 text-sm font-bold text-[#F5F1EB] focus-visible:outline-2 focus-visible:outline-[#c9a986]">{lang === "ar" ? "العودة إلى قائمة الموضوعات" : "Return to topic list"}</button>}

        {part === "part-2" && (
          <section
            className="mt-7 rounded-3xl border border-[#A88765]/25 bg-[#FCFBF9] p-5 text-[#1C1B19] sm:p-7"
            aria-label={lang === "ar" ? "مصادر أسئلة CMA الجزء الثاني" : "CMA Part 2 practice sources"}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-black">
                  {lang === "ar" ? "مصادر اختبارات الجزء الثاني" : "Part 2 external practice sources"}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#6B6259]">
                  {lang === "ar"
                    ? "روابط لمصادر إضافية خارج المنصة، وتظهر بعد الدروس والتدريبات حتى لا تقاطع تسلسل الشرح."
                    : "Extra external resources, placed after the lessons and unit questions so they do not interrupt the learning sequence."}
                </p>
              </div>
              <span className="rounded-full bg-[#A88765]/15 px-3 py-1 text-xs font-bold text-[#76543F]">
                {CMA_PART2_PRACTICE_SOURCES.length} {lang === "ar" ? "مصادر" : "sources"}
              </span>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {CMA_PART2_PRACTICE_SOURCES.map((source) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-2xl border border-[#A88765]/25 bg-white p-4 transition hover:border-[#A88765]/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#76543F]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <strong className="text-sm leading-6">
                      {lang === "ar" ? source.titleAr : source.titleEn}
                    </strong>
                    <ExternalLink className="mt-1 size-4 shrink-0 text-[#76543F] transition group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-2 text-xs leading-6 text-[#6B6259]">
                    {lang === "ar" ? source.accessAr : source.accessEn}
                  </p>
                  <p className="mt-2 text-xs font-semibold leading-5 text-[#76543F]">
                    {lang === "ar" ? source.rightsAr : source.rightsEn}
                  </p>
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs leading-6 text-[#6B6259]">
              {lang === "ar"
                ? "بنك المنصة يجمع أسئلة تدريبية من تأليف مستقل وأسئلة ICMA الرسمية السابقة لعام 2024 مع بيان المصدر. الروابط أعلاه لمصادر إضافية."
                : "The site includes independently authored practice and credited retired ICMA 2024 questions. The links above provide additional external resources."}
            </p>
          </section>
        )}

        <footer className="mt-8 rounded-2xl border border-[#A88765]/20 bg-[#1C1B19] p-5 text-xs leading-6 text-[#BDB4AA]">
          <p>
            {lang === "ar"
              ? "تتضمن المنصة أسئلة تدريبية من تأليف مستقل، وأسئلة من Gleim 2025 للجزء الأول، إضافة إلى أسئلة CMA الرسمية السابقة من حزمة ICMA © 2024 للجزء الثاني. نسب المحتوى إلى الناشر لا يعني ارتباط الموقع رسميًا بالمعهد؛ أكد مالك الموقع حصوله على إذن إعادة النشر."
              : "The site contains independently authored practice, Gleim 2025 Part 1 questions, and ICMA © 2024 retired official Part 2 practice questions, credited to their publisher. The site is not affiliated with or endorsed by IMA; the site owner confirms permission to republish."}
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-[#c9a986]">
            <a
              href={CMA_OUTLINE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 underline"
            >
              <ExternalLink className="size-3" />
              {lang === "ar" ? "مخطط المحتوى الرسمي" : "Official content outline"}
            </a>
            <a
              href={CMA_LOS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 underline"
            >
              <ExternalLink className="size-3" />
              {lang === "ar" ? "أهداف التعلم الرسمية" : "Official learning outcomes"}
            </a>
            <a
              href={CMA_IR_FRAMEWORK_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 underline"
            >
              <ExternalLink className="size-3" />
              {lang === "ar"
                ? "إطار التقرير المتكامل الرسمي"
                : "Official Integrated Reporting Framework"}
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
