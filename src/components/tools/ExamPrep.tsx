import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { StatTile } from "@/components/StatTile";
import {
  GraduationCap,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronLeft,
  Upload,
  RefreshCw,
  BookOpen,
  Trophy,
  Loader2,
  Trash2,
  Cloud,
  CloudOff,
  AlertCircle,
} from "lucide-react";
import { SEED_QUESTIONS, TRACKS, type ExamQuestion, type ExamTrack } from "@/lib/exam-bank";
import { extractExamQuestions } from "@/lib/exam.functions";
import { IFRS_LOCAL_QUESTIONS } from "@/data/ifrs-question-bank";
import { CmaTranslatedQuestion } from "@/components/library/CmaTranslatedQuestion";
import { CmaReadableText } from "@/components/library/CmaReadableText";
import { getCmaUnit14SourceReview } from "@/lib/cma-unit14-source-review";
import { getCmaUnit15SourceReview } from "@/lib/cma-unit15-source-review";
import { getCmaUnit16SourceReview } from "@/lib/cma-unit16-source-review";
import { getCmaUnit17SourceReview } from "@/lib/cma-unit17-source-review";
import { getCmaUnit18SourceReview } from "@/lib/cma-unit18-source-review";
import { getCmaUnit19SourceReview } from "@/lib/cma-unit19-source-review";
import { getCmaUnit20SourceReview } from "@/lib/cma-unit20-source-review";
import { isCmaScorableQuestion, splitCmaQuizSourceReview, summarizeCmaReview } from "@/lib/cma-source-review.shared";
import type { CmaStudyUnit } from "@/data/cma-topics";

const BUILT_IN_QUESTIONS: ExamQuestion[] = (() => {
  const m = new Map<string, ExamQuestion>();
  for (const q of SEED_QUESTIONS) m.set(q.id, q);
  for (const q of IFRS_LOCAL_QUESTIONS) m.set(q.id, { ...q, track: "IFRS" });
  return [...m.values()];
})();
const EMPTY_QUESTIONS: ExamQuestion[] = [];
import {
  listExamQuestions,
  addExamQuestions,
  listAdminExamQuestions,
  updateExamQuestionStatus,
  updateExamQuestion,
  deleteMyExamQuestion,
} from "@/lib/exam-questions.functions";
import { supabase } from "@/integrations/supabase/client";
import type { Lang } from "@/lib/i18n";
import { readQuestionImportFile } from "@/features/exams/importPipeline";
import { filterDuplicatePreview } from "@/features/exams/duplicatePreview";

const STORAGE_KEY = "exam-bank-custom";

function loadLocal(): ExamQuestion[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ExamQuestion[]) : [];
  } catch {
    return [];
  }
}

function saveLocal(qs: ExamQuestion[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(qs));
  } catch {
    /* noop */
  }
}

export function ExamPrep({ lang }: { lang: Lang }) {
  const [track, setTrack] = useState<ExamTrack>("IFRS");
  const [cmaUnit, setCmaUnit] = useState<"all" | CmaStudyUnit>("all");
  const [local, setLocal] = useState<ExamQuestion[]>([]);
  const [mode, setMode] = useState<"quiz" | "upload">("quiz");
  const [current, setCurrent] = useState(0);
  const [attempts, setAttempts] = useState<Record<string, number>>({});
  const [includeSourceReview, setIncludeSourceReview] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Upload state
  const [uploadText, setUploadText] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const extract = useServerFn(extractExamQuestions);
  const list = useServerFn(listExamQuestions);
  const addQs = useServerFn(addExamQuestions);
  const listAdminQs = useServerFn(listAdminExamQuestions);
  const updateStatus = useServerFn(updateExamQuestionStatus);
  const updateQuestion = useServerFn(updateExamQuestion);
  const deleteQuestion = useServerFn(deleteMyExamQuestion);

  useEffect(() => {
    setLocal(loadLocal());
  }, []);

  useEffect(() => {
    let mounted = true;
    async function refreshRole() {
      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      const hasSession = !!data.session;
      setSignedIn(hasSession);
      if (!hasSession) {
        setIsAdmin(false);
        return;
      }
      const { data: role } = await supabase
        .from("user_roles")
        .select("role")
        .eq("role", "admin")
        .maybeSingle();
      if (mounted) setIsAdmin(!!role);
    }
    void refreshRole();
    const { data: sub } = supabase.auth.onAuthStateChange(() => {
      void refreshRole();
    });
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const dbQuery = useQuery({
    queryKey: ["exam-questions-public"],
    queryFn: () => list({ data: {} }),
    staleTime: 60_000,
  });

  // The general quiz opens on IFRS; do not fetch the CMA bank until it is needed.
  // Admin extraction also needs the complete bank for duplicate checking.
  const cmaBankRequired=track==="CMA"||(mode==="upload"&&isAdmin);
  const cmaBank=useQuery({
    queryKey:["built-in-cma-bank"],
    queryFn:async()=> (await import("@/data/cma-question-bank")).CMA_LOCAL_QUESTIONS,
    enabled:cmaBankRequired,
    staleTime:Infinity,
    retry:false,
  });
  const cmaReady=cmaBank.data!==undefined;
  const builtInCount=useMemo(()=>new Set([...BUILT_IN_QUESTIONS,...(cmaBank.data??[])].map(q=>q.id)).size,[cmaBank.data]);
  const cmaBlocked=cmaBankRequired&&!cmaReady;
  const remote = dbQuery.data?.questions ?? EMPTY_QUESTIONS;
  const adminQuery = useQuery({
    queryKey: ["exam-questions-admin", isAdmin],
    queryFn: () => listAdminQs(),
    enabled: isAdmin,
    staleTime: 30_000,
  });
  const adminQuestions = adminQuery.data?.questions ?? [];

  // Combine: SEED (built-in) + remote (DB public) + local (legacy localStorage). Dedupe by id.
  const allQuestions = useMemo(() => {
    const map = new Map<string, ExamQuestion>();
    for (const q of BUILT_IN_QUESTIONS) map.set(q.id, q);
    for (const q of cmaBank.data??[]) map.set(q.id, { ...q, track: "CMA" });
    // Imported or cached records must not override built-in source holds or keys.
    for (const q of remote) if (!map.has(q.id)) map.set(q.id, q);
    for (const q of local) if (!map.has(q.id)) map.set(q.id, q);
    return Array.from(map.values());
  }, [remote, local, cmaBank.data]);

  const trackCounts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const q of allQuestions) c[q.track] = (c[q.track] ?? 0) + 1;
    return c;
  }, [allQuestions]);

  const matchingPool = useMemo(
    () =>
      allQuestions.filter(
        (q) =>
          q.track === track &&
          (track !== "CMA" || cmaReady) &&
          (track !== "CMA" ||
            cmaUnit === "all" ||
            q.examDomain === (typeof cmaUnit === "string" && cmaUnit.startsWith("p2-")
              ? `Part 2 — Study Unit ${cmaUnit.slice(3)}`
              : `Part 1 — Study Unit ${cmaUnit}`)),
      ),
    [allQuestions, track, cmaUnit, cmaReady],
  );
  // Source-layout issues are excluded from graded CMA sessions unless opted into for review.
  const { eligible: pool, excluded: sourceReviewExcluded } = useMemo(
    () => track === "CMA"
      ? splitCmaQuizSourceReview(matchingPool, includeSourceReview)
      : { eligible: matchingPool, excluded: [] as ExamQuestion[] },
    [matchingPool, includeSourceReview, track],
  );
  const q = pool[current];
  const selected = q ? attempts[q.id] ?? null : null;
  const revealed = selected !== null;
  const summary = useMemo(() => summarizeCmaReview(pool, attempts), [pool, attempts]);
  const score = { correct: summary.correct, total: summary.answered };

  // Clamp current when pool changes
  useEffect(() => {
    if (current >= pool.length) setCurrent(0);
  }, [pool.length, current]);

  function next() {
    setCurrent((c) => (c + 1) % Math.max(pool.length, 1));
  }
  function prev() {
    setCurrent((c) => (c - 1 + pool.length) % Math.max(pool.length, 1));
  }
  function pick(i: number) {
    if (cmaBlocked || revealed || !q || !Number.isInteger(i) || i < 0 || i >= q.choices.en.length) return;
    setAttempts(previous => Object.hasOwn(previous, q.id) ? previous : { ...previous, [q.id]: i });
  }
  function resetScore() {
    setAttempts({});
    setCurrent(0);
  }

  function changeTrack(t: ExamTrack) {
    if (track === t) return;
    setTrack(t);
    resetScore();
  }

  async function handleFile(file: File) {
    if (!isAdmin || loading) return;
    setLoading(true);
    setUploadMsg(null);
    try {
      const text = await readQuestionImportFile(file);
      setUploadText(text);
    } catch (error) {
      setUploadMsg({
        kind: "err",
        text: lang === "ar"
          ? "تعذر قراءة الملف. تأكد من صيغته وحجمه (10 ميجابايت، 200 صفحة PDF أو 50 ورقة Excel، و120 ألف حرف كحد أقصى)، أو قسّمه إلى دفعات."
          : error instanceof Error ? error.message : "Unable to read the selected file.",
      });
    } finally {
      setLoading(false);
    }
  }

  async function runExtract() {
    if (!isAdmin) {
      setUploadMsg({
        kind: "err",
        text:
          lang === "ar"
            ? "إدارة بنك الأسئلة متاحة للمديرين فقط."
            : "Question bank management is restricted to admins.",
      });
      return;
    }
    if (!cmaReady) {
      setUploadMsg({kind:"err",text:lang==="ar"?"حمّل بنك CMA الكامل أولًا للتحقق من التكرار.":"Load the complete CMA bank before checking duplicates."});
      return;
    }
    if (uploadText.trim().length < 20) {
      setUploadMsg({ kind: "err", text: lang === "ar" ? "النص قصير جداً" : "Text too short" });
      return;
    }
    setLoading(true);
    setUploadMsg(null);
    try {
      const { questions, rejected } = await extract({ data: { rawText: uploadText, defaultTrack: track } });
      const valid = questions;

      if (valid.length === 0) {
        setUploadMsg({
          kind: "err",
          text: lang === "ar" ? `لم يتم استخراج أسئلة صالحة (مرفوضة: ${rejected})` : `No valid questions extracted (${rejected} rejected)`,
        });
        return;
      }

      const candidates = valid
        .map((x) => ({
          track: ((TRACKS as readonly string[]).includes(x.track ?? "")
            ? x.track
            : track) as ExamTrack,
          topic: x.topic ?? "—",
          question_ar: x.question_ar ?? x.question_en ?? "",
          question_en: x.question_en ?? "",
          choices_ar: (x.choices_ar?.length === x.choices_en!.length
            ? x.choices_ar
            : x.choices_en) as string[],
          choices_en: x.choices_en as string[],
          answer_index: x.answerIndex,
          explanation_ar: x.explanation_ar ?? x.explanation_en ?? "",
          explanation_en: x.explanation_en ?? "",
          reference: x.reference ?? "User upload",
          is_public: false,
          status: "pending_review" as const,
          question_type: ["MCQ", "TRUE_FALSE", "MULTIPLE_RESPONSE", "CASE_STUDY"].includes(
            x.question_type ?? "",
          )
            ? x.question_type
            : "MCQ",
          difficulty: ["easy", "intermediate", "hard"].includes(x.difficulty ?? "")
            ? x.difficulty
            : "intermediate",
          exam_domain: x.exam_domain ?? x.topic ?? "",
        }));
      const existing = [...allQuestions, ...adminQuestions].map((item) => ({
        track: item.track,
        question_ar: item.question.ar,
        question_en: item.question.en,
        choices_ar: item.choices.ar,
        choices_en: item.choices.en,
      }));
      const { questions: payload, skipped: previewSkipped } = filterDuplicatePreview(candidates, existing);

      if (payload.length === 0) {
        setUploadMsg({
          kind: "err",
          text:
            lang === "ar"
              ? "كل الأسئلة المستخرجة مكررة."
              : "All extracted questions are duplicates.",
        });
        return;
      }

      const { inserted, skipped: serverSkipped } = await addQs({ data: { questions: payload } });
      const skipped = previewSkipped + serverSkipped;
      await dbQuery.refetch();
      await adminQuery.refetch();
      setUploadMsg({
        kind: "ok",
        text:
          lang === "ar"
            ? `تم حفظ ${inserted} سؤال للمراجعة${skipped ? ` وتخطي ${skipped} مكرر` : ""}${rejected ? ` ورفض ${rejected} غير صالح` : ""}`
            : `Saved ${inserted} question(s) for review${skipped ? ` and skipped ${skipped} duplicate(s)` : ""}${rejected ? ` and rejected ${rejected} invalid item(s)` : ""}`,
      });
      setUploadText("");
    } catch (e) {
      setUploadMsg({ kind: "err", text: e instanceof Error ? e.message : "Error" });
    } finally {
      setLoading(false);
    }
  }

  async function migrateLocalToDb() {
    if (!signedIn || local.length === 0) return;
    setLoading(true);
    setUploadMsg(null);
    try {
      const payload = local.map((x) => ({
        track: x.track,
        topic: x.topic,
        question_ar: x.question.ar,
        question_en: x.question.en,
        choices_ar: x.choices.ar,
        choices_en: x.choices.en,
        answer_index: x.answerIndex,
        explanation_ar: x.explanation.ar,
        explanation_en: x.explanation.en,
        reference: x.reference,
        is_public: false,
      }));
      // Chunk into batches of 50 (API limit)
      let total = 0;
      for (let i = 0; i < payload.length; i += 50) {
        const batch = payload.slice(i, i + 50);
        const { inserted } = await addQs({ data: { questions: batch } });
        total += inserted;
      }
      await dbQuery.refetch();
      setUploadMsg({
        kind: "ok",
        text:
          lang === "ar"
            ? `تم ترحيل ${total} سؤال إلى حسابك.`
            : `Migrated ${total} questions to your account.`,
      });
    } catch (e) {
      setUploadMsg({ kind: "err", text: e instanceof Error ? e.message : "Migration failed" });
    } finally {
      setLoading(false);
    }
  }

  function clearLocal() {
    if (!confirm(lang === "ar" ? "حذف جميع الأسئلة المحلية؟" : "Delete all local questions?"))
      return;
    setLocal([]);
    saveLocal([]);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#d7aa52]/30 bg-white/[0.04] p-1">
          {TRACKS.map((t) => (
            <button
              key={t}
              onClick={() => changeTrack(t)}
              className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                track === t
                  ? "bg-gradient-to-br from-[#f3d28a] to-[#b8862e] text-[#04101f]"
                  : "text-[#f3d28a] hover:bg-white/5"
              }`}
            >
              {t} <span className="opacity-70">({t==="CMA"&&!cmaReady?"…":trackCounts[t] ?? 0})</span>
            </button>
          ))}
        </div>
        <div className="inline-flex items-center gap-1 rounded-lg border border-[#d7aa52]/30 bg-white/[0.04] p-1">
          <button
            onClick={() => setMode("quiz")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold ${mode === "quiz" ? "bg-gradient-to-br from-[#f3d28a] to-[#b8862e] text-[#04101f]" : "text-[#f3d28a]"}`}
          >
            <GraduationCap className="size-3.5" />
            {lang === "ar" ? "التدرب" : "Practice"}
          </button>
          <button
            onClick={() => setMode("upload")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold ${mode === "upload" ? "bg-gradient-to-br from-[#f3d28a] to-[#b8862e] text-[#04101f]" : "text-[#f3d28a]"}`}
          >
            <Upload className="size-3.5" />
            {lang === "ar" ? "إدارة بنك الأسئلة" : "Question bank admin"}
          </button>
        </div>
      </div>

      {track === "CMA" && mode === "quiz" && (
        <div
          className="flex flex-wrap gap-2"
          aria-label={lang === "ar" ? "اختيار وحدة CMA" : "Select CMA study unit"}
        >
          {(
            ["all", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, "p2-1", "p2-2", "p2-3", "p2-4", "p2-5", "p2-6", "p2-7", "p2-8", "p2-9", "p2-10", "p2-11", "p2-12", "p2-13", "p2-14", "p2-15"] as const
          ).map((unit) => (
            <button
              key={unit}
              type="button"
              aria-pressed={cmaUnit === unit}
              onClick={() => {
                setCmaUnit(unit);
                resetScore();
              }}
              className={`min-h-10 rounded-full border px-3 py-2 text-xs font-bold transition ${cmaUnit === unit ? "border-[#f3d28a] bg-[#d7aa52]/15 text-[#f3d28a]" : "border-[#d7aa52]/30 text-[var(--fg-soft)] hover:border-[#f3d28a]"}`}
            >
              {unit === "all"
                ? lang === "ar"
                  ? "كل وحدات CMA"
                  : "All CMA units"
                : lang === "ar"
                  ? `${typeof unit === "string" ? "الجزء 2 · " : ""}الوحدة ${String(unit).replace("p2-", "")}`
                  : `${typeof unit === "string" ? "Part 2 · " : ""}Unit ${String(unit).replace("p2-", "")}`}
            </button>
          ))}
        </div>
      )}

      {track === "CMA" && mode === "quiz" && (sourceReviewExcluded.length > 0 || includeSourceReview) && (
        <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-amber-400/35 bg-amber-500/10 px-3 py-3 text-xs leading-6 text-[#f3d28a]">
          <input
            type="checkbox"
            checked={includeSourceReview}
            onChange={(event) => {
              setIncludeSourceReview(event.target.checked);
              resetScore();
            }}
            className="mt-1 size-4 shrink-0 accent-amber-400"
          />
          <span>
            {lang === "ar"
              ? includeSourceReview
                ? "عرض الأسئلة التي تحتاج مراجعة المصدر مفعل. هذه الأسئلة للتدريب والمقارنة فقط ولا تدخل في الدرجة."
                : `تم استبعاد ${sourceReviewExcluded.length} من الأسئلة التي لم تُطابق جداولها أو معادلاتها مع المصدر من الاختبار المُقيّم. فعّل الخيار لعرضها دون احتساب درجات.`
              : includeSourceReview
                ? "Source-layout review questions are visible for practice only and do not count toward your score."
                : `${sourceReviewExcluded.length} questions with unchecked source tables or formulas are excluded from scored practice. Opt in to inspect them without grading.`}
          </span>
        </label>
      )}

      {/* Source bar */}
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#d7aa52]/20 bg-white/[0.02] px-3 py-2 text-[11px] text-[var(--fg-soft)]">
        <span className="inline-flex items-center gap-1">
          {dbQuery.isLoading ? (
            <Loader2 className="size-3 animate-spin text-[#f3d28a]" />
          ) : dbQuery.isError ? (
            <CloudOff className="size-3 text-red-300" />
          ) : (
            <Cloud className="size-3 text-emerald-300" />
          )}
          {lang === "ar" ? "من قاعدة البيانات:" : "From DB:"} <b>{remote.length}</b>
        </span>
        <span>·</span>
        <span>
          {lang === "ar" ? "مدمج:" : "Built-in:"} <b>{cmaReady?builtInCount:"—"}</b>
        </span>
        {local.length > 0 && (
          <>
            <span>·</span>
            <span>
              {lang === "ar" ? "محلي:" : "Local:"} <b>{local.length}</b>
            </span>
          </>
        )}
        <span>·</span>
        <span>
          {lang === "ar" ? "الإجمالي:" : "Total:"} <b>{cmaReady?allQuestions.length:"—"}</b>
        </span>
        {isAdmin && local.length > 0 && (
          <button
            onClick={migrateLocalToDb}
            disabled={loading}
            className="ms-auto inline-flex items-center gap-1 rounded-md border border-[#d7aa52]/40 bg-[#d7aa52]/10 px-2 py-0.5 text-[10px] font-bold text-[#f3d28a] hover:bg-[#d7aa52]/20"
          >
            {lang === "ar" ? "نقل المحلي إلى حسابي" : "Migrate local → my account"}
          </button>
        )}
      </div>

      {cmaBlocked&&<div data-cma-bank-load role="status" className="rounded-xl border border-[#d7aa52]/30 p-4 text-sm text-[var(--fg-soft)]">
        {cmaBank.isError?(lang==="ar"?"تعذر تحميل بنك CMA.":"Unable to load the CMA bank."):(lang==="ar"?"جارٍ تحميل بنك CMA…":"Loading the CMA bank…")}
        {cmaBank.isError&&<button type="button" className="ms-3 rounded-lg border border-[#d7aa52]/40 px-3 py-2 font-bold" onClick={()=>void cmaBank.refetch()}>{lang==="ar"?"إعادة المحاولة":"Retry"}</button>}
      </div>}
      {mode === "quiz" && !cmaBlocked && (
        <>
          <div className="grid gap-3 sm:grid-cols-4">
            <StatTile label={lang === "ar" ? "المسار" : "Track"} value={track} />
            <StatTile
              label={lang === "ar" ? "السؤال" : "Question"}
              value={pool.length > 0 ? `${current + 1}/${pool.length}` : "0"}
            />
            <StatTile
              label={lang === "ar" ? "النتيجة" : "Score"}
              value={`${score.correct}/${score.total}`}
              highlight
            />
            <StatTile
              label={lang === "ar" ? "الدقة" : "Accuracy"}
              value={score.total ? `${Math.round((score.correct / score.total) * 100)}%` : "—"}
            />
          </div>

          {!q ? (
            <div className="rounded-xl border border-dashed border-[#d7aa52]/40 p-8 text-center text-sm text-[var(--fg-soft)]">
              {lang === "ar"
                ? "لا توجد أسئلة لهذا المسار. ارفع بنك أسئلة."
                : "No questions for this track yet. Upload a bank."}
            </div>
          ) : (
            <CmaTranslatedQuestion key={q.id} question={q} lang={lang} tone="dark" revealExplanation={revealed}>
              {(view) => (
                <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-[#d7aa52]/30 bg-gradient-to-br from-white/[0.04] to-transparent p-5"
            >
              <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#f3d28a]/80">
                <BookOpen className="size-3.5" />
                <span>{q.track}</span>
                <span>·</span>
                <span>{q.topic}</span>
              </div>
              {view.control}
              {q.sourceLanguage === "en" && lang === "ar" && !view.translated && (
                <p className="mb-3 text-xs leading-6 text-[#f3d28a]">
                  {q.id.startsWith("cma-p2-2019-concept-")
                        ? "سؤال تدريبي أصلي بالإنجليزية مستند إلى مفاهيم مذكرة 2019، وليس من أسئلة Gleim. العربية متاحة عبر الترجمة."
                        : q.id.startsWith("IMA2024-P2-")
                          ? "سؤال رسمي سابق من حزمة ICMA 2024 بالإنجليزية، متاح للترجمة عند الطلب."
                          : "هذا السؤال من الكتاب باللغة الإنجليزية؛ الترجمة العربية قيد المراجعة."}
                </p>
              )}
              {q.sourceLayoutReview && (
                <div role="alert" className="mb-3 rounded-lg border border-amber-400/45 bg-amber-500/10 p-3 text-xs leading-6 text-[#f3d28a]">
                  {getCmaUnit14SourceReview(q.id)?.message[lang] ??
                        getCmaUnit15SourceReview(q.id)?.message[lang] ??
                        getCmaUnit16SourceReview(q.id)?.message[lang] ??
                        getCmaUnit17SourceReview(q.id)?.message[lang] ??
                        getCmaUnit18SourceReview(q.id)?.message[lang] ??
                        getCmaUnit19SourceReview(q.id)?.message[lang] ??
                        getCmaUnit20SourceReview(q.id)?.message[lang] ??
                    (lang === "ar"
                      ? "هذا السؤال للتدريب ومراجعة المصدر فقط، ولا يُحتسب ضمن درجتك. لم يُطابق الجدول أو المعادلة بعد مع صفحة PDF الأصلية؛ مفتاح الإجابة الظاهر ليس اعتمادًا نهائيًا لصحة المصدر."
                      : "Source review required. This practice-only question is not scored. Its table or formula has not been matched to the original PDF; the displayed answer key is not independently certified.")}
                </div>
              )}
              {q.sourceTextStatus === "reconstructed" && (
                <p className="mb-3 text-xs leading-6 text-[#f3d28a]">
                  {lang === "ar"
                    ? "يوجد خيار ناقص في ملف المصدر؛ أضيف بديل تدريبي مع تمييزه للمراجعة."
                    : "The source PDF omits a choice; an independently written practice distractor has been marked for review."}
                </p>
              )}
              <div role="heading" aria-level={3} className="mb-4 text-base font-extrabold text-[var(--fg)] md:text-lg">
                <CmaReadableText text={view.question} direction={view.direction}
                  allowTables={q.sourceArabicStatus === "draft" && view.direction === "rtl" && !q.sourceLayoutReview} />
              </div>
              <div className="space-y-2">
                {view.choices.map((c, i) => {
                  const isCorrect = i === q.answerIndex;
                  const isPicked = i === selected;
                  let cls = "border-[#d7aa52]/20 bg-white/[0.03] hover:border-[#d7aa52]/50";
                  const scorable = isCmaScorableQuestion(q);
                  if (revealed && scorable && isCorrect)
                    cls = "border-emerald-400/60 bg-emerald-500/10 text-emerald-100";
                  else if (revealed && scorable && isPicked && !isCorrect)
                    cls = "border-red-400/60 bg-red-500/10 text-red-100";
                  else if (revealed && !scorable && (isPicked || isCorrect))
                    cls = "border-amber-400/60 bg-amber-500/10 text-amber-100";
                  return (
                    <button
                      key={i}
                      disabled={revealed}
                      onClick={() => pick(i)}
                      className={`flex w-full items-start gap-3 rounded-lg border p-3 text-start text-sm transition ${cls}`}
                    >
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-current text-[10px] font-bold">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span
                        dir={view.direction}
                        className="min-w-0 flex-1 whitespace-pre-wrap [overflow-wrap:anywhere]"
                      >
                        {c}
                      </span>
                      {revealed && scorable && isCorrect && (
                        <CheckCircle2 className="size-4 shrink-0 text-emerald-300" />
                      )}
                      {revealed && scorable && isPicked && !isCorrect && (
                        <XCircle className="size-4 shrink-0 text-red-300" />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {revealed && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0 }}
                    className="mt-4 overflow-hidden"
                  >
                    <div className="rounded-lg border border-[#d7aa52]/30 bg-[#04101f]/60 p-4">
                      <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#f3d28a]">
                        {lang === "ar" ? "الشرح" : "Explanation"}
                      </div>
                      <CmaReadableText text={view.explanation} direction={view.direction}
                        allowTables={q.sourceArabicStatus === "draft" && view.direction === "rtl" && !q.sourceLayoutReview}
                        className="text-sm leading-relaxed text-[var(--fg-soft)]" />
                      {q.sourceLayoutReview && (
                        <p role="status" className="mt-3 text-xs font-bold text-amber-200">
                          {lang === "ar"
                            ? "النتيجة هنا مستبعدة من درجتك إلى حين مراجعة ملف المصدر الأصلي."
                            : "This question is excluded from your score until source-PDF review."}
                        </p>
                      )}
                      {q.answerStatus === "inferred" && (
                        <p className="mt-2 text-xs text-amber-200">
                          {lang === "ar"
                            ? "هذه الإجابة مستنتجة؛ لم يُذكر حلها في الملف المرفق."
                            : "This answer was inferred; the supplied PDF does not state it."}
                        </p>
                      )}
                      <div className="mt-2 text-[11px] text-[#f3d28a]/70">
                        {lang === "ar" ? "المرجع:" : "Reference:"} {q.reference}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-5 flex items-center justify-between">
                <button
                  onClick={prev}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#d7aa52]/30 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-[#f3d28a] hover:bg-white/10"
                >
                  <ChevronRight className="size-3.5 rtl:hidden" />
                  <ChevronLeft className="size-3.5 ltr:hidden" />
                  {lang === "ar" ? "السابق" : "Prev"}
                </button>
                <button
                  onClick={resetScore}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#d7aa52]/30 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-[#f3d28a] hover:bg-white/10"
                >
                  <RefreshCw className="size-3.5" />
                  {lang === "ar" ? "إعادة" : "Reset"}
                </button>
                <button
                  onClick={next}
                  className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-br from-[#f3d28a] to-[#b8862e] px-4 py-1.5 text-xs font-bold text-[#04101f]"
                >
                  {lang === "ar" ? "التالي" : "Next"}
                  <ChevronLeft className="size-3.5 rtl:hidden" />
                  <ChevronRight className="size-3.5 ltr:hidden" />
                </button>
              </div>
            </motion.div>
              )}
            </CmaTranslatedQuestion>
          )}

          {score.total >= 5 && (
            <div className="flex items-center gap-2 rounded-lg border border-[#d7aa52]/30 bg-[#d7aa52]/5 p-3 text-sm text-[#f3d28a]">
              <Trophy className="size-4" />
              {lang === "ar"
                ? `أداؤك: ${score.correct} من ${score.total} (${Math.round((score.correct / score.total) * 100)}%)`
                : `Performance: ${score.correct}/${score.total} (${Math.round((score.correct / score.total) * 100)}%)`}
            </div>
          )}
        </>
      )}

      {mode === "upload" && (
        <div className="space-y-4 rounded-2xl border border-[#d7aa52]/30 bg-gradient-to-br from-white/[0.04] to-transparent p-5">
          <div>
            <h3 className="mb-1 text-base font-extrabold text-[#f3d28a]">
              {lang === "ar" ? "إدارة واستيراد بنك الأسئلة" : "Manage & import question bank"}
            </h3>
            <p className="text-xs text-[var(--fg-soft)]">
              {lang === "ar"
                ? "للمديرين فقط: ارفع Word أو Excel أو CSV أو PDF أو الصق نصاً ليحلله الذكاء الاصطناعي قبل النشر."
                : "Admins only: upload Word, Excel, CSV, PDF, or pasted text for AI analysis before publishing."}
            </p>
          </div>

          {(!signedIn || !isAdmin) && (
            <div className="flex items-start gap-2 rounded-lg border border-amber-400/40 bg-amber-500/10 p-3 text-xs text-amber-100">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              <div>
                {lang === "ar"
                  ? "إضافة أو تعديل الأسئلة متاحة للمديرين فقط. يمكن للمستخدمين العاديين التدرب ومراجعة النتائج فقط."
                  : "Adding or editing questions is restricted to admins. Standard users can only practice and review results."}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept=".txt,.md,.csv,.json,.docx,.xlsx,.xls,.pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                e.target.value = "";
                if (f) void handleFile(f);
              }}
            />
            <button
              onClick={() => fileRef.current?.click()}
              disabled={!isAdmin || loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d7aa52]/40 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-[#f3d28a] hover:bg-[#d7aa52]/10"
            >
              <Upload className="size-3.5" />
              {lang === "ar" ? "اختر ملفاً" : "Choose file"}
            </button>
            <span className="text-[11px] text-[var(--fg-soft)]">
              {lang === "ar" ? "أو الصق النص أدناه" : "or paste below"}
            </span>
            <span className="ms-auto text-[11px] text-[var(--fg-soft)]">
              {lang === "ar" ? "المسار الافتراضي:" : "Default track:"} <b>{track}</b>
            </span>
          </div>

          <textarea
            value={uploadText}
            onChange={(e) => setUploadText(e.target.value.slice(0, 120_000))}
            disabled={!isAdmin}
            placeholder={
              lang === "ar"
                ? "الصق هنا الأسئلة (نص خام أو JSON أو CSV)..."
                : "Paste questions here (raw text, JSON or CSV)..."
            }
            className="min-h-[200px] w-full rounded-xl border border-[#d7aa52]/30 bg-[#04101f]/60 p-3 font-mono text-xs text-[var(--fg)] outline-none focus:border-[#d7aa52]/70"
          />

          {isAdmin && (
            <p className="text-xs text-[var(--fg-soft)]">
              {lang === "ar"
                ? "تُحفظ الأسئلة المستخرجة للمراجعة فقط. تحقق من الاختيارات والإجابة والمصدر قبل الاعتماد."
                : "Extracted questions are saved for review only. Verify choices, answer and source before approval."}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              disabled={!isAdmin || loading || !cmaReady || uploadText.trim().length < 20}
              onClick={runExtract}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-br from-[#f3d28a] to-[#b8862e] px-4 py-2 text-sm font-bold text-[#04101f] disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <GraduationCap className="size-4" />
              )}
              {loading
                ? lang === "ar"
                  ? "جارٍ التحليل..."
                  : "Analyzing..."
                : lang === "ar"
                  ? "تحليل وإضافة"
                  : "Analyze & add"}
            </button>
            {local.length > 0 && (
              <button
                onClick={clearLocal}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-400/40 bg-red-500/5 px-3 py-1.5 text-xs font-bold text-red-300 hover:bg-red-500/10"
              >
                <Trash2 className="size-3.5" />
                {lang === "ar" ? `حذف المحلية (${local.length})` : `Clear local (${local.length})`}
              </button>
            )}
          </div>

          {uploadMsg && (
            <div
              className={`rounded-lg border p-3 text-sm ${uploadMsg.kind === "ok" ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200" : "border-red-400/40 bg-red-500/10 text-red-200"}`}
            >
              {uploadMsg.text}
            </div>
          )}

          {isAdmin && (
            <div className="space-y-3 border-t border-[#d7aa52]/20 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-extrabold text-[#f3d28a]">
                  {lang === "ar" ? "مراجعة الأسئلة" : "Review questions"}
                </h4>
                <div className="flex gap-2">
                  <button
                    onClick={async () => {
                      await Promise.all(
                        adminQuestions.slice(0, 12).map((item) =>
                          updateStatus({
                            data: { id: item.id, status: "rejected", is_public: false },
                          }),
                        ),
                      );
                      await adminQuery.refetch();
                      await dbQuery.refetch();
                    }}
                    className="rounded-md border border-amber-400/40 bg-amber-400/10 px-2 py-1 text-[10px] font-bold text-amber-100"
                  >
                    {lang === "ar" ? "رفض الكل" : "Reject visible"}
                  </button>
                </div>
              </div>
              <div className="grid gap-3">
                {adminQuestions.slice(0, 12).map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#d7aa52]/20 bg-[#04101f]/45 p-3"
                  >
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-[10px] font-bold text-[#f3d28a]/80">
                      <span>{item.track}</span>
                      <span>·</span>
                      <span>{item.topic}</span>
                    </div>
                    <p className="text-sm font-bold text-[var(--fg)]">{item.question[lang]}</p>
                    <ol className="mt-2 space-y-1 text-xs text-[var(--fg-soft)]">
                      {item.choices[lang].map((choice, index) => (
                        <li key={index} className={index === item.answerIndex ? "font-bold text-[#f3d28a]" : ""}>
                          {String.fromCharCode(65 + index)}. {choice}
                          {index === item.answerIndex && (lang === "ar" ? " (الإجابة المقترحة)" : " (proposed answer)")}
                        </li>
                      ))}
                    </ol>
                    <p className="mt-2 text-xs text-[var(--fg-soft)]">{item.explanation[lang]}</p>
                    <p className="mt-1 text-xs text-[var(--fg-soft)]">{item.reference}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        onClick={async () => {
                          const next = prompt(
                            lang === "ar" ? "تعديل نص السؤال" : "Edit question",
                            item.question[lang],
                          );
                          if (next?.trim()) {
                            await updateQuestion({
                              data: {
                                id: item.id,
                                [lang === "ar" ? "question_ar" : "question_en"]: next.trim(),
                              },
                            });
                            await adminQuery.refetch();
                            await dbQuery.refetch();
                          }
                        }}
                        className="rounded-md border border-[#d7aa52]/40 bg-[#d7aa52]/10 px-2 py-1 text-[10px] font-bold text-[#f3d28a]"
                      >
                        {lang === "ar" ? "تعديل" : "Edit"}
                      </button>
                      <button
                        onClick={async () => {
                          await updateStatus({
                            data: { id: item.id, status: "approved", is_public: true },
                          });
                          await adminQuery.refetch();
                          await dbQuery.refetch();
                        }}
                        className="rounded-md border border-emerald-400/40 bg-emerald-400/10 px-2 py-1 text-[10px] font-bold text-emerald-200"
                      >
                        {lang === "ar" ? "اعتماد" : "Approve"}
                      </button>
                      <button
                        onClick={async () => {
                          await updateStatus({
                            data: { id: item.id, status: "rejected", is_public: false },
                          });
                          await adminQuery.refetch();
                          await dbQuery.refetch();
                        }}
                        className="rounded-md border border-amber-400/40 bg-amber-400/10 px-2 py-1 text-[10px] font-bold text-amber-100"
                      >
                        {lang === "ar" ? "رفض" : "Reject"}
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm(lang === "ar" ? "حذف السؤال؟" : "Delete question?")) {
                            await deleteQuestion({ data: { id: item.id } });
                            await adminQuery.refetch();
                            await dbQuery.refetch();
                          }
                        }}
                        className="rounded-md border border-red-400/40 bg-red-500/10 px-2 py-1 text-[10px] font-bold text-red-200"
                      >
                        {lang === "ar" ? "حذف" : "Delete"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
