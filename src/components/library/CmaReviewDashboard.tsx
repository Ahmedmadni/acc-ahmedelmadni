import { useEffect, useState } from "react";
import { CMA_DOMAINS, type CmaDomain } from "@/data/cma-topics";
import { CMA_DOMAIN_FLASHCARDS } from "@/data/cma-domain-flashcards";

type Summary = { domain: CmaDomain; total: number; reviewed: number; difficult: number; due: number; scheduled: number };
export const CMA_FLASHCARD_PROGRESS_EVENT = "cma-flashcard-progress-changed";

export function CmaReviewDashboard({ lang, onSelectDomain }: { lang: "ar" | "en"; onSelectDomain: (domain: CmaDomain) => void }) {
  const ar = lang === "ar";
  const [rows, setRows] = useState<Summary[] | null>(null);
  const [storageWarning, setStorageWarning] = useState(false);
  useEffect(() => {
    const refresh = () => {
      let unavailable = false;
      const now = Date.now();
      const next = CMA_DOMAINS.map(({ id: domain }) => {
        const cards = CMA_DOMAIN_FLASHCARDS[domain];
        const ids = new Set(cards.map(card => card.id));
        let reviewed = new Set<string>();
        let difficult = new Set<string>();
        let scheduled = 0;
        try {
          const raw = window.localStorage.getItem("cma-flashcards-v1:" + domain);
          const value = raw ? JSON.parse(raw) : null;
          const clean = (input: unknown) => new Set<string>(Array.isArray(input) ? input.filter((id): id is string => typeof id === "string" && ids.has(id)) : []);
          reviewed = clean(value?.reviewed);
          difficult = clean(value?.difficult);
          for (const id of ids) {
            const due = value?.due?.[id];
            if (typeof due === "number" && Number.isFinite(due) && due > now && due <= 8.64e15) scheduled++;
          }
        } catch { unavailable = true; }
        return { domain, total: cards.length, reviewed: reviewed.size, difficult: difficult.size, due: cards.length - scheduled, scheduled };
      });
      setRows(next);
      setStorageWarning(unavailable);
    };
    refresh();
    window.addEventListener(CMA_FLASHCARD_PROGRESS_EVENT, refresh);
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);
    const timer = window.setInterval(refresh, 60000);
    return () => {
      window.removeEventListener(CMA_FLASHCARD_PROGRESS_EVENT, refresh);
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
      window.clearInterval(timer);
    };
  }, []);
  const total = rows?.reduce((sum, row) => sum + row.total, 0) ?? 0;
  const reviewed = rows?.reduce((sum, row) => sum + row.reviewed, 0) ?? 0;
  const difficult = rows?.reduce((sum, row) => sum + row.difficult, 0) ?? 0;
  const due = rows?.reduce((sum, row) => sum + row.due, 0) ?? 0;
  return (
    <details data-cma-review-dashboard className="mt-7 rounded-3xl border border-[#A88765]/30 bg-[#F5F1EB] p-5 text-[#40382F] sm:p-6" dir={ar ? "rtl" : "ltr"}>
      <summary className="cursor-pointer font-bold text-[#76543F]">{ar ? "متابعة تقدم مراجعة CMA" : "CMA review progress"}</summary>
      <p className="mt-2 text-sm leading-7">{ar ? "تقدم البطاقات المحفوظ على هذا المتصفح؛ المراجعة الذاتية لا تعني إتقان المنهج أو درجة اختبار." : "Flashcard progress stored on this browser. Self-reviewed cards are not a measure of syllabus mastery or an exam score."}</p>
      {!rows ? <p className="mt-3 text-sm">{ar ? "جارٍ قراءة التقدم المحلي…" : "Loading local progress…"}</p> : <>
        {storageWarning && <p role="status" className="mt-3 text-sm font-bold text-[#76543F]">{ar ? "تعذرت قراءة بعض بيانات التقدم المحلية؛ قد تكون الأعداد ناقصة." : "Some local progress could not be read; counts may be incomplete."}</p>}
        <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {([
            [ar ? "إجمالي البطاقات" : "Total cards", total],
            [ar ? "تمت المراجعة" : "Reviewed", reviewed],
            [ar ? "صعبة" : "Difficult", difficult],
            [ar ? "جديدة أو مستحقة" : "New or due", due],
          ] as const).map(([label, count]) => <div key={label} className="rounded-xl bg-white/80 p-3"><dt className="text-xs">{label}</dt><dd className="mt-1 text-xl font-bold" dir="ltr">{count}</dd></div>)}
        </dl>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {rows.map(row => {
            const domain = CMA_DOMAINS.find(item => item.id === row.domain)!;
            const percent = Math.round(row.reviewed / row.total * 100);
            return <article key={row.domain} data-cma-domain-progress={row.domain} data-reviewed={row.reviewed} data-difficult={row.difficult} data-due={row.due} className="min-w-0 rounded-xl border border-[#A88765]/20 bg-white/70 p-3">
              <p className="text-xs font-bold text-[#76543F]" dir="ltr">{domain.part === "part-1" ? "Part 1" : "Part 2"} · {domain.code}</p>
              <h4 className="mt-1 text-sm font-bold leading-6">{domain[lang]}</h4>
              <progress className="mt-2 h-2 w-full accent-[#76543F]" value={row.reviewed} max={row.total} aria-label={ar ? "نسبة البطاقات المراجعة" : "Reviewed card proportion"} />
              <p className="mt-1 text-xs leading-6">{ar ? "تمت المراجعة" : "Reviewed"}: {row.reviewed}/{row.total} ({percent}%) · {ar ? "صعبة" : "Difficult"}: {row.difficult} · {ar ? "جديدة أو مستحقة" : "New or due"}: {row.due}</p>
              <button type="button" onClick={() => onSelectDomain(row.domain)} className="mt-2 min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-xs font-bold text-[#604831] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A88765]">{ar ? "افتح دليل المجال" : "Open domain guide"}</button>
            </article>;
          })}
        </div>
      </>}
    </details>
  );
}
