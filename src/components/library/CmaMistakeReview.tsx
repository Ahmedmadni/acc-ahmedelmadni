import { useMemo, useState } from "react";
import { CMA_DOMAINS, CMA_TOPICS, type CmaDomain } from "@/data/cma-topics";
import { CMA_LOCAL_QUESTIONS, type CmaLocalQuestion } from "@/data/cma-question-bank";
import { CmaPersonalizedQuiz } from "@/components/library/CmaPersonalizedQuiz";
import { listPracticeMistakes, type PracticeProgress } from "@/lib/cma-practice-progress.shared";

const topics = new Map(CMA_TOPICS.map(topic => [topic.id, topic]));
const PAGE_SIZE = 12;

export function CmaMistakeReview({ lang, progress, ready, onReview, onAnswer }: { lang: "ar" | "en"; progress: PracticeProgress; ready: boolean; onReview: (question: CmaLocalQuestion) => void; onAnswer: (question: CmaLocalQuestion, choice: number) => void }) {
  const ar = lang === "ar";
  const [domain, setDomain] = useState<CmaDomain | "all">("all");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const mistakes = useMemo(() => listPracticeMistakes(CMA_LOCAL_QUESTIONS, progress).filter(question => topics.has(question.topicId)), [progress]);
  const filtered = useMemo(() => mistakes.filter(question => domain === "all" || topics.get(question.topicId)?.domain === domain), [mistakes, domain]);
  return (
    <details data-cma-mistake-review className="mt-7 rounded-3xl border border-[#A88765]/30 bg-[#F5F1EB] p-5 text-[#40382F] sm:p-6" dir={ar ? "rtl" : "ltr"}>
      <summary className="cursor-pointer font-bold text-[#76543F]">{ar ? "مراجعة الإجابات الخاطئة" : "Review incorrect answers"}</summary>
      <p className="mt-2 text-sm leading-7">{ar ? "الأسئلة التي كانت آخر إجابة عنها خاطئة، مرتبة حسب عدد المحاولات. تختفي بعد إجابة صحيحة، دون تغيير دقة المحاولة الأولى. لا تُدرج الأسئلة المعلقة للمراجعة." : "Questions with an incorrect latest answer, ordered by attempt count. A correct retry removes a question without changing first-attempt accuracy. Provisional questions are excluded."}</p>
      {!ready ? <p className="mt-3 text-sm">{ar ? "جارٍ قراءة التقدم المحلي…" : "Loading local progress…"}</p> : <>
        <p data-mistake-count={mistakes.length} className="mt-3 text-sm font-bold" aria-live="polite">{ar ? "أسئلة تحتاج مراجعة" : "Questions needing review"}: {mistakes.length}</p>
        <label className="mt-3 block text-sm font-bold">
          {ar ? "تصفية حسب المجال" : "Filter by domain"}
          <select className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2 text-sm" value={domain} onChange={event => { setDomain(event.target.value as CmaDomain | "all"); setLimit(PAGE_SIZE); }}>
            <option value="all">{ar ? "كل المجالات" : "All domains"}</option>
            {CMA_DOMAINS.map(item => <option key={item.id} value={item.id}>{item.part === "part-1" ? "1" : "2"} · {item[lang]}</option>)}
          </select>
        </label>
        <CmaPersonalizedQuiz lang={lang} mistakes={filtered} onAnswer={onAnswer} />
        {filtered.length === 0 ? <p className="mt-4 text-sm leading-7">{ar ? "لا توجد إجابات خاطئة مسجلة في المجال المحدد." : "No recorded incorrect answers in the selected domain."}</p> :
          <div className="mt-4 space-y-3">
            {filtered.slice(0, limit).map(question => {
              const topic = topics.get(question.topicId)!;
              const sourceEnglish = ar && question.sourceLanguage === "en";
              return <article key={question.id} data-mistake-id={question.id} className="min-w-0 rounded-xl border border-[#A88765]/25 bg-white p-3 sm:p-4">
                <p className="text-xs font-bold text-[#76543F]">{topic[ar ? "titleAr" : "titleEn"]} · {ar ? "المحاولات" : "Attempts"}: {progress[question.id].attempts}</p>
                <p className="mt-2 break-words text-sm leading-7" dir={sourceEnglish || !ar ? "ltr" : "rtl"}>{question.question[sourceEnglish ? "en" : lang]}</p>
                <button type="button" className="mt-3 min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold text-[#604831] focus-visible:outline-2 focus-visible:outline-[#A88765]" onClick={() => onReview(question)}>{ar ? "أعد حل السؤال" : "Retry question"}</button>
              </article>;
            })}
            {filtered.length > limit && <button type="button" className="min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold" onClick={() => setLimit(value => value + PAGE_SIZE)}>{ar ? "عرض المزيد" : "Show more"} ({filtered.length - limit})</button>}
          </div>}
      </>}
    </details>
  );
}
