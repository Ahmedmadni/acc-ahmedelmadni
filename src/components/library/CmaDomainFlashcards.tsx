import { useEffect, useState } from "react";
import { CMA_DOMAIN_FLASHCARDS } from "@/data/cma-domain-flashcards";
import type { CmaDomain } from "@/data/cma-topics";
import { CmaFormulaText } from "@/components/library/CmaFormulaText";

export function CmaDomainFlashcards({ domain, lang }: { domain: CmaDomain; lang: "ar" | "en" }) {
  const cards = CMA_DOMAIN_FLASHCARDS[domain];
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState<{ reviewed: string[]; difficult: string[]; due: Record<string, number> }>({ reviewed: [], difficult: [], due: {} });
  const [ready, setReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const { reviewed, difficult, due } = progress;
  const [now, setNow] = useState(0);
  const storageKey = "cma-flashcards-v1:" + domain;
  useEffect(() => {
    const valid = new Set(CMA_DOMAIN_FLASHCARDS[domain].map(item => item.id));
    const clean = (value: unknown): string[] => Array.isArray(value)
      ? [...new Set(value.filter((id): id is string => typeof id === "string" && valid.has(id)))]
      : [];
    try {
      const raw = window.localStorage.getItem(storageKey);
      const saved = raw ? JSON.parse(raw) : null;
      const due: Record<string, number> = {};
      for (const id of valid) {
        const date = saved?.due?.[id];
        if (typeof date === "number" && Number.isFinite(date) && date > 0 && date <= 8.64e15) due[id] = date;
      }
      setProgress({ reviewed: clean(saved?.reviewed), difficult: clean(saved?.difficult), due });
      setStorageAvailable(true);
    } catch {
      setProgress({ reviewed: [], difficult: [], due: {} });
      setStorageAvailable(false);
    }
    setNow(Date.now());
    setReady(true);
  }, [domain, storageKey]);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60000);
    return () => window.clearInterval(timer);
  }, []);
  const saveProgress = (next: typeof progress) => {
    setProgress(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      window.dispatchEvent(new Event("cma-flashcard-progress-changed"));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  };
  const card = cards[index];
  const ar = lang === "ar";
  const dueCards = cards.filter(item => !due[item.id] || due[item.id] <= now);
  const rate = (days: 1 | 3 | 7) => {
    const time = Date.now();
    setNow(time);
    saveProgress({
      reviewed: [...new Set([...reviewed, card.id])],
      difficult: days === 1 ? [...new Set([...difficult, card.id])] : difficult.filter(id => id !== card.id),
      due: { ...due, [card.id]: time + days * 86400000 },
    });
    setRevealed(false);
  };
  const move = (next: number) => {
    setIndex(next);
    setRevealed(false);
  };
  const reset = () => {
    move(0);
    saveProgress({ reviewed: [], difficult: [], due: {} });
  };
  const control = "min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold text-[#604831] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A88765]";
  return (
    <section data-cma-flashcards data-domain={domain} aria-label={ar ? "بطاقات حفظ القوانين والقواعد" : "Formula and rule flashcards"} className="mt-4 min-w-0 rounded-xl border border-[#A88765]/25 p-3 sm:p-4" dir={ar ? "rtl" : "ltr"}>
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
      <div className="mt-4 rounded-lg border border-[#A88765]/25 p-3">
        <h6 className="text-sm font-bold text-[#40382F]">{ar ? "المراجعة المتباعدة" : "Spaced review"}</h6>
        <p className="mt-1 text-xs leading-6 text-[#76543F]">{ar ? "بعد كشف الإجابة، قيّم تذكرك لتحديد موعد المراجعة التالية." : "After revealing the answer, rate your recall to schedule the next review."}</p>
        <p className="mt-2 text-xs font-semibold text-[#604831]" aria-live="polite">{ar ? "مستحقة للمراجعة" : "Due for review"}: {dueCards.length}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={control} disabled={!ready || !revealed} onClick={() => rate(1)}>{ar ? "صعبة · يوم" : "Hard · 1 day"}</button>
          <button type="button" className={control} disabled={!ready || !revealed} onClick={() => rate(3)}>{ar ? "متوسطة · 3 أيام" : "Good · 3 days"}</button>
          <button type="button" className={control} disabled={!ready || !revealed} onClick={() => rate(7)}>{ar ? "سهلة · 7 أيام" : "Easy · 7 days"}</button>
          <button type="button" className={control} disabled={!ready || dueCards.length === 0} onClick={() => {
            const next = cards.findIndex((item, i) => i > index && dueCards.some(d => d.id === item.id));
            move(next >= 0 ? next : cards.findIndex(item => dueCards.some(d => d.id === item.id)));
          }}>{ar ? "راجع المستحقة" : "Review due card"}</button>
        </div>
        {ready && due[card.id] > now && <p className="mt-2 text-xs leading-6 text-[#76543F]">{ar ? "الموعد التالي: " : "Next review: "}{new Date(due[card.id]).toLocaleString(ar ? "ar-SA" : "en-US")}</p>}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className={control} disabled={index === 0} onClick={() => move(index - 1)}>{ar ? "السابق" : "Previous"}</button>
        <button type="button" className={control} disabled={index === cards.length - 1} onClick={() => move(index + 1)}>{ar ? "التالي" : "Next"}</button>
        <button type="button" className={control} disabled={!ready} onClick={reset}>{ar ? "إعادة المراجعة" : "Restart review"}</button>
      </div>
    </section>
  );
}
