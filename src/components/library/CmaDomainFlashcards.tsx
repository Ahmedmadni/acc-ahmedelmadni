import { useEffect, useState } from "react";
import { CMA_DOMAIN_FLASHCARDS } from "@/data/cma-domain-flashcards";
import type { CmaDomain } from "@/data/cma-topics";
import { CmaFormulaText } from "@/components/library/CmaFormulaText";

export function CmaDomainFlashcards({ domain, lang }: { domain: CmaDomain; lang: "ar" | "en" }) {
  const cards = CMA_DOMAIN_FLASHCARDS[domain];
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState<{ reviewed: string[]; difficult: string[] }>({ reviewed: [], difficult: [] });
  const [ready, setReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const { reviewed, difficult } = progress;
  const storageKey = "cma-flashcards-v1:" + domain;
  useEffect(() => {
    const valid = new Set(CMA_DOMAIN_FLASHCARDS[domain].map(item => item.id));
    const clean = (value: unknown): string[] => Array.isArray(value)
      ? [...new Set(value.filter((id): id is string => typeof id === "string" && valid.has(id)))]
      : [];
    try {
      const raw = window.localStorage.getItem(storageKey);
      const saved = raw ? JSON.parse(raw) : null;
      setProgress({ reviewed: clean(saved?.reviewed), difficult: clean(saved?.difficult) });
      setStorageAvailable(true);
    } catch {
      setProgress({ reviewed: [], difficult: [] });
      setStorageAvailable(false);
    }
    setReady(true);
  }, [domain, storageKey]);
  const saveProgress = (next: typeof progress) => {
    setProgress(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  };
  const card = cards[index];
  const ar = lang === "ar";
  const move = (next: number) => {
    setIndex(next);
    setRevealed(false);
  };
  const reset = () => {
    move(0);
    saveProgress({ reviewed: [], difficult: [] });
  };
  const control = "min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold text-[#604831] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A88765]";
  return (
    <section data-cma-flashcards aria-label={ar ? "بطاقات حفظ القوانين والقواعد" : "Formula and rule flashcards"} className="mt-4 min-w-0 rounded-xl border border-[#A88765]/25 p-3 sm:p-4" dir={ar ? "rtl" : "ltr"}>
      <h5 className="text-sm font-bold text-[#40382F]">{ar ? "بطاقات حفظ القوانين والقواعد" : "Formula and rule flashcards"}</h5>
      <p className="mt-2 text-xs leading-6 text-[#76543F]">
        {ar ? "حاول استرجاع الإجابة أولًا. علّم البطاقة بعد مراجعتها؛ يُحفظ التقدم على هذا المتصفح." : "Recall the answer first. Mark cards after reviewing them; Progress is saved on this browser."}
      </p>
      {!storageAvailable && <p className="mt-2 text-xs text-[#76543F]" role="status">{ar ? "تعذر حفظ التقدم محليًا؛ يمكنك المتابعة خلال الجلسة." : "Local saving is unavailable; you can still review in this session."}</p>}
      <p className="mt-2 text-xs font-semibold text-[#604831]" aria-live="polite">
        {ar ? "البطاقة" : "Card"} {index + 1} / {cards.length} · {ar ? "تمت المراجعة" : "Reviewed"} {reviewed.length} / {cards.length}
      </p>
      <div className="mt-3 rounded-lg bg-[#F5F1EB] p-3 sm:p-4">
        <p data-flashcard-front className="text-sm font-bold leading-7 text-[#40382F]"><CmaFormulaText text={card.front[lang]} /></p>
        {revealed && <p data-flashcard-back className="mt-3 border-t border-[#A88765]/25 pt-3 text-sm leading-7 text-[#554C44]"><CmaFormulaText text={card.back[lang]} /></p>}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={control} aria-expanded={revealed} onClick={() => setRevealed(v => !v)}>
          {revealed ? (ar ? "إخفاء الإجابة" : "Hide answer") : (ar ? "إظهار الإجابة" : "Show answer")}
        </button>
        <button type="button" className={control} disabled={!ready || !revealed || reviewed.includes(card.id)} onClick={() => saveProgress({ ...progress, reviewed: [...reviewed, card.id] })}>
          {reviewed.includes(card.id) ? (ar ? "تمت مراجعتها" : "Reviewed") : (ar ? "تمت المراجعة" : "Mark reviewed")}
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" className={control} disabled={!ready} aria-pressed={difficult.includes(card.id)} onClick={() => saveProgress({ ...progress, difficult: difficult.includes(card.id) ? difficult.filter(id => id !== card.id) : [...difficult, card.id] })}>
          {ar ? "تحتاج مراجعة" : "Needs practice"}
        </button>
        <button type="button" className={control} disabled={difficult.length === 0} onClick={() => {
          const next = cards.findIndex((item, i) => i > index && difficult.includes(item.id));
          move(next >= 0 ? next : cards.findIndex(item => difficult.includes(item.id)));
        }}>{ar ? "راجع بطاقة صعبة" : "Review difficult card"}</button>
        <span className="text-xs font-semibold text-[#604831]" aria-live="polite">{ar ? "بطاقات صعبة" : "Difficult cards"}: {difficult.length}</span>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className={control} disabled={index === 0} onClick={() => move(index - 1)}>{ar ? "السابق" : "Previous"}</button>
        <button type="button" className={control} disabled={index === cards.length - 1} onClick={() => move(index + 1)}>{ar ? "التالي" : "Next"}</button>
        <button type="button" className={control} disabled={!ready} onClick={reset}>{ar ? "إعادة المراجعة" : "Restart review"}</button>
      </div>
    </section>
  );
}
