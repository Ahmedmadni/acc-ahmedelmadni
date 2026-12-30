import { GlobalBackButton } from "@/components/GlobalBackButton";
import transcriptManifest from "@/data/dipifr-transcript-manifest.json";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AlarmClock, ArrowLeft, BookOpen, Calculator, CheckCircle2, ChevronLeft, ChevronRight, ClipboardList,
  Clock3, Download, FileText, Flag, GraduationCap, LockKeyhole, NotebookPen, Play, Printer, ShieldCheck, TriangleAlert,
} from "lucide-react";
import { paper01 } from "@/data/dipifr-mock-paper-01";
import { paper02 } from "@/data/dipifr-mock-paper-02";
import { paper03 } from "@/data/dipifr-mock-paper-03";
import { paper04 } from "@/data/dipifr-mock-paper-04";
import { paper05 } from "@/data/dipifr-mock-paper-05";
import { paper06 } from "@/data/dipifr-mock-paper-06";
import { paper07 } from "@/data/dipifr-mock-paper-07";
import { paper08 } from "@/data/dipifr-mock-paper-08";
import { paper09 } from "@/data/dipifr-mock-paper-09";
import { paper10 } from "@/data/dipifr-mock-paper-10";
import { paper11 } from "@/data/dipifr-mock-paper-11";
import { paper12 } from "@/data/dipifr-mock-paper-12";
import { paper13 } from "@/data/dipifr-mock-paper-13";
import { paper14 } from "@/data/dipifr-mock-paper-14";
import { paper15 } from "@/data/dipifr-mock-paper-15";
import { paper16 } from "@/data/dipifr-mock-paper-16";
import { paper17 } from "@/data/dipifr-mock-paper-17";
import { paper18 } from "@/data/dipifr-mock-paper-18";
import { paper19 } from "@/data/dipifr-mock-paper-19";
import { paper20 } from "@/data/dipifr-mock-paper-20";
import { paper21 } from "@/data/dipifr-mock-paper-21";
import { paper22 } from "@/data/dipifr-mock-paper-22";
import { paper23 } from "@/data/dipifr-mock-paper-23";
import { paper24 } from "@/data/dipifr-mock-paper-24";
import { paper25 } from "@/data/dipifr-mock-paper-25";
import { paper26 } from "@/data/dipifr-mock-paper-26";
import { paper27 } from "@/data/dipifr-mock-paper-27";
import { paper28 } from "@/data/dipifr-mock-paper-28";
import { paper29 } from "@/data/dipifr-mock-paper-29";
import { paper30 } from "@/data/dipifr-mock-paper-30";
import type { DipIfrMockPaper, MockQuestionSolution } from "@/lib/dipifr-mock-types";
import {
  createAttempt, reconcileAttempt, selectQuestion, updateAnswer, toggleFlag, submitAttempt,
  remainingMs, loadAttempt, saveAttempt, storageKey, toggleReviewItem, attemptStatus, MAX_WRITING_LENGTH, type Attempt, type AttemptMode,
} from "@/lib/dipifr-mock-engine";
import { MockWritingEditor, MockSpreadsheet, MockCalculator, decodeWriting, encodeWriting, writingText } from "./DipIfrMockAnswer";
import { MockReview, MockPrintReport, exportMockAnswers } from "./DipIfrMockReview";
import { QuestionPaper, SourceTranscript } from "./DipIfrMockQuestion";
import { DipIfrAccaIndex } from "./DipIfrAccaIndex";
import { DipIfrStandardCatalog } from "./DipIfrStandardCatalog";
import { originalPracticeSlots, sourcePracticeSlot } from "@/lib/dipifr-standard-practice";
import currentKitIndex from "@/data/dipifr-kit-current-index.json";
import kitIndex from "@/data/dipifr-kit-index.json";
import historicalIndex from "@/data/dipifr-acca-historical-index.json";
import "./dipifr-mock-exam.css";

type ModelSlot = { number: number; paper?: DipIfrMockPaper; loadSolutions?: () => Promise<MockQuestionSolution[]> };
// Each release adds its original paper and its deferred solution loader here.
// Unavailable cards contain no unpublished questions or placeholder answer key.
const availableModels: ModelSlot[] = [
  { number: 1, paper: paper01, loadSolutions: () => import("@/data/dipifr-mock-solution-01").then(m => m.paper01Solutions) },
  { number: 2, paper: paper02, loadSolutions: () => import("@/data/dipifr-mock-solution-02").then(m => m.paper02Solutions) },
  { number: 3, paper: paper03, loadSolutions: () => import("@/data/dipifr-mock-solution-03").then(m => m.paper03Solutions) },
  { number: 4, paper: paper04, loadSolutions: () => import("@/data/dipifr-mock-solution-04").then(m => m.paper04Solutions) },
  { number: 5, paper: paper05, loadSolutions: () => import("@/data/dipifr-mock-solution-05").then(m => m.paper05Solutions) },
  { number: 6, paper: paper06, loadSolutions: () => import("@/data/dipifr-mock-solution-06").then(m => m.paper06Solutions) },
  { number: 7, paper: paper07, loadSolutions: () => import("@/data/dipifr-mock-solution-07").then(m => m.paper07Solutions) },
  { number: 8, paper: paper08, loadSolutions: () => import("@/data/dipifr-mock-solution-08").then(m => m.paper08Solutions) },
  { number: 9, paper: paper09, loadSolutions: () => import("@/data/dipifr-mock-solution-09").then(m => m.paper09Solutions) },
  { number: 10, paper: paper10, loadSolutions: () => import("@/data/dipifr-mock-solution-10").then(m => m.paper10Solutions) },
  { number: 11, paper: paper11, loadSolutions: () => import("@/data/dipifr-mock-solution-11").then(m => m.paper11Solutions) },
  { number: 12, paper: paper12, loadSolutions: () => import("@/data/dipifr-mock-solution-12").then(m => m.paper12Solutions) },
  { number: 13, paper: paper13, loadSolutions: () => import("@/data/dipifr-mock-solution-13").then(m => m.paper13Solutions) },
  { number: 14, paper: paper14, loadSolutions: () => import("@/data/dipifr-mock-solution-14").then(m => m.paper14Solutions) },
  { number: 15, paper: paper15, loadSolutions: () => import("@/data/dipifr-mock-solution-15").then(m => m.paper15Solutions) },
  { number: 16, paper: paper16, loadSolutions: () => import("@/data/dipifr-mock-solution-16").then(m => m.paper16Solutions) },
  { number: 17, paper: paper17, loadSolutions: () => import("@/data/dipifr-mock-solution-17").then(m => m.paper17Solutions) },
  { number: 18, paper: paper18, loadSolutions: () => import("@/data/dipifr-mock-solution-18").then(m => m.paper18Solutions) },
  { number: 19, paper: paper19, loadSolutions: () => import("@/data/dipifr-mock-solution-19").then(m => m.paper19Solutions) },
  { number: 20, paper: paper20, loadSolutions: () => import("@/data/dipifr-mock-solution-20").then(m => m.paper20Solutions) },
  { number: 21, paper: paper21, loadSolutions: () => import("@/data/dipifr-mock-solution-21").then(m => m.paper21Solutions) },
  { number: 22, paper: paper22, loadSolutions: () => import("@/data/dipifr-mock-solution-22").then(m => m.paper22Solutions) },
  { number: 23, paper: paper23, loadSolutions: () => import("@/data/dipifr-mock-solution-23").then(m => m.paper23Solutions) },
  { number: 24, paper: paper24, loadSolutions: () => import("@/data/dipifr-mock-solution-24").then(m => m.paper24Solutions) },
  { number: 25, paper: paper25, loadSolutions: () => import("@/data/dipifr-mock-solution-25").then(m => m.paper25Solutions) },
  { number: 26, paper: paper26, loadSolutions: () => import("@/data/dipifr-mock-solution-26").then(m => m.paper26Solutions) },
  { number: 27, paper: paper27, loadSolutions: () => import("@/data/dipifr-mock-solution-27").then(m => m.paper27Solutions) },
  { number: 28, paper: paper28, loadSolutions: () => import("@/data/dipifr-mock-solution-28").then(m => m.paper28Solutions) },
  { number: 29, paper: paper29, loadSolutions: () => import("@/data/dipifr-mock-solution-29").then(m => m.paper29Solutions) },
  { number: 30, paper: paper30, loadSolutions: () => import("@/data/dipifr-mock-solution-30").then(m => m.paper30Solutions) },
];
const modelSlots: ModelSlot[] = Array.from({ length: 30 }, (_, index) =>
  availableModels.find(slot => slot.number === index + 1) ?? { number: index + 1 });
const transcriptAvailable = (edition: keyof typeof transcriptManifest) => new Set(transcriptManifest[edition]);
const practiceSlots = [
  ...currentKitIndex.map(entry => sourcePracticeSlot(entry, { prefix:"bpp-current", label:"BPP Practice Kit 2026–27", edition:"bpp-2026-27", available: transcriptAvailable("bpp-2026-27") })),
  ...availableModels.flatMap(slot => slot.paper ? originalPracticeSlots(slot.paper, slot.loadSolutions) : []),
  ...kitIndex.map(entry => sourcePracticeSlot(entry, { prefix:"bpp", label:"BPP Practice Kit 2024–25", edition:"bpp-2024-25", available: transcriptAvailable("bpp-2024-25") })),
  ...historicalIndex.map(entry => sourcePracticeSlot(entry, { prefix:"acca", label:"ACCA · امتحانات سابقة", edition:"acca-2013-22", available: transcriptAvailable("acca-2013-22") })),
];
const allSlots = [...modelSlots, ...practiceSlots];
const practiceById = (id: string) => practiceSlots.find(slot => slot.paper?.id === id);
const LAST_PAPER_KEY = "dipifr-mock-last-paper-v1";
const modes: { id: AttemptMode; title: string; description: string; icon: typeof Clock3 }[] = [
  { id: "timed", title: "امتحان موقوت", description: "195 دقيقة · جميع الأسئلة الأربعة · محاكاة كاملة", icon: Clock3 },
  { id: "practice", title: "تدريب بلا وقت", description: "ورقة كاملة دون عد تنازلي، للتدريب على المنهجية", icon: BookOpen },
  { id: "single", title: "سؤال منفرد", description: "اختر سؤالًا واحدًا من 25 درجة دون مؤقت إلزامي", icon: FileText },
];
type MobileTab = "question" | "answer" | "calculations" | "notes";
const tabs: { id: MobileTab; title: string; Icon: typeof FileText }[] = [
  { id: "question", title: "السؤال", Icon: FileText },
  { id: "answer", title: "الإجابة", Icon: NotebookPen },
  { id: "calculations", title: "الحسابات", Icon: Calculator },
  { id: "notes", title: "الملاحظات", Icon: ClipboardList },
];

function durationLabel(ms: number | null): string {
  if (ms === null) return "بلا مؤقت";
  const seconds = Math.ceil(Math.max(0, ms) / 1000);
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map(value => String(value).padStart(2, "0")).join(":");
}

function warningText(ms: number | null): string {
  if (ms === null) return "";
  if (ms <= 0) return "انتهى الوقت. سُلّمت المحاولة تلقائيًا.";
  if (ms <= 60_000) return "متبقي دقيقة واحدة. أكمل النقاط الأخيرة.";
  if (ms <= 5 * 60_000) return "متبقي 5 دقائق. راجع إجاباتك.";
  if (ms <= 15 * 60_000) return "متبقي 15 دقيقة. خصصها للمراجعة.";
  return "";
}

function MockCatalog({ saved, ready, onChoose, onResume, view, onView, standard, onStandard, sourceFilter, onSourceFilter }: { saved: Attempt | null; ready:boolean; onChoose: (paper: DipIfrMockPaper) => void; onResume: () => void; view:"models"|"standards"; onView:(view:"models"|"standards")=>void; standard:string; onStandard:(value:string)=>void; sourceFilter:string; onSourceFilter:(value:string)=>void }) {
  return <main className="dm-catalog" data-dipifr-catalog>
    <nav className="dm-breadcrumb" aria-label="مسار الصفحة"><a href="/library/certifications"><GraduationCap size={17} /> الشهادات المهنية</a><ChevronLeft size={14} aria-hidden/><span>DipIFR</span></nav>
    <header className="dm-catalog-hero">
      <div>
        <span className="dm-eyebrow"><ShieldCheck size={17} /> {view==="models"?"محاكاة تعليمية أصلية · ديسمبر 2026 / يونيو 2027":"تدريب حسب المعيار · مصادر أصلية ومرخّصة"}</span>
        <h1>مختبر امتحانات <bdi>DipIFR</bdi></h1>
        <p>{view==="models"?"ادخل تجربة منظّمة تحاكي بيئة الامتحان: أربع مسائل تطبيقية، مساحة كتابة وحسابات، وتصحيح ذاتي بعد التسليم.":"اختر معيارًا وتدرّب على أسئلة الكتاب والامتحانات السابقة والنماذج الأصلية."}</p>
        <span className="dm-quiet-note">{view==="models"?"نماذج تدريب أصلية مستقلة وليست أوراقًا رسمية أو معتمدة من ACCA. تظهر شارة «إثرائي خارج المقرر» على الجزء المعني فقط.":"النسخة الأحدث أولًا؛ تبقى صياغات وإصدارات المصادر السابقة منفصلة للتحقق من أصل السؤال."}</span>
        <button type="button" className="dm-acca-entry" disabled={!ready} aria-controls="dm-acca-past-exams" onClick={()=>{const target=document.getElementById("dm-acca-past-exams");target?.focus({preventScroll:true});target?.scrollIntoView({block:"start",behavior:"instant"});}}><BookOpen size={18} aria-hidden="true"/> امتحانات ACCA السابقة الرسمية <ChevronLeft size={16} aria-hidden="true"/></button>
      </div>
      <div className="dm-hero-stats" aria-label={view==="models"?"مواصفات الامتحان":"محتوى التدريب"}>
        {view==="standards" ? <><div><BookOpen size={23}/><strong>{practiceSlots.filter(slot=>slot.paper).length}</strong><span>سؤال متاح</span></div><div><FileText size={23}/><strong>{transcriptManifest["bpp-2026-27"].length}</strong><span>من أحدث Kit</span></div><div><ClipboardList size={23}/><strong>4</strong><span>مصادر تدريب</span></div></> : <>
        <div><Clock3 size={23} /><strong dir="ltr">3:15</strong><span>ساعات : دقائق</span></div>
        <div><ClipboardList size={23} /><strong>4</strong><span>أسئلة إلزامية</span></div>
        <div><CheckCircle2 size={23} /><strong>100</strong><span>درجة إجمالية</span></div></>}
      </div>
    </header>
    {saved && <div className="dm-resume" role="status"><div><strong>{saved.status === "submitted" ? "محاولة محفوظة للمراجعة" : "لديك محاولة محفوظة"} · {practiceById(saved.paperId)?.label ?? ("النموذج " + modelSlots.find(slot => slot.paper?.id === saved.paperId)?.number)}</strong>
      <p>{saved.mode === "timed" ? "الوقت الموقوت يستمر أثناء إغلاق الصفحة." : "إجاباتك محفوظة في هذا المتصفح."}</p></div>
      <button type="button" className="dm-primary" onClick={onResume} disabled={!ready} data-mock-resume>{saved.status === "submitted" ? "راجع المحاولة" : "استئناف المحاولة"}<ChevronLeft size={17} /></button></div>}
    <div className="dm-catalog-switch" role="group" aria-label="طريقة التدريب">
      <button type="button" className="dm-secondary" aria-pressed={view==="models"} data-mock-catalog-view="models" onClick={()=>onView("models")}>النماذج الجاهزة</button>
      <button type="button" className="dm-secondary" aria-pressed={view==="standards"} data-mock-catalog-view="standards" onClick={()=>onView("standards")}>التدريب حسب المعيار</button>
    </div>
    {view==="standards" && <DipIfrStandardCatalog slots={practiceSlots} standard={standard} onStandard={onStandard} source={sourceFilter} onSource={onSourceFilter} ready={ready} onChoose={onChoose}/>}
    {view==="models" && <section aria-labelledby="dm-models-heading">
      <div className="dm-section-heading"><div><h2 id="dm-models-heading" tabIndex={-1}>نماذج المحاكاة</h2><p>يتاح كل نموذج بعد مراجعة المحتوى والاختبار.</p></div><span className="dm-status-pill"><bdi>{modelSlots.filter(slot => slot.paper).length} / {modelSlots.length}</bdi> متاح</span></div>
      <div className="dm-model-grid">
        {modelSlots.map(({ number, paper }) => (
          <article className={`dm-model-card ${paper ? "dm-model-live" : ""}`} data-dipifr-model-card={number} key={number}>
            <div className="dm-model-top"><span className="dm-model-number" dir="ltr">{String(number).padStart(2, "0")}</span>
              <span className={`dm-status-pill ${paper ? "dm-available" : "dm-locked"}`}>{paper ? <><CheckCircle2 size={15} /> متاح</> : <><LockKeyhole size={14} /> قيد الإعداد</>}</span></div>
            <h3>النموذج {number}</h3>
            {paper ? <><p className="dm-model-topic">{paper.title.ar.replace(/^النموذج[^|—]*[|—]\s*/, "")}<small dir="ltr" lang="en">{paper.title.en.replace(/^Mock\s+\d+\s*[|—]\s*/, "")}</small></p><div className="dm-model-details"><span>{paper.questions.length} أسئلة</span><span>{paper.questions.reduce((total,q) => total+q.parts.reduce((subtotal,p) => subtotal+p.marks,0),0)} درجة</span><span>{paper.durationMinutes} دقيقة</span></div>
              <button className="dm-primary" type="button" data-mock-choose={number} disabled={!ready} onClick={() => onChoose(paper)}>اختيار النموذج <ChevronLeft size={18} /></button></>
              : <><p>سيضاف المحتوى الأصلي بعد التحقق والمراجعة.</p><span className="dm-model-disabled">غير متاح للتقديم الآن</span></>}
          </article>
        ))}
      </div>
    </section>}
    <DipIfrAccaIndex />
    <footer className="dm-catalog-foot">بيانات المحاولة محفوظة محليًا؛ لا ترسل إجاباتك لأي خدمة خارجية. راجع <a href="/library/standards">دروس المعايير</a> و<a href="/library/glossary">فهرس المصطلحات</a>.</footer>
  </main>;
}

export function DipIfrMockExam() {
  const [catalogView, setCatalogView] = useState<"models"|"standards">("models");
  const [selectedStandard, setSelectedStandard] = useState("all");
  useEffect(() => {
    if (["#question-bank", "#past-exams"].includes(window.location.hash)) setCatalogView("standards");
    if (window.location.hash === "#past-exams") setSelectedSource("dipifr-acca-");
  }, []);
  const [selectedSource, setSelectedSource] = useState("all");
  const [stage, setStage] = useState<"catalog" | "start" | "exam">("catalog");
  const [paper, setPaper] = useState<DipIfrMockPaper>(paper01);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const attemptRef = useRef<Attempt | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [saveOk, setSaveOk] = useState(true);
  const [unreadableSaved, setUnreadableSaved] = useState(false);
  const [contentWarning, setContentWarning] = useState(false);
  const [now, setNow] = useState(Date.now);
  const [mode, setMode] = useState<AttemptMode>("timed");
  const [singleId, setSingleId] = useState(paper01.questions[0].id);
  const [partByQuestion, setPartByQuestion] = useState<Record<string, string>>({});
  const [tab, setTab] = useState<MobileTab>("question");
  const [solutions, setSolutions] = useState<MockQuestionSolution[] | null>(null);
  const [solutionError, setSolutionError] = useState(false);
  const [revealRequested, setRevealRequested] = useState(false);
  const [retrySolution, setRetrySolution] = useState(0);
  const [confirm, setConfirm] = useState<"submit" | "reveal" | "restart" | null>(null);
  const confirmRef = useRef<HTMLDialogElement>(null);

  // Library navigation and the site's global smooth-scroll must not leave
  // the catalog or newly opened exam half off-screen. Reset after the DOM
  // commits, and let the timer header remain flush with the viewport.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const frame = window.requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));
    return () => window.cancelAnimationFrame(frame);
  }, [stage]);
  useLayoutEffect(() => {
    if (stage !== "exam") return;
    document.querySelectorAll<HTMLElement>(".dm-question-pane,.dm-answer-pane").forEach(pane => { pane.scrollTop = 0; });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [stage, attempt?.currentQuestionId]);
  useLayoutEffect(() => {
    if (stage === "exam" && window.matchMedia("(max-width: 899px)").matches) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [stage, tab]);

  const persist = useCallback((next: Attempt, replaceExisting = false) => {
    attemptRef.current = next;
    setAttempt(next);
    if (next.status === "submitted") setConfirm(current => current === "submit" || current === "reveal" ? null : current);
    try { setSaveOk(saveAttempt(window.localStorage, next, { replaceExisting })); }
    catch { setSaveOk(false); }
  }, []);

  useEffect(() => {
    try {
      const lastId = window.localStorage.getItem(LAST_PAPER_KEY);
      const last = allSlots.find(slot => slot.paper?.id === lastId)?.paper;
      if (last && last.id !== paper01.id) {
        setHydrated(false);
        setPaper(last);
        setSingleId(last.questions[0].id);
        if (practiceById(last.id)) { setCatalogView("standards"); setMode("single"); }
      }
    } catch { /* Existing local-storage warning handles unavailable storage. */ }
  }, []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey(paper.id));
      const saved = loadAttempt(window.localStorage, paper.id, paper.questions.map(q => q.id));
      setUnreadableSaved(raw !== null && saved === null);
      attemptRef.current = saved;
      setAttempt(saved);
      setSaveOk(saved ? saveAttempt(window.localStorage, saved) : true);
    } catch { setSaveOk(false); }
    setNow(Date.now());
    setHydrated(true);
  }, [paper]);

  useEffect(() => {
    const active = attemptRef.current;
    if (!active || active.status !== "in-progress" || active.mode !== "timed") return;
    const tick = () => {
      const current = attemptRef.current;
      if (!current || current.status !== "in-progress") return;
      const time = Date.now();
      setNow(time);
      const next = reconcileAttempt(current, time);
      if (next.status !== current.status) persist(next);
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    window.addEventListener("focus", tick);
    document.addEventListener("visibilitychange", tick);
    return () => { window.clearInterval(interval); window.removeEventListener("focus", tick); document.removeEventListener("visibilitychange", tick); };
  }, [attempt?.attemptId, attempt?.status, attempt?.mode, persist]);

  useEffect(() => {
    const active = attemptRef.current;
    if (stage !== "exam" || active?.status !== "submitted" || active.paperId !== paper.id || !revealRequested) return;
    const loader = allSlots.find(slot => slot.paper?.id === paper.id)?.loadSolutions;
    if (!loader) return;
    let current = true;
    setSolutionError(false);
    setSolutions(null);
    loader().then(value => { if (current) setSolutions(value.filter(item => active.questionIds.includes(item.questionId))); }).catch(() => { if (current) setSolutionError(true); });
    return () => { current = false; };
  }, [stage, paper.id, attempt?.attemptId, attempt?.status, revealRequested, retrySolution]);

  useEffect(() => {
    const dialog = confirmRef.current;
    if (!dialog) return;
    if (confirm && !dialog.open) dialog.showModal();
    else if (!confirm && dialog.open) dialog.close();
  }, [confirm]);

  function choose(nextPaper: DipIfrMockPaper) {
    setRevealRequested(false);
    setSolutions(null);
    setSolutionError(false);
    if (nextPaper.id !== paper.id) {
      setHydrated(false);
      attemptRef.current = null;
      setAttempt(null);
      setUnreadableSaved(false);
      setSolutions(null);
      setContentWarning(false);
    }
    try { window.localStorage.setItem(LAST_PAPER_KEY, nextPaper.id); }
    catch { /* Choosing remains possible without local storage. */ }
    setPaper(nextPaper);
    setMode(practiceById(nextPaper.id) ? "single" : "timed");
    setSingleId(nextPaper.questions[0].id);
    setStage("start");
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
  function enterSaved() {
    setRevealRequested(false);
    setSolutions(null);
    if (!attemptRef.current || attemptRef.current.paperId !== paper.id) return;
    const current = reconcileAttempt(attemptRef.current, Date.now());
    persist(current);
    setStage("exam");
    setTab("question");
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
  function start() {
    setRevealRequested(false);
    setSolutionError(false);
    const next = createAttempt(paper.id, paper.questions.map(q => q.id), mode, Date.now(), mode === "single" ? singleId : undefined);
    persist(next, true);
    setUnreadableSaved(false);
    setContentWarning(false);
    setPartByQuestion({});
    setSolutions(null);
    setTab("question");
    setNow(Date.now());
    setStage("exam");
    setConfirm(null);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
  function begin() {
    if (attemptRef.current || unreadableSaved) setConfirm("restart"); else start();
  }
  function transition(transform: (current: Attempt) => Attempt) {
    const current = attemptRef.current;
    if (current) persist(transform(current));
  }
  function update(patch: Parameters<typeof updateAnswer>[2]) {
    transition(current => updateAnswer(current, current.currentQuestionId, patch, Date.now()));
  }
  function switchQuestion(questionId: string) {
    const isReview = attemptRef.current?.status === "submitted";
    transition(current => selectQuestion(current, questionId, Date.now()));
    if (!isReview) setTab("question");
  }
  function confirmAction() {
    if (confirm === "submit" || confirm === "reveal") {
      const showNow = confirm === "reveal" && attemptRef.current?.mode !== "timed";
      if (confirm === "reveal" && !showNow) return;
      transition(current => submitAttempt(current, Date.now(), "manual"));
      setRevealRequested(showNow);
      setConfirm(null);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    } else if (confirm === "restart") start();
  }
  const question = attempt ? paper.questions.find(q => q.id === attempt.currentQuestionId) : undefined;
  const answer = attempt && question ? attempt.answers[question.id] : undefined;
  const part = question?.parts.find(item => item.id === partByQuestion[question.id]) ?? question?.parts[0];
  function selectPart(id: string) {
    if (!question) return;
    setPartByQuestion(old => ({ ...old, [question.id]: id }));
    setTab("answer");
  }
  const time = attempt ? remainingMs(attempt, now) : null;
  const currentIndex = attempt ? attempt.questionIds.indexOf(attempt.currentQuestionId) : -1;
  const started = attempt?.questionIds.filter(id => {
    const item = attempt.answers[id];
    return !!(item.writing || item.notes || Object.keys(item.cells).length);
  }).length ?? 0;
  const standalone = !!practiceById(paper.id);
  const source = paper.questions[0].sourceScan;
  const marks = paper.questions.filter(q => attempt?.questionIds.includes(q.id)).reduce((total,q)=>total+q.parts.reduce((n,p)=>n+p.marks,0),0);

  return <div dir="rtl" lang="ar" className="dipifr-mock-root" data-dipifr-mock data-mock-ready={hydrated}>
    {unreadableSaved && <div className="dm-storage-warning" role="alert"><TriangleAlert size={18} /> توجد محاولة محفوظة تعذر قراءتها. لم تُحذف؛ ستُستبدل فقط إذا أكدت بدء محاولة جديدة.</div>}
    {contentWarning && <div className="dm-storage-warning" role="alert"><TriangleAlert size={18} /> تجاوزت سعة الإجابة. لم تُستبدل الإجابة المحفوظة. اختصر النص الجديد أو صدّر إجاباتك.</div>}
    {!(stage === "exam" && attempt?.status === "in-progress") && <header className="flex px-3 py-1 print:hidden"><GlobalBackButton library /></header>}
    {stage === "catalog" && <MockCatalog saved={attempt} ready={hydrated} onChoose={choose} onResume={enterSaved} view={catalogView} onView={setCatalogView} standard={selectedStandard} onStandard={setSelectedStandard} sourceFilter={selectedSource} onSourceFilter={setSelectedSource}/>}
    {stage === "start" && <main className="dm-start">
      <button className="dm-back" type="button" onClick={() => setStage("catalog")}><ChevronRight size={19}/> {standalone ? "العودة إلى اختيار الأسئلة" : "العودة إلى النماذج"}</button>
      <div className="dm-start-hero"><span className="dm-eyebrow">{standalone ? practiceById(paper.id)?.label : "النموذج " + String(paper.number).padStart(2, "0")} · {paper.session}</span>
        <h1>{standalone ? "قبل بدء التدريب" : "قبل بدء الامتحان"}</h1><p>{standalone ? paper.questions[0].title : "اختر طريقة التدريب الملائمة لك. يمكنك التنقل بين الأسئلة دون قيود."}</p></div>
      <div className="dm-start-grid">
        <section className="dm-panel"><h2>تعليمات الامتحان</h2>
          {standalone ? <ul className="dm-instruction-list"><li><BookOpen size={21}/><span><b>تدريب على سؤال منفرد</b><br/>محاولة منفصلة عن النموذج الكامل، بلا مؤقت.</span></li><li><ShieldCheck size={21}/><span><b>حفظ واستئناف محلي</b><br/>الحل متاح بعد التسليم.</span></li>{source && <li><FileText size={21}/><span>نص السؤال الأصلي بصورة قابلة للتكبير. راجع معايير سنة الامتحان.</span></li>}</ul> : <><ul className="dm-instruction-list">
            <li><Clock3 size={21}/><span><b>3 ساعات و15 دقيقة</b><br/>اقترح 45 دقيقة لكل سؤال و15 دقيقة للقراءة النهائية والمراجعة.</span></li>
            <li><ClipboardList size={21}/><span><b>4 أسئلة × 25 درجة</b><br/>أجب عن كل المطلوب، موضحًا الحسابات والقيود والأسباب.</span></li>
            <li><Flag size={21}/><span><b>التنقل والمراجعة</b><br/>يمكنك تعليم سؤال والعودة إليه في أي وقت قبل التسليم.</span></li>
            <li><ShieldCheck size={21}/><span><b>حفظ واستئناف محلي</b><br/>الوقت يستمر في الوضع الموقوت وإن غادرت؛ الحلول متاحة بعد التسليم فقط.</span></li>
          </ul>
          <p className="dm-hint">ورقة الأسئلة باللغة الإنجليزية لمحاكاة الاختبار. واجهة التدريب عربية، مع الحل والتصحيح بالعربية والإنجليزية.</p></>}
        </section>
        <section className="dm-panel"><h2>وضع المحاولة</h2>
          <div className="dm-mode-list" role="radiogroup" aria-label="وضع المحاولة">{modes.filter(item => !standalone || item.id==="single").map(({ id, title, description, icon: Icon }) => <label className="dm-mode" key={id} data-selected={mode === id || undefined}>
            <input type="radio" name="dipifr-mode" value={id} checked={mode === id} onChange={() => setMode(id)} />
            <Icon size={22}/><span><strong>{title}</strong><small>{standalone ? "تدريب مستقل على السؤال المختار دون مؤقت إلزامي" : description}</small></span>
          </label>)}</div>
          {mode === "single" && !standalone && <label className="dm-select-label">السؤال المطلوب
            <select value={singleId} onChange={event => setSingleId(event.target.value)} aria-label="اختر السؤال المنفرد">
              {paper.questions.map(item => <option value={item.id} key={item.id}>Q{item.number} · {item.title}</option>)}
            </select></label>}
          <button className="dm-primary dm-start-button" type="button" disabled={!hydrated} onClick={begin} data-mock-start><Play size={20} /> ابدأ المحاولة</button>
          {attempt && <button className="dm-secondary dm-start-button" type="button" onClick={enterSaved}>استئناف / مراجعة المحاولة المحفوظة</button>}
        </section>
      </div>
    </main>}
    {!saveOk && <div className="dm-storage-warning" role="alert"><TriangleAlert size={18} /> تعذر الحفظ المحلي (قد تكون السعة ممتلئة أو توجد محاولة أحدث). صدّر إجاباتك قبل المغادرة.</div>}
    {stage === "exam" && attempt && attempt.status === "in-progress" && question && answer && part && (
      <main className="dm-exam" data-mock-attempt data-mode={attempt.mode}>
        <header className="dm-exam-bar">
          <div className="flex mb-2 print:hidden"><GlobalBackButton library beforeBack={() => saveOk || window.confirm("تعذر حفظ المحاولة محليًا. هل تريد المغادرة رغم ذلك؟")} /></div>
          <div className="dm-exam-topline">
            <button type="button" className="dm-icon-button" aria-label="العودة إلى النماذج مع حفظ المحاولة" title="العودة إلى النماذج" onClick={() => setStage("catalog")}><ArrowLeft size={19}/></button>
            <span className="dm-exam-brand"><GraduationCap size={20}/> <bdi>DipIFR · {standalone ? ("Q" + paper.questions[0].number) : String(paper.number).padStart(2, "0")}</bdi></span>
            <span className={`dm-timer ${time !== null && time <= 5 * 60_000 ? "dm-timer-alert" : ""}`} aria-label="الوقت المتبقي" data-mock-timer><AlarmClock size={20}/><bdi>{durationLabel(time)}</bdi></span>
            <div className="dm-top-actions">
              <button type="button" className="dm-icon-button dm-desktop-only" title="تنزيل الإجابات" aria-label="تنزيل الإجابات" onClick={() => exportMockAnswers(paper, attempt)}><Download size={18}/></button>
              <button type="button" className="dm-icon-button dm-desktop-only" title="طباعة الإجابات" aria-label="طباعة الإجابات" onClick={() => window.print()}><Printer size={18}/></button>
              <button type="button" className="dm-submit-button" onClick={() => setConfirm("submit")} data-mock-submit>تسليم</button>
            </div>
          </div>
          <div className="dm-exam-progress"><span>بدأت {started} من {attempt.questionIds.length} سؤال</span>
            <progress max={attempt.questionIds.length} value={started} aria-label="تقدم الإجابات"/><span className="dm-save-status" data-mock-save>{saveOk ? "تم الحفظ محليًا" : "الحفظ غير متاح"}</span></div>
          {attempt.mode !== "timed" && <div className="dm-practice-reveal"><button type="button" className="dm-secondary" data-mock-practice-reveal onClick={() => setConfirm("reveal")}>إظهار الإجابات</button><span>ينهي المحاولة ويفتح التصحيح الذاتي.</span></div>}
          <div className="dm-time-warning" role="status" aria-live="polite">{warningText(time)}</div>
          <nav className="dm-question-nav" aria-label="التنقل بين الأسئلة">
            {attempt.questionIds.map(id => {
              const item = paper.questions.find(q => q.id === id)!;
              const status = attemptStatus(attempt, id);
              return <button type="button" key={id} data-mock-question={item.number} data-status={status} aria-current={question.id === id ? "page" : undefined} onClick={() => switchQuestion(id)}>
                <b>س{item.number}</b><span>{status === "flagged" ? "معلّم" : status === "in-progress" ? "قيد الإجابة" : "لم يبدأ"}</span>
                {status === "flagged" && <Flag size={13}/>}
              </button>;
            })}
            <button type="button" className="dm-flag-button" onClick={() => transition(current => toggleFlag(current, question.id, Date.now()))} aria-pressed={answer.flagged} data-mock-flag>
              <Flag size={17} fill={answer.flagged ? "currentColor" : "none"}/><span>علّم للمراجعة</span>
            </button>
          </nav>
        </header>
        <div className="dm-workspace">
          <div className="dm-question-pane" data-mobile-active={tab === "question"}>
            <div className="dm-pane-label"><span>ورقة الأسئلة · English</span><span>{source ? source.label : "إرشاد: 45 دقيقة للسؤال"}</span></div>
            <QuestionPaper question={question} partId={part.id} onPart={selectPart} standalone={standalone}/>
          </div>
          <aside className="dm-answer-pane" data-mobile-active={tab !== "question"}>
            <div className="dm-pane-label"><span>مساحة إجابة الطالب</span><span>{part.label} · {part.marks} درجة</span></div>
            <div className="dm-desktop-tabs" role="group" aria-label="أدوات الإجابة">
              {tabs.filter(item => item.id !== "question").map(({ id, title, Icon }) => <button type="button" key={id}
                className={tab === id || (tab === "question" && id === "answer") ? "dm-tab-active" : ""} onClick={() => setTab(id)} data-mock-desktop-tab={id}><Icon size={17}/>{title}</button>)}
            </div>
            <section className="dm-answer-tab" data-tab-visible={tab === "answer" || tab === "question"} data-tab="answer">
              <div className="dm-part-tabs" role="group" aria-label="أجزاء إجابة السؤال">
                {question.parts.map(item => <button type="button" key={item.id} aria-pressed={item.id === part.id} data-mock-part={item.id} onClick={() => setPartByQuestion(old => ({ ...old, [question.id]: item.id }))}>
                  <bdi>{item.label}</bdi><span>{item.marks}</span>
                </button>)}
              </div>
              <p className="dm-answer-requirement" dir="ltr" lang="en">{part.requirement}</p>
              <MockWritingEditor key={question.id + ":" + part.id} value={decodeWriting(answer.writing)[part.id] ?? ""}
                label={`إجابة السؤال ${question.number} الجزء ${part.label}`} onChange={value => {
                  const live = attemptRef.current?.answers[question.id];
                  if (live) {
                    const writing = encodeWriting({ ...decodeWriting(live.writing), [part.id]: value });
                    if (writing.length > MAX_WRITING_LENGTH) { setContentWarning(true); return false; }
                    setContentWarning(false);
                    update({ writing });
                    return true;
                  }
                }}/>
            </section>
            <section className="dm-answer-tab" data-tab-visible={tab === "calculations"} data-tab="calculations">
              <MockSpreadsheet key={question.id} cells={answer.cells} onChange={cells => update({ cells })}/>
              <MockCalculator/>
            </section>
            <section className="dm-answer-tab" data-tab-visible={tab === "notes"} data-tab="notes">
              <div className="dm-notes"><label htmlFor="dm-notes">مسودة الملاحظات للسؤال {question.number}</label>
                <p>استخدمها لتنظيم الوقائع أو خطوات الحل قبل كتابة الإجابة.</p>
                <textarea id="dm-notes" value={answer.notes} maxLength={20_000} dir="auto" placeholder="Key dates, assumptions, workings…" onChange={event => update({ notes: event.target.value })} data-mock-notes />
              </div>
            </section>
            <nav className="dm-next-previous" aria-label="السؤال السابق والتالي">
              <button type="button" className="dm-secondary" disabled={currentIndex <= 0} onClick={() => switchQuestion(attempt.questionIds[currentIndex - 1])}><ChevronRight size={19}/> السابق</button>
              <button type="button" className="dm-secondary" disabled={currentIndex >= attempt.questionIds.length - 1} onClick={() => switchQuestion(attempt.questionIds[currentIndex + 1])}>التالي <ChevronLeft size={19}/></button>
            </nav>
            <div className="dm-mobile-export"><button type="button" className="dm-secondary" onClick={() => exportMockAnswers(paper, attempt)}><Download size={16}/> تنزيل الإجابات</button>
              <button type="button" className="dm-secondary" onClick={() => window.print()}><Printer size={16}/> طباعة</button></div>
          </aside>
        </div>
        <nav className="dm-mobile-tabs" aria-label="مساحات الامتحان">
          {tabs.map(({ id, title, Icon }) => <button type="button" key={id} aria-pressed={tab === id} onClick={() => setTab(id)} data-mock-mobile-tab={id}><Icon size={22}/><span>{title}</span></button>)}
        </nav>
      </main>
    )}
    {stage === "exam" && attempt?.status === "submitted" && <main className="dm-submitted">
      <button className="dm-back" type="button" onClick={() => setStage("catalog")}><ChevronRight size={19}/> {standalone ? "العودة إلى اختيار الأسئلة" : "العودة إلى النماذج"}</button>
      {attempt.submitReason === "expired" && <p className="dm-expired" role="status">انتهى الوقت وسُلّمت المحاولة تلقائيًا. إجاباتك محفوظة للمراجعة.</p>}
      {source && revealRequested ? <section className="dm-panel dm-source-review"><h2>الحل الأصلي · {source.label}</h2><p>نص الإجابة المرتبط بهذا السؤال فقط. لا يوجد تصحيح آلي لهذه النسخ؛ راجع إجابتك وقارنها بملف المصدر.</p><details><summary>نص السؤال الأصلي</summary><SourceTranscript source={source} kind="question"/></details><details open><summary>إجابتك المحفوظة</summary><pre dir="auto">{writingText(decodeWriting(attempt.answers[paper.questions[0].id].writing).q1a ?? "") || "—"}</pre></details><SourceTranscript source={source} kind="answer"/><button type="button" className="dm-secondary" onClick={()=>exportMockAnswers(paper,attempt)}><Download size={17}/> تنزيل الإجابات والحسابات</button><button type="button" className="dm-secondary" onClick={()=>choose(paper)}>إعادة التدريب</button></section> : solutions ? <MockReview paper={paper} attempt={attempt} solutions={solutions}
        onToggle={(id, mark) => transition(current => toggleReviewItem(current, id, mark, Date.now()))}
        onSelect={switchQuestion} onRetry={() => choose(paper)}
        onExport={() => exportMockAnswers(paper, attempt, solutions)} onPrint={() => window.print()} />
        : !revealRequested ? <section className="dm-panel dm-reveal-panel"><h2>تم تسليم إجاباتك</h2><p>المحاولة محفوظة وغير قابلة للتعديل. اعرض الإجابات النموذجية عند استعدادك للتصحيح الذاتي.</p><button type="button" className="dm-primary" data-mock-reveal onClick={() => setRevealRequested(true)}>إظهار الإجابات</button><button type="button" className="dm-secondary" onClick={() => exportMockAnswers(paper,attempt)}><Download size={17}/> تنزيل الإجابات</button></section>
        : <div className="dm-panel" role={solutionError ? "alert" : "status"}><h2>{solutionError ? "تعذر تحميل الحل. أعد المحاولة مع بقاء إجاباتك محفوظة." : "جاري تحميل الحلول بعد التسليم…"}</h2>{solutionError && <button type="button" className="dm-secondary" onClick={() => setRetrySolution(n=>n+1)}>إعادة محاولة التحميل</button>}</div>}
    </main>}
    {attempt && <MockPrintReport paper={paper} attempt={attempt} solutions={attempt.status === "submitted" && revealRequested ? solutions ?? undefined : undefined}/>}
    <dialog ref={confirmRef} className="dm-dialog" aria-labelledby="dm-confirm-heading"
      onCancel={event => { event.preventDefault(); setConfirm(null); }}
      onClose={() => setConfirm(null)}>
      <h2 id="dm-confirm-heading">{confirm === "reveal" ? "إظهار الإجابات وإنهاء التدريب؟" : confirm === "submit" ? "تأكيد تسليم الإجابات" : "بدء محاولة جديدة؟"}</h2>
      <p>{confirm === "reveal" ? "سيتم تسليم إجابتك وحفظها للمقارنة مع الحل النموذجي. لن تعدّل إجابتك في المحاولة نفسها؛ يمكنك بدء محاولة جديدة لاحقًا." : confirm === "submit" ? `بدأت ${started} من ${attempt?.questionIds.length ?? 0} أسئلة (إجمالي ${marks} درجة). بعد التسليم لن يمكنك تعديل الإجابة، ويمكنك طلب إظهار الحل النموذجي.` : "سيحل السجل الجديد محل المحاولة المحفوظة لهذا النموذج. لن تبقى محفوظة بعد التأكيد."}</p>
      {confirm === "restart" && attempt && <button type="button" className="dm-secondary" onClick={() => exportMockAnswers(paper, attempt)}><Download size={18}/> تنزيل المحاولة السابقة</button>}
      <div className="dm-dialog-buttons"><button type="button" className="dm-secondary" onClick={() => setConfirm(null)}>إلغاء</button><button data-mock-confirm className="dm-primary" type="button" onClick={confirmAction}>{confirm === "reveal" ? "تسليم وإظهار الإجابات" : confirm === "submit" ? "أؤكد التسليم" : "ابدأ محاولة جديدة"}</button></div>
    </dialog>
  </div>;
}

