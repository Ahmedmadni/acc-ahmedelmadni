import { useEffect, useState } from "react";

type Lang = "ar" | "en";
const key = "dipifr-study-progress-v1";
const topics = [
  { id: "orientation", ar: "ابدأ هنا: تهيئة DipIFR", en: "Start here: DipIFR orientation" },
  { id: "ias16", ar: "IAS 16 — العقارات والآلات والمعدات", en: "IAS 16 — Property, plant and equipment" },
  { id: "ias23", ar: "IAS 23 — تكاليف الاقتراض", en: "IAS 23 — Borrowing costs" },
  { id: "capstone", ar: "الحالة المشتركة: IAS 16 وIAS 23", en: "Joint case: IAS 16 and IAS 23" },
] as const;
const stages = [
  { id: "not-started", ar: "لم يبدأ", en: "Not started" },
  { id: "studied", ar: "درست الموضوع", en: "Studied" },
  { id: "practised", ar: "تدرّبت", en: "Practised" },
  { id: "reviewed", ar: "راجعت الموضوع", en: "Reviewed" },
  { id: "mastered", ar: "أتقنت الموضوع", en: "Mastered" },
] as const;
type Topic = (typeof topics)[number]["id"];
type Stage = (typeof stages)[number]["id"];
type Progress = Partial<Record<Topic, Stage>>;
type StorageStatus = "loading" | "available" | "temporary";

function isStage(value: unknown): value is Stage {
  return stages.some(stage => stage.id === value);
}

function readProgress(): Progress | null {
  const raw = window.localStorage.getItem(key);
  if (raw === null) return {};
  const decoded: unknown = JSON.parse(raw);
  if (typeof decoded !== "object" || decoded === null || Array.isArray(decoded)) return null;
  const progress: Progress = {};
  for (const [id, value] of Object.entries(decoded)) {
    const topic = topics.find(item => item.id === id);
    if (!topic || !isStage(value)) return null;
    progress[topic.id] = value;
  }
  return progress;
}

export function DipIfrStudyProgress({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const [progress, setProgress] = useState<Progress>({});
  const [storage, setStorage] = useState<StorageStatus>("loading");

  useEffect(() => {
    try {
      const saved = readProgress();
      if (saved === null) {
        setStorage("temporary");
        return;
      }
      setProgress(saved);
      setStorage("available");
    } catch {
      setStorage("temporary");
    }
  }, []);

  function update(topic: Topic, value: string) {
    if (!isStage(value)) return;
    if (storage === "available") {
      try {
        const saved = readProgress();
        if (saved !== null) {
          const next = { ...saved, [topic]: value };
          window.localStorage.setItem(key, JSON.stringify(next));
          setProgress(next);
          return;
        }
      } catch {
        // Keep this attempt usable without overwriting unreadable or inaccessible storage.
      }
      setStorage("temporary");
    }
    setProgress(current => ({ ...current, [topic]: value }));
  }

  const mastered = topics.filter(item => progress[item.id] === "mastered").length;
  const reviewed = topics.filter(item => progress[item.id] === "reviewed" || progress[item.id] === "mastered").length;
  const number = new Intl.NumberFormat(ar ? "ar-SA" : "en-GB");
  const status = storage === "loading"
    ? (ar ? "جارٍ تحميل تقدمك على هذا المتصفح…" : "Loading progress from this browser…")
    : storage === "temporary"
      ? (ar ? "الحفظ المحلي غير متاح. تظل التغييرات في هذه الصفحة فقط." : "Local saving is unavailable. Changes stay on this page only.")
      : (ar ? "كل تغيير يُحفظ في هذا المتصفح فقط، دون حساب أو مزامنة." : "Changes are saved in this browser only, without an account or sync.");

  return (
    <section id="dipifr-progress" lang={lang} dir={ar ? "rtl" : "ltr"} aria-labelledby="dipifr-progress-title"
      className="mx-auto my-5 min-w-0 max-w-6xl scroll-mt-24 rounded-3xl border border-[#A88765]/30 bg-[#FCFBF9] p-5 text-[#1C1B19] sm:p-7">
      <h2 id="dipifr-progress-title" className="text-2xl font-bold">{ar ? "تابع مذاكرتك" : "Track your study"}</h2>
      <p className="mt-2">{ar ? "تقييم شخصي لأربعة موضوعات بداية، وليس درجة امتحان أو دليلًا على النجاح." : "A self-assessment of four starter topics, not an examination grade or evidence of passing."}</p>
      <p role="status" data-storage={storage} className="mt-2 text-sm">{status}</p>
      <p className="mt-3 font-semibold" data-reviewed={reviewed} data-mastered={mastered}>
        {ar ? "موضوعات روجعت أو أُتقنت: " : "Reviewed or mastered: "}
        <bdi>{number.format(reviewed)}/{number.format(topics.length)}</bdi>
        {" · "}{ar ? "أُتقنت: " : "Mastered: "}<bdi>{number.format(mastered)}/{number.format(topics.length)}</bdi>
      </p>
      <p className="mt-2 text-sm">{ar ? "تُستعمل «الأصول الثابتة» كتسمية دراسية شائعة؛ اعتمد عناوين المعايير لتحديد نطاقها." : "‘Fixed assets’ is a common study label; use the applicable standards to determine scope."}</p>
      <ul className="mt-4 grid min-w-0 gap-3 sm:grid-cols-2">
        {topics.map(topic => (
          <li key={topic.id} className="min-w-0 rounded-xl border border-[#A88765]/40 p-3">
            <label htmlFor={`dipifr-progress-${topic.id}`} className="block font-semibold">{topic[lang]}</label>
            <select id={`dipifr-progress-${topic.id}`} value={progress[topic.id] ?? "not-started"}
              disabled={storage === "loading"} onChange={event => update(topic.id, event.currentTarget.value)}
              className="mt-2 min-h-11 w-full max-w-full rounded-md border border-[#7c6045] bg-white px-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              {stages.map(stage => <option key={stage.id} value={stage.id}>{stage[lang]}</option>)}
            </select>
          </li>
        ))}
      </ul>
      <DipIfrWeeklyPlan lang={lang} />
    </section>
  );
}


const weeklyKey = "dipifr-weekly-study-v1";
const actions = [
  { offset: 0, ar: "مراجعة المفاهيم: اشرح قاعدتين من الذاكرة", en: "Concept review: explain two rules from memory" },
  { offset: 2, ar: "تدريب: حل خمسة بنود مستقلة وصحح الأخطاء", en: "Practice: answer five independent items and correct errors" },
  { offset: 4, ar: "مراجعة متباعدة: حل مثال جديد دون الرجوع للملخص", en: "Spaced review: solve a fresh example without notes" },
  { offset: 6, ar: "محاكاة موقّتة: حل سؤالًا وسجّل الزمن والأخطاء لنفسك", en: "Timed mock: answer one question and note your time and errors" },
] as const;

type WeeklyPlan = { start: string; weeks: Record<string, boolean[]> };
const fallbackPlan: WeeklyPlan = { start: "", weeks: {} };

function isDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^20[0-9]{2}-[0-9]{2}-[0-9]{2}$/.test(value)) return false;
  const stamp = new Date(value + "T00:00:00Z");
  return Number.isFinite(stamp.getTime()) && stamp.toISOString().slice(0, 10) === value;
}

function readWeekly(): WeeklyPlan | null {
  const raw = window.localStorage.getItem(weeklyKey);
  if (raw === null) return fallbackPlan;
  const decoded: unknown = JSON.parse(raw);
  if (typeof decoded !== "object" || decoded === null || !("start" in decoded) || !("weeks" in decoded)) return null;
  if (decoded.start !== "" && !isDate(decoded.start)) return null;
  if (typeof decoded.weeks !== "object" || decoded.weeks === null || Array.isArray(decoded.weeks)) return null;
  const weeks: Record<string, boolean[]> = {};
  for (const [date, values] of Object.entries(decoded.weeks)) {
    if (!isDate(date) || !Array.isArray(values) || values.length !== actions.length ||
        !values.every((entry: unknown) => typeof entry === "boolean")) return null;
    weeks[date] = values as boolean[];
  }
  return { start: decoded.start, weeks };
}

function shiftDate(start: string, offset: number) {
  const result = new Date(start + "T00:00:00Z");
  result.setUTCDate(result.getUTCDate() + offset);
  return result.toISOString().slice(0, 10);
}

function localToday() {
  const date = new Date();
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map(value => String(value).padStart(2, "0")).join("-");
}

function DipIfrWeeklyPlan({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const [plan, setPlan] = useState<WeeklyPlan>(fallbackPlan);
  const [mode, setMode] = useState<StorageStatus>("loading");
  const [calendarToday, setCalendarToday] = useState("");
  useEffect(() => {
    setCalendarToday(localToday());
    try {
      const saved = readWeekly();
      if (saved !== null) {
        setPlan(saved);
        setMode("available");
        return;
      }
    } catch {
      // Unavailable or malformed storage must not prevent in-session usage.
    }
    setMode("temporary");
  }, []);

  function change(recipe: (current: WeeklyPlan) => WeeklyPlan) {
    if (mode === "available") {
      try {
        const saved = readWeekly();
        if (saved !== null) {
          const next = recipe(saved);
          window.localStorage.setItem(weeklyKey, JSON.stringify(next));
          setPlan(next);
          return;
        }
      } catch {
        // Do not overwrite unreadable storage; maintain the current session.
      }
      setMode("temporary");
    }
    setPlan(current => recipe(current));
  }

  const week = plan.weeks[plan.start] ?? [];
  const count = week.filter(Boolean).length;
  const due = plan.start ? actions.filter((action, index) => !week[index] && shiftDate(plan.start, action.offset) <= calendarToday).length : 0;
  const calendar = new Intl.DateTimeFormat(ar ? "ar-SA-u-ca-gregory" : "en-GB", { dateStyle: "medium", timeZone: "UTC" });
  const numbers = new Intl.NumberFormat(ar ? "ar-SA" : "en-GB");

  return (
    <div id="dipifr-weekly-plan" className="mt-6 min-w-0 border-t border-[#A88765]/40 pt-5">
      <h3 className="text-xl font-bold">{ar ? "خطة مذاكرة أسبوعية" : "Weekly study plan"}</h3>
      <p className="mt-2">{ar ? "اختر بداية أسبوعك أنت. هذه المواعيد للمذاكرة فقط ولا تفترض موعد الامتحان." : "Choose your own study week start. These are study dates only; no exam date is assumed."}</p>
      <label htmlFor="dipifr-week-start" className="mt-3 block font-semibold">{ar ? "بداية الأسبوع الدراسي" : "Study week start"}</label>
      <input type="date" id="dipifr-week-start" min="2000-01-01" max="2099-12-25"
        disabled={mode === "loading"} value={plan.start}
        onChange={event => {
          const start = event.currentTarget.value;
          if (start === "" || (isDate(start) && start >= "2000-01-01" && start <= "2099-12-25")) change(current => ({ ...current, start }));
        }}
        className="mt-2 min-h-11 max-w-full rounded-md border border-[#7c6045] bg-white px-2" />
      <p role="status" data-weekly-storage={mode} className="mt-2 text-sm">
        {mode === "temporary" ? (ar ? "الخطة الأسبوعية مؤقتة في هذه الصفحة فقط." : "This weekly plan is temporary on this page only.")
          : (ar ? "تُحفظ الخطة في هذا المتصفح فقط." : "The plan is saved in this browser only.")}
      </p>
      {plan.start && (
        <>
          <p className="mt-2 font-semibold" data-weekly-completed={count} data-weekly-due={due}>
            {ar ? "المنجَز " : "Completed "}<bdi>{numbers.format(count)}/{numbers.format(actions.length)}</bdi>
            {" · "}{ar ? "المستحق غير المنجَز " : "Due and unfinished "}<bdi>{numbers.format(due)}</bdi>
          </p>
          <ol className="mt-3 space-y-2">
            {actions.map((action, index) => {
              const date = shiftDate(plan.start, action.offset);
              const start = plan.start;
              return (
                <li key={action.offset}>
                  <label className="flex min-h-11 items-start gap-3 rounded-xl border border-[#A88765]/40 p-3">
                    <input type="checkbox" className="mt-1 size-4 shrink-0" checked={week[index] === true}
                      onChange={event => {
                        const checked = event.currentTarget.checked;
                        change(current => ({
                          ...current,
                          weeks: {
                            ...current.weeks,
                            [start]: actions.map((_, i) => i === index ? checked : current.weeks[start]?.[i] === true),
                          },
                        }));
                      }} />
                    <span className="min-w-0">{action[lang]} <time dateTime={date} className="block text-sm">{calendar.format(new Date(date + "T00:00:00Z"))}</time></span>
                  </label>
                </li>
              );
            })}
          </ol>
        </>
      )}
    </div>
  );
}
