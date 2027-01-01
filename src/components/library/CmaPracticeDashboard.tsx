import { useMemo, useState } from "react";
import { CMA_DOMAINS, CMA_TOPICS, type CmaDomain, type CmaPart } from "@/data/cma-topics";
import { CMA_LOCAL_QUESTIONS } from "@/data/cma-question-bank";
import { indexCmaQuestionsByDomain } from "@/lib/cma-topic-index.shared";
import { summarizePracticeProgress, type PracticeProgress } from "@/lib/cma-practice-progress.shared";
import { CmaWeeklyStudyPlan } from "@/components/library/CmaWeeklyStudyPlan";

import { CMA_PRACTICE_CASES } from "@/data/cma-interactive-cases";
import { fullReviewPriorities, type FullExamHistory } from "@/lib/cma-full-exam.shared";
import { createExamReviewTasks, studyRecommendation, createDailyStudyPlan, DAILY_STUDY_MINUTES, type StudyPriority } from "@/lib/cma-study-priority.shared";

const domainByTopic = new Map(CMA_TOPICS.map(topic => [topic.id, topic.domain]));
const bankByDomain=indexCmaQuestionsByDomain(CMA_LOCAL_QUESTIONS,domainByTopic);
const questionsByDomain=CMA_DOMAINS.map(domain=>({domain,questions:bankByDomain.get(domain.id)??[]}));

export function CmaPracticeDashboard({ lang, progress, ready, storageAvailable, onSelectDomain, fullHistory, part, setPart }: { lang: "ar" | "en"; progress: PracticeProgress; ready: boolean; storageAvailable: boolean; onSelectDomain: (domain: CmaDomain) => void; fullHistory: readonly FullExamHistory[]; part:CmaPart; setPart:(part:CmaPart)=>void }) {
  const ar = lang === "ar";
  const rows = useMemo(() => questionsByDomain.map(({ domain, questions }) => ({ domain, ...summarizePracticeProgress(questions, progress) })), [progress]);
  const totals = useMemo(() => summarizePracticeProgress(CMA_LOCAL_QUESTIONS, progress), [progress]);
  const recommendations = useMemo(() => rows.filter(row => row.domain.part === part).map(row => ({ ...row, recommendation: studyRecommendation(row.domain.weight, row) })).sort((a, b) => b.recommendation.priority - a.recommendation.priority || b.domain.weight - a.domain.weight), [rows, part]);
  const [dailyMinutes, setDailyMinutes] = useState(60);
  const [planSource,setPlanSource]=useState<"auto"|"topics"|"exam">("auto");
  const examEvidence=useMemo(()=>fullReviewPriorities(fullHistory,CMA_DOMAINS,CMA_PRACTICE_CASES,part),[fullHistory,part]);
  const examTasks=useMemo(()=>createExamReviewTasks(examEvidence.rows,examEvidence.attempts),[examEvidence]);
  const useExam=examTasks.length>0&&planSource!=="topics";
  const planTasks=useMemo(()=>useExam?examTasks:recommendations.map(row=>({
    id:row.domain.id,weight:row.domain.weight,priority:row.recommendation.priority,action:row.recommendation.action,
  })),[useExam,examTasks,recommendations]);
  const dailyPlan=useMemo(()=>createDailyStudyPlan(planTasks,dailyMinutes),[planTasks,dailyMinutes]);
  const actionLabels: Record<StudyPriority, { ar: string; en: string }> = {
    "no-bank": { ar: "راجع الشرح؛ لا توجد أسئلة قابلة للتقييم", en: "Study the guide; no scored questions available" },
    "collect-evidence": { ar: "حل أسئلة إضافية لتكوين عينة أولية", en: "Answer more questions to build an initial sample" },
    "review-mistakes": { ar: "راجع الأخطاء الحالية ثم أعد الحل", en: "Review current mistakes and retry" },
    "consolidate": { ar: "ثبّت المفاهيم ووسّع تغطية الأسئلة", en: "Consolidate concepts and expand question coverage" },
    "review-exam-errors": { ar: "راجع أخطاء الاختبار الشامل وتدرب على المفاهيم", en: "Review comprehensive exam errors and practice concepts" },
    "review-exam-completion": { ar: "تدرّب على إكمال الأسئلة ضمن الوقت", en: "Practice completing questions within the time limit" },
    "collect-exam-evidence": { ar: "أكمل عينة تدريبية أكبر قبل تقييم الاستيعاب", en: "Complete a larger sample before assessing understanding" },
    "practice-case-tasks": { ar: "راجع الحالات التطبيقية وتدرّب على المهام", en: "Review and practice case tasks" },
    "maintain": { ar: "حافظ على المراجعة الدورية", en: "Maintain periodic review" },
  };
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
        <section data-cma-study-priority className="mt-5 rounded-xl border border-[#A88765]/25 bg-white/80 p-3 sm:p-4">
          <h4 className="text-sm font-bold">{ar ? "أولويات المذاكرة المقترحة" : "Suggested study priorities"}</h4>
          <p className="mt-2 text-xs leading-6">{ar ? "ترتيب إرشادي داخل كل جزء وفق وزن المجال والأخطاء وتغطية الأسئلة. لا يُعد نقص العينة ضعفًا في الاستيعاب؛ يلزم حل 10 أسئلة مختلفة أو كامل الأسئلة المتاحة إن كانت أقل. لا يمثل الترتيب توقعًا للنجاح." : "Guidance ranks domains within each part using exam weights, mistakes and question coverage. Small samples are not evidence of weakness: answer 10 distinct questions or all available if fewer. This is not a pass prediction."}</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={ar ? "جزء الاختبار" : "Exam part"}>
            {(["part-1", "part-2"] as const).map(value => <button key={value} type="button" aria-pressed={part === value} onClick={() => setPart(value)} className={"min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold " + (part === value ? "bg-[#76543F] text-white" : "bg-white")}>{ar ? "الجزء " : "Part "}{value === "part-1" ? 1 : 2}</button>)}
          </div>
          <div data-study-plan-source={useExam?"exam":"topics"} className="mt-3 rounded-lg border border-[#A88765]/25 p-3">
            <label className="block text-sm font-bold">{ar?"مصدر خطة المذاكرة":"Study plan source"}
              <select value={planSource} onChange={event=>setPlanSource(event.target.value as "auto"|"topics"|"exam")} className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2">
                <option value="auto">{ar?"تلقائي (الاختبارات الشاملة عند توفرها)":"Automatic (comprehensive exams when available)"}</option>
                <option value="topics">{ar?"تدريب الموضوعات":"Topic practice"}</option>
                <option value="exam">{ar?"نتائج الاختبارات الشاملة":"Comprehensive exam results"}</option>
              </select>
            </label>
            <p className="mt-2 text-xs leading-6">{useExam?(ar?"الخطة تستند إلى آخر ثلاث محاولات مكتملة كحد أقصى للجزء المحدد. تُرتب خسائر الاختيار من متعدد أولًا، وتستخدم مهام الحالات عند عدم وجود خسائر في الاختيار من متعدد؛ لا تُدمج الدرجتان.":"Uses up to three recent completed attempts for this part. MCQ losses rank first; case tasks guide the plan when MCQ losses are zero. The two scores are not combined."):(ar?"الخطة تستند إلى تقدم تدريب الموضوعات؛ لا توجد نتيجة شاملة مستخدمة.":"Uses topic practice progress; no comprehensive result is used.")}</p>
            <p className="mt-1 text-xs">{ar?"لا تتغير الخطة الأسبوعية المحفوظة حتى تعيد إنشاءها.":"The saved weekly plan stays unchanged until you regenerate it."}</p>
          </div>
          <section data-cma-daily-plan className="mt-4 rounded-xl border border-[#A88765]/25 bg-[#F5F1EB] p-3">
            <h5 className="text-sm font-bold">{ar ? "خطة مذاكرة اليوم" : "Today's study plan"}</h5>
            <label className="mt-2 block text-sm">{ar ? "الوقت المتاح بالدقائق" : "Available minutes"}
              <select value={dailyMinutes} onChange={event => setDailyMinutes(Number(event.target.value))} className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2">
                {DAILY_STUDY_MINUTES.map(value => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <p className="mt-2 text-xs leading-6">{ar ? "خطة مقترحة للجزء المحدد، تتحدث مع الأداء. حتى ثلاثة مجالات، بحد أدنى 15 دقيقة لكل مجال. لا تشمل الاستراحات." : "A suggested plan for the selected part, updated with practice progress. Up to three domains, at least 15 minutes each. Breaks are not included."}</p>
            <p data-plan-total={dailyPlan.reduce((sum, task) => sum + task.minutes, 0)} className="mt-2 text-sm font-bold">{ar ? "إجمالي وقت المذاكرة" : "Total study time"}: {dailyPlan.reduce((sum, task) => sum + task.minutes, 0)} {ar ? "دقيقة" : "min"}</p>
            <ol className="mt-2 space-y-2">
              {dailyPlan.map(task => {
                const row = recommendations.find(item => item.domain.id === task.id)!;
                return <li key={task.id} data-plan-domain={task.id} data-minutes={task.minutes} className="rounded-lg bg-white p-3">
                  <p className="text-sm font-bold">{row.domain[lang]} · <bdi>{task.minutes}</bdi> {ar ? "دقيقة" : "min"}</p>
                  <p className="mt-1 text-xs leading-6">{actionLabels[task.action][lang]}</p>
                  <button type="button" onClick={() => onSelectDomain(row.domain.id)} className="mt-2 min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-xs font-bold text-[#604831]">{ar ? "ابدأ مذاكرة المجال" : "Study this domain"}</button>
                </li>;
              })}
            </ol>
          </section>
          <CmaWeeklyStudyPlan key={part} lang={lang} part={part} dailyMinutes={dailyMinutes} tasks={planTasks} onSelectDomain={onSelectDomain} />
          <ol className="mt-3 space-y-2">
            {recommendations.map(row => <li key={row.domain.id} data-priority-domain={row.domain.id} data-action={row.recommendation.action} className="rounded-lg border border-[#A88765]/20 p-3">
              <p className="text-sm font-bold">{row.domain[lang]} <bdi>({row.domain.weight}%)</bdi></p>
              <p className="mt-1 text-sm">{actionLabels[row.recommendation.action][lang]}</p>
              <p className="mt-1 text-xs leading-6">{ar ? "أسئلة مختلفة محلولة" : "Distinct answered"}: {row.answered}/{row.eligible} · {ar ? "أخطاء حالية" : "Current mistakes"}: {row.needsReview}</p>
              {row.recommendation.action === "collect-evidence" && <p className="text-xs leading-6">{ar ? "المتبقي للعينة الأولية" : "Remaining for initial sample"}: {row.recommendation.sampleTarget - row.answered}</p>}
              <button type="button" onClick={() => onSelectDomain(row.domain.id)} className="mt-2 min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-xs font-bold text-[#604831]">{ar ? "افتح دليل المجال" : "Open study guide"}</button>
            </li>)}
          </ol>
        </section>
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
