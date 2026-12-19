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
    </section>
  );
}
