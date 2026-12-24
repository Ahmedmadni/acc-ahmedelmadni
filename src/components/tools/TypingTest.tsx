import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  Timer,
  RotateCcw,
  Play,
  Trophy,
  Languages,
  Type,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { StatTile } from "@/components/StatTile";
import type {
  ExplainCollection,
  ExplainParagraph,
  ExplainTopic,
} from "@/data/typing-explain-catalog";
import { typingMetrics } from "@/lib/typing-metrics";

type TestLang = "ar" | "en" | "fr" | "es";
type Duration = 30 | 60 | 120;

const SAMPLES: Record<TestLang, string[]> = {
  ar: [
    "المحاسبة هي لغة الأعمال التي تساعد المنظمات على قياس الأداء المالي واتخاذ قرارات استراتيجية مبنية على بيانات دقيقة وموثوقة في الوقت المناسب.",
    "تعتمد المعايير الدولية للتقرير المالي على مبدأ الشفافية والإفصاح الكامل لجميع الأطراف ذات المصلحة من مستثمرين ومقرضين وجهات تنظيمية.",
    "إدارة التدفق النقدي تعد من أهم العوامل التي تحدد استمرارية الشركات الناشئة في السوق ونجاحها على المدى الطويل في بيئة تنافسية متغيرة.",
    "تحليل القوائم المالية يكشف عن مواطن القوة والضعف في الأداء التشغيلي للمنشأة ويساعد الإدارة على بناء خطط تطوير فعّالة ومدروسة.",
  ],
  en: [
    "Accounting is the language of business that helps organizations measure financial performance and make strategic decisions based on accurate, timely, and reliable data.",
    "International financial reporting standards rely on transparency and full disclosure to all stakeholders, including investors, lenders, and regulators across markets.",
    "Cash flow management is one of the most critical factors that determine the survival of startups and their long-term success in a competitive environment.",
    "Reading financial statements reveals strengths and weaknesses in operational performance and helps management craft effective, data-driven improvement plans.",
  ],
  fr: [
    "La comptabilité est le langage des affaires qui aide les organisations à mesurer la performance financière et à prendre des décisions stratégiques fondées sur des données fiables.",
    "Les normes internationales d'information financière reposent sur la transparence et la divulgation complète à toutes les parties prenantes du marché.",
  ],
  es: [
    "La contabilidad es el lenguaje de los negocios que ayuda a las organizaciones a medir el desempeño financiero y a tomar decisiones estratégicas basadas en datos confiables.",
    "Las normas internacionales de información financiera se basan en la transparencia y la divulgación completa a todas las partes interesadas en el mercado.",
  ],
};

const LANG_LABELS: Record<TestLang, { ar: string; en: string }> = {
  ar: { ar: "العربية", en: "Arabic" },
  en: { ar: "الإنجليزية", en: "English" },
  fr: { ar: "الفرنسية", en: "French" },
  es: { ar: "الإسبانية", en: "Spanish" },
};

function pickSample(lang: TestLang, previous?: string) {
  const pool = SAMPLES[lang].filter((sample) => sample !== previous);
  return pool[Math.floor(Math.random() * pool.length)] ?? SAMPLES[lang][0];
}
type ExplainCatalog = typeof import("@/data/typing-explain-catalog");
type Mode = "general" | "explain";
const isExplainLang = (value: TestLang): value is "ar" | "en" => value === "ar" || value === "en";
const selectClass =
  "min-h-11 w-full min-w-0 rounded-lg border border-[#d7aa52]/40 bg-[#04101f] px-3 py-2 text-sm text-[var(--fg)] outline-none focus-visible:ring-2 focus-visible:ring-[#f3d28a]";

export function TypingTest({ lang }: { lang: Lang }) {
  const [testLang, setTestLang] = useState<TestLang>(lang === "ar" ? "ar" : "en");
  const [duration, setDuration] = useState<Duration>(60);
  // Deterministic on first render; picking a new text remains available.
  const [text, setText] = useState(() => SAMPLES[lang === "ar" ? "ar" : "en"][0]);
  const [mode, setMode] = useState<Mode>("general");
  const [ready, setReady] = useState(false);
  const [catalog, setCatalog] = useState<ExplainCatalog | null>(null);
  const [collection, setCollection] = useState<ExplainCollection>("dipifr");
  const [topicId, setTopicId] = useState("ias-16");
  const [paragraphId, setParagraphId] = useState("");
  const [loadingExplain, setLoadingExplain] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const loadRequest = useRef(0);
  const selectedTopic = catalog?.EXPLAIN_TOPICS.find((topic) => topic.id === topicId);
  const selectedParagraph = selectedTopic?.paragraphs.find(
    (paragraph) => paragraph.id === paragraphId,
  );
  const filteredTopics =
    catalog?.EXPLAIN_TOPICS.filter((topic) => topic.collection === collection) ?? [];
  const [input, setInput] = useState("");
  const [started, setStarted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState<{ wpm: number; acc: number } | null>(null);
  const startRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const inputValueRef = useRef("");
  const finishedRef = useRef(false);
  const bestRef = useRef<{ wpm: number; acc: number } | null>(null);
  const testLangRef = useRef(testLang);
  const l = (ar: string, en: string) => (lang === "ar" ? ar : en);

  useEffect(() => {
    setReady(true);
    try {
      const raw = localStorage.getItem("typing-best");
      if (raw) {
        bestRef.current = JSON.parse(raw);
        setBest(bestRef.current);
      }
    } catch {
      /* noop */
    }
  }, []);

  const finish = useCallback((elapsedSec: number, value: string, target: string) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setElapsed(elapsedSec);
    setFinished(true);
    setStarted(false);
    const metrics = typingMetrics(value, target, elapsedSec, true);
    const score = { wpm: metrics.wpm, acc: metrics.accuracy };
    if (!bestRef.current || score.wpm > bestRef.current.wpm) {
      bestRef.current = score;
      setBest(score);
      try {
        localStorage.setItem("typing-best", JSON.stringify(score));
      } catch {
        /* noop */
      }
    }
  }, []);

  useEffect(() => {
    if (!started || finished) return;
    const id = setInterval(() => {
      if (startRef.current === null || finishedRef.current) return;
      const el = Math.min(duration, Math.floor((Date.now() - startRef.current) / 1000));
      setElapsed(el);
      if (el >= duration) finish(el, inputValueRef.current, text);
    }, 200);
    return () => clearInterval(id);
  }, [started, finished, duration, finish, text]);

  const { wpm, accuracy } = useMemo(
    () => typingMetrics(input, text, elapsed, finished),
    [input, text, elapsed, finished],
  );

  function startIfNeeded() {
    if (startRef.current === null && !finishedRef.current) {
      startRef.current = Date.now();
      setStarted(true);
    }
  }

  function clearAttempt(nextText: string, focus = true) {
    setText(nextText);
    setInput("");
    inputValueRef.current = "";
    setElapsed(0);
    setStarted(false);
    setFinished(false);
    finishedRef.current = false;
    startRef.current = null;
    if (focus) setTimeout(() => inputRef.current?.focus(), 50);
  }

  function pickParagraph(topic: ExplainTopic, paragraph: ExplainParagraph, nextLang: "ar" | "en") {
    setCollection(topic.collection);
    setTopicId(topic.id);
    setParagraphId(paragraph.id);
    setTestLang(nextLang);
    testLangRef.current = nextLang;
    clearAttempt(paragraph.text[nextLang], false);
  }

  async function openExplain() {
    if (mode === "explain" || loadingExplain) return;
    const request = ++loadRequest.current;
    setLoadError(false);
    setLoadingExplain(true);
    try {
      const data = catalog ?? (await import("@/data/typing-explain-catalog"));
      if (loadRequest.current !== request) return;
      setCatalog(data);
      const topic =
        data.EXPLAIN_TOPICS.find((item) => item.id === topicId) ?? data.EXPLAIN_TOPICS[0];
      const paragraph =
        topic.paragraphs.find((item) => item.id === paragraphId) ?? topic.paragraphs[0];
      const nextLang = testLangRef.current;
      setMode("explain");
      pickParagraph(topic, paragraph, isExplainLang(nextLang) ? nextLang : "en");
    } catch {
      if (loadRequest.current === request) setLoadError(true);
    } finally {
      if (loadRequest.current === request) setLoadingExplain(false);
    }
  }

  function general(newLang?: TestLang) {
    ++loadRequest.current;
    setLoadingExplain(false);
    setLoadError(false);
    const nextLang = newLang ?? testLang;
    setMode("general");
    setTestLang(nextLang);
    testLangRef.current = nextLang;
    clearAttempt(
      pickSample(nextLang, mode === "general" && nextLang === testLang ? text : undefined),
    );
  }

  function changeLanguage(nextLang: TestLang) {
    if (mode === "explain" && selectedTopic && selectedParagraph && isExplainLang(nextLang)) {
      pickParagraph(selectedTopic, selectedParagraph, nextLang);
    } else {
      general(nextLang);
    }
  }

  function reset(newText = true) {
    if (mode === "explain" && selectedTopic && selectedParagraph && isExplainLang(testLang)) {
      const pool = selectedTopic.paragraphs;
      const index = pool.findIndex((paragraph) => paragraph.id === selectedParagraph.id);
      const paragraph = newText ? pool[(index + 1) % pool.length] : selectedParagraph;
      setParagraphId(paragraph.id);
      clearAttempt(paragraph.text[testLang]);
    } else {
      clearAttempt(pickSample(testLang, text));
    }
  }

  function changeCollection(value: ExplainCollection) {
    const topic = catalog?.EXPLAIN_TOPICS.find((item) => item.collection === value);
    if (topic && isExplainLang(testLang)) pickParagraph(topic, topic.paragraphs[0], testLang);
  }
  function changeTopic(id: string) {
    const topic = filteredTopics.find((item) => item.id === id);
    if (topic && isExplainLang(testLang)) pickParagraph(topic, topic.paragraphs[0], testLang);
  }
  function changeParagraph(id: string) {
    const paragraph = selectedTopic?.paragraphs.find((item) => item.id === id);
    if (selectedTopic && paragraph && isExplainLang(testLang))
      pickParagraph(selectedTopic, paragraph, testLang);
  }

  const isRTL = testLang === "ar";
  const remaining = Math.max(0, duration - elapsed);

  return (
    <div
      className="min-w-0 space-y-5"
      data-typing-test
      data-typing-mode={mode}
      data-typing-ready={ready}
    >
      <section
        aria-label={l("مجموعة التدريب", "Training collection")}
        className="min-w-0 space-y-3 rounded-xl border border-[#d7aa52]/25 bg-white/[0.04] p-3 sm:p-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          {(["general", "explain"] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={mode === item}
              data-typing-collection={item}
              onClick={() => (item === "general" ? general() : void openExplain())}
              disabled={item === "explain" && loadingExplain}
              className={`inline-flex min-h-11 min-w-0 items-center gap-2 rounded-lg border border-[#d7aa52]/30 px-3 py-2 text-sm font-bold focus-visible:ring-2 focus-visible:ring-[#f3d28a] ${mode === item ? "bg-[#f3d28a] text-[#04101f]" : "text-[#f3d28a] hover:bg-white/5"}`}
            >
              {item === "explain" && <BookOpen className="size-4 shrink-0" aria-hidden="true" />}
              {item === "general"
                ? l("نصوص عامة", "General texts")
                : l("تدريب EXPLAIN · الشهادات المهنية", "EXPLAIN · Professional certificates")}
            </button>
          ))}
        </div>
        {loadingExplain && (
          <p role="status" className="text-sm text-[#f3d28a]">
            {l("جارٍ تحميل فقرات الشرح…", "Loading explanation paragraphs…")}
          </p>
        )}
        {loadError && (
          <p role="alert" className="text-sm text-[#f3d28a]">
            {l(
              "تعذر تحميل الفقرات. حاول مجددًا؛ النصوص العامة ما زالت متاحة.",
              "Could not load explanations. Try again; general texts are still available.",
            )}
          </p>
        )}
        {mode === "explain" && catalog && selectedTopic && selectedParagraph && (
          <div className="min-w-0 space-y-3" data-typing-explain-ready="true">
            <p className="text-sm leading-6 text-[var(--fg-soft)]">
              {l(
                `${catalog.EXPLAIN_COUNT} فقرة ثنائية اللغة من شروح الموقع الأصلية. اختر المجموعة والموضوع والفقرة؛ العربية والإنجليزية متاحتان. لا تتضمن حلول نماذج الامتحان المخفية أو نصوص امتحانات رسمية، والمكتبة ليست قائمة بالمنهج المقرر.`,
                `${catalog.EXPLAIN_COUNT} bilingual paragraphs from the site's original explanations. Choose a collection, topic and paragraph in Arabic or English. No hidden mock answers or official past-paper text; the library is not an examinable-syllabus list.`,
              )}
            </p>
            <div className="grid min-w-0 gap-3 md:grid-cols-2">
              <label className="min-w-0 space-y-1 text-xs font-semibold text-[#f3d28a]">
                {l("الشهادة / المجموعة", "Certificate / collection")}
                <select
                  data-typing-certification
                  value={collection}
                  onChange={(e) => changeCollection(e.target.value as ExplainCollection)}
                  className={selectClass}
                >
                  {catalog.EXPLAIN_COLLECTIONS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title[lang]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="min-w-0 space-y-1 text-xs font-semibold text-[#f3d28a]">
                {l("المعيار / الموضوع", "Standard / topic")}
                <select
                  data-typing-topic
                  value={topicId}
                  onChange={(e) => changeTopic(e.target.value)}
                  className={selectClass}
                >
                  {filteredTopics.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.code} · {topic.title[lang]} ({topic.paragraphs.length})
                    </option>
                  ))}
                </select>
              </label>
              <label className="min-w-0 space-y-1 text-xs font-semibold text-[#f3d28a] md:col-span-2">
                {l("فقرة التدريب", "Practice paragraph")}
                <select
                  data-typing-paragraph
                  value={paragraphId}
                  onChange={(e) => changeParagraph(e.target.value)}
                  className={selectClass}
                >
                  {selectedTopic.paragraphs.map((paragraph, i) => (
                    <option key={paragraph.id} value={paragraph.id}>
                      {i + 1}. {paragraph.title[lang]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div
              className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 text-xs leading-6 text-[var(--fg-soft)]"
              data-typing-source
            >
              <span>
                {l("المصدر: شرح أصلي من مكتبة الموقع", "Source: original site learning material")}
              </span>
              {selectedParagraph.reference && (
                <bdi className="break-words">{selectedParagraph.reference}</bdi>
              )}
              <a
                href={selectedParagraph.href}
                className="inline-flex min-h-11 items-center gap-1 text-[#f3d28a] no-underline focus-visible:ring-2 focus-visible:ring-[#f3d28a]"
              >
                {l("افتح الدرس", "Open lesson")}{" "}
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs text-[var(--fg-soft)]">
              {l(
                "اكتب الفقرة كما تظهر؛ تطابق الحروف وعلامات الترقيم يُحتسب ضمن الدقة. الفرنسية والإسبانية تعيدان التدريب للنصوص العامة.",
                "Type the paragraph as shown; matching characters and punctuation counts toward accuracy. French and Spanish return to general practice.",
              )}
            </p>
          </div>
        )}
      </section>
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex min-w-0 max-w-full flex-wrap items-center gap-2 rounded-lg border border-[#d7aa52]/30 bg-white/[0.04] p-1">
          <Languages className="ms-2 size-4 text-[#f3d28a]" />
          {(Object.keys(LANG_LABELS) as TestLang[]).map((k) => (
            <button
              key={k}
              onClick={() => changeLanguage(k)}
              data-typing-language={k}
              aria-pressed={testLang === k}
              className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                testLang === k
                  ? "bg-gradient-to-br from-[#f3d28a] to-[#b8862e] text-[#04101f]"
                  : "text-[#f3d28a] hover:bg-white/5"
              }`}
            >
              {LANG_LABELS[k][lang]}
            </button>
          ))}
        </div>

        <div className="inline-flex min-w-0 max-w-full flex-wrap items-center gap-2 rounded-lg border border-[#d7aa52]/30 bg-white/[0.04] p-1">
          <Timer className="ms-2 size-4 text-[#f3d28a]" />
          {([30, 60, 120] as Duration[]).map((d) => (
            <button
              key={d}
              data-typing-duration={d}
              aria-pressed={duration === d}
              onClick={() => {
                setDuration(d);
                reset(false);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                duration === d
                  ? "bg-gradient-to-br from-[#f3d28a] to-[#b8862e] text-[#04101f]"
                  : "text-[#f3d28a] hover:bg-white/5"
              }`}
            >
              {d}s
            </button>
          ))}
        </div>

        <button
          onClick={() => reset()}
          data-typing-new-text
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#d7aa52]/40 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-[#f3d28a] hover:bg-[#d7aa52]/10"
        >
          <RotateCcw className="size-3.5" />
          {lang === "ar" ? "نص جديد" : "New text"}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <StatTile
          icon={<Timer className="size-4" />}
          label={lang === "ar" ? "الوقت المتبقي" : "Time left"}
          value={`${remaining}s`}
        />
        <StatTile icon={<Type className="size-4" />} label="WPM" value={String(wpm)} highlight />
        <StatTile
          icon={<Trophy className="size-4" />}
          label={lang === "ar" ? "الدقة" : "Accuracy"}
          value={`${accuracy}%`}
        />
        <StatTile
          icon={<Trophy className="size-4" />}
          label={lang === "ar" ? "أفضل نتيجة" : "Personal best"}
          value={best ? `${best.wpm} WPM` : "—"}
          sub={best ? `${best.acc}%` : undefined}
        />
      </div>

      <div
        data-typing-target
        lang={testLang}
        dir={isRTL ? "rtl" : "ltr"}
        className="min-w-0 break-words rounded-xl border border-[#d7aa52]/25 bg-[#04101f]/60 p-5 text-lg leading-[2.2] tracking-wide"
      >
        {text.split("").map((ch, i) => {
          let cls = "text-[var(--fg-soft)]/60";
          if (i < input.length)
            cls = input[i] === ch ? "text-emerald-300" : "text-red-400 bg-red-500/10 rounded";
          if (i === input.length) cls += " border-b-2 border-[#f3d28a] animate-pulse";
          return (
            <span key={i} className={cls}>
              {ch}
            </span>
          );
        })}
      </div>

      <textarea
        ref={inputRef}
        data-typing-input
        aria-label={l("نص الكتابة", "Typing input")}
        lang={testLang}
        dir={isRTL ? "rtl" : "ltr"}
        value={input}
        disabled={finished}
        onChange={(e) => {
          startIfNeeded();
          const v = e.target.value;
          inputValueRef.current = v;
          setInput(v);
          if (v.length >= text.length) {
            const seconds = Math.min(
              duration,
              Math.floor((Date.now() - (startRef.current ?? Date.now())) / 1000),
            );
            finish(seconds, v, text);
          }
        }}
        placeholder={lang === "ar" ? "ابدأ الكتابة هنا..." : "Start typing here..."}
        className="min-h-[120px] w-full rounded-xl border border-[#d7aa52]/30 bg-white/[0.04] p-4 text-base text-[var(--fg)] outline-none transition focus:border-[#d7aa52]/70 focus:ring-2 focus:ring-[#d7aa52]/20"
      />

      {finished && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          data-typing-result
          className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-5"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-200">
            <Trophy className="size-4" />
            {lang === "ar" ? "انتهى التمرين!" : "Test complete!"}
          </div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-100">
            {wpm} WPM · {accuracy}%
          </div>
          <button
            onClick={() => reset(false)}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-br from-[#f3d28a] to-[#b8862e] px-3 py-1.5 text-xs font-bold text-[#04101f]"
          >
            <Play className="size-3.5" />
            {lang === "ar" ? "محاولة جديدة" : "Try again"}
          </button>
        </motion.div>
      )}
    </div>
  );
}
