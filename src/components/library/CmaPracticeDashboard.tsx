import { useMemo } from "react";
import { CMA_DOMAINS, CMA_TOPICS } from "@/data/cma-topics";
import { CMA_LOCAL_QUESTIONS } from "@/data/cma-question-bank";
import { summarizePracticeProgress, type PracticeProgress } from "@/lib/cma-practice-progress.shared";

const domainByTopic = new Map(CMA_TOPICS.map(topic => [topic.id, topic.domain]));
const questionsByDomain = CMA_DOMAINS.map(domain => ({
  domain,
  questions: CMA_LOCAL_QUESTIONS.filter(question => domainByTopic.get(question.topicId) === domain.id),
}));

export function CmaPracticeDashboard({ lang, progress, ready, storageAvailable }: { lang: "ar" | "en"; progress: PracticeProgress; ready: boolean; storageAvailable: boolean }) {
  const ar = lang === "ar";
  const rows = useMemo(() => questionsByDomain.map(({ domain, questions }) => ({ domain, ...summarizePracticeProgress(questions, progress) })), [progress]);
  const totals = useMemo(() => summarizePracticeProgress(CMA_LOCAL_QUESTIONS, progress), [progress]);
  const pct = (correct: number, answered: number) => answered ? Math.round(100 * correct / answered) + "%" : "—";
  return (
    <details data-cma-practice-dashboard className="mt-7 rounded-3xl border border-[#A88765]/30 bg-[#F5F1EB] p-5 text-[#40382F] sm:p-6" dir={ar ? "rtl" : "ltr"}>
      <summary className="cursor-pointer font-bold text-[#76543F]">{ar ? "أداء أسئلة تدريب الموضوعات" : "Topic practice performance"}</summary>
      <p className="mt-2 text-sm leading-7">{ar ? "يشمل الأسئلة القابلة للتقييم في أدلة الموضوعات فقط. دقة المحاولة الأولى تختلف عن آخر إجابة؛ ولا تمثل درجة اختبار CMA الرسمية." : "Includes only scored questions in topic guides. First-attempt accuracy differs from latest-answer accuracy; neither represents an official CMA exam score."}</p>
      {!ready ? <p className="mt-3 text-sm">{ar ? "جارٍ قراءة التقدم المحلي…" : "Loading local progress…"}</p> : <>
        {!storageAvailable && <p role="status" className="mt-3 text-sm text-[#76543F]">{ar ? "التخزين المحلي غير متاح؛ قد يقتصر التقدم على الجلسة الحالية." : "Local storage is unavailable; progress may be limited to this session."}</p>}
        <dl data-practice-totals data-answered={totals.answered} data-first-correct={totals.firstCorrect} data-latest-correct={totals.latestCorrect} data-attempts={totals.attempts} className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {([
            [ar ? "أسئلة محلولة" : "Questions answered", totals.answered + " / " + totals.eligible],
            [ar ? "دقة أول محاولة" : "First-attempt accuracy", pct(totals.firstCorrect, totals.answered)],
            [ar ? "دقة آخر إجابة" : "Latest-answer accuracy", pct(totals.latestCorrect, totals.answered)],
            [ar ? "تحتاج مراجعة" : "Need review", totals.needsReview],
          ] as const).map(([label, value]) => <div key={label} className="min-w-0 rounded-xl bg-white/80 p-3"><dt className="text-xs">{label}</dt><dd className="mt-1 text-lg font-bold" dir="ltr">{value}</dd></div>)}
        </dl>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {rows.map(row => <article key={row.domain.id} className="min-w-0 rounded-xl border border-[#A88765]/20 bg-white/70 p-3">
            <p className="text-xs font-bold text-[#76543F]" dir="ltr">{row.domain.part === "part-1" ? "Part 1" : "Part 2"} · {row.domain.code}</p>
            <h4 className="mt-1 text-sm font-bold leading-6">{row.domain[lang]}</h4>
            <p className="mt-2 text-xs leading-6">{ar ? "أسئلة محلولة" : "Answered"}: {row.answered}/{row.eligible} · {ar ? "أول محاولة" : "First"}: {pct(row.firstCorrect, row.answered)} · {ar ? "آخر إجابة" : "Latest"}: {pct(row.latestCorrect, row.answered)} · {ar ? "تحتاج مراجعة" : "Need review"}: {row.needsReview}</p>
          </article>)}
        </div>
      </>}
    </details>
  );
}
