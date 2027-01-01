import { useEffect, useState } from "react";
import { CMA_STUDY_ACTIVITY_EVENT } from "@/lib/cma-central-progress.shared";
import { CmaStudyTimer } from "@/components/library/CmaStudyTimer";
import { CMA_DOMAINS, type CmaDomain, type CmaPart } from "@/data/cma-topics";
import { createWeeklyStudyPlan, localStudyWeek, readWeeklyStudyPlan, DAILY_STUDY_MINUTES, type DailyStudyTask, type WeeklyStudyDay, type StudyPriority } from "@/lib/cma-study-priority.shared";

const labels: Record<StudyPriority, { ar: string; en: string }> = {
  "no-bank": { ar: "راجع الشرح", en: "Study the guide" },
  "collect-evidence": { ar: "حل أسئلة إضافية", en: "Answer more questions" },
  "review-mistakes": { ar: "راجع الأخطاء", en: "Review mistakes" },
  "consolidate": { ar: "ثبّت المفاهيم", en: "Consolidate concepts" },
  "review-exam-errors": { ar: "راجع أخطاء الاختبار الشامل وتدرب على المفاهيم", en: "Review comprehensive exam errors and practice concepts" },
    "review-exam-completion": { ar: "تدرّب على إكمال الأسئلة ضمن الوقت", en: "Practice completing questions within the time limit" },
    "collect-exam-evidence": { ar: "أكمل عينة تدريبية أكبر قبل تقييم الاستيعاب", en: "Complete a larger sample before assessing understanding" },
    "practice-case-tasks": { ar: "راجع الحالات التطبيقية وتدرّب على المهام", en: "Review and practice case tasks" },
    "maintain": { ar: "مراجعة دورية", en: "Periodic review" },
};

export function CmaWeeklyStudyPlan({ lang, part, tasks, dailyMinutes, onSelectDomain }: {
  lang: "ar" | "en"; part: CmaPart; tasks: readonly DailyStudyTask[]; dailyMinutes: number; onSelectDomain: (domain: CmaDomain) => void;
}) {
  const ar = lang === "ar";
  const [dates, setDates] = useState<string[]>([]);
  const [budgets, setBudgets] = useState<number[]>([]);
  const [plan, setPlan] = useState<WeeklyStudyDay[] | null>(null);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [ready, setReady] = useState(false);
  const key = "cma-weekly-plan-v1:" + part + ":" + dates[0];
  useEffect(() => {
    const refresh = () => {
      const next = localStudyWeek(new Date());
      setDates(previous => previous[0] === next[0] ? previous : next);
    };
    refresh();
    const timer = window.setInterval(refresh, 60000);
    window.addEventListener("focus", refresh);
    return () => { window.clearInterval(timer); window.removeEventListener("focus", refresh); };
  }, []);
  useEffect(() => {
    if (!dates.length) return;
    try {
      const saved = readWeeklyStudyPlan(window.localStorage.getItem(key), dates, CMA_DOMAINS.filter(domain => domain.part === part).map(domain => domain.id));
      setPlan(saved);
      setBudgets(saved ? saved.map(day => day.tasks.reduce((sum, task) => sum + task.minutes, 0)) : Array(7).fill(dailyMinutes));
      setStorageAvailable(true);
    } catch {
      setPlan(null);
      setBudgets(Array(7).fill(dailyMinutes));
      setStorageAvailable(false);
    }
    setReady(true);
  }, [key, dates, part]); // A changed daily suggestion does not overwrite the saved weekly budget.
  const save = (next: WeeklyStudyDay[]) => {
    setPlan(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next)); window.dispatchEvent(new Event(CMA_STUDY_ACTIVITY_EVENT));
      setStorageAvailable(true);
    } catch { setStorageAvailable(false); }
  };
  const total = plan?.reduce((sum, day) => sum + day.tasks.reduce((subtotal, task) => subtotal + task.minutes, 0), 0) ?? 0;
  const done = plan?.reduce((sum, day) => sum + day.tasks.filter(task => task.done).reduce((subtotal, task) => subtotal + task.minutes, 0), 0) ?? 0;
  const dateLabel = (date: string) => new Date(date + "T12:00:00").toLocaleDateString(ar ? "ar-SA" : "en-US", { weekday: "long", month: "short", day: "numeric", calendar: "gregory" });
  const control = "min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-xs font-bold text-[#604831]";
  return <details data-cma-weekly-plan className="mt-4 rounded-xl border border-[#A88765]/25 bg-[#F5F1EB] p-3">
    <summary className="cursor-pointer text-sm font-bold">{ar ? "جدول المذاكرة الأسبوعي" : "Weekly study plan"}</summary>
    <p className="mt-2 text-xs leading-6">{ar ? "الأسبوع من الأحد إلى السبت حسب تاريخ جهازك. حدّد وقت كل يوم أو يوم راحة، ثم احفظ الخطة. الإنجاز تسجيل يدوي للمهام، وليس قياسًا تلقائيًا لمدة المذاكرة." : "Sunday–Saturday in your device's local calendar. Choose daily time or a rest day, then save the plan. Completion is self-reported, not measured study time."}</p>
    {!ready ? <p className="mt-2 text-sm">{ar ? "جارٍ قراءة الجدول…" : "Loading schedule…"}</p> : <>
      {!storageAvailable && <p role="status" className="mt-2 text-xs">{ar ? "تعذر الحفظ المحلي." : "Local saving is unavailable."}</p>}
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {dates.map((date, index) => <label key={date} className="min-w-0 text-xs">{dateLabel(date)}
          <select value={budgets[index] ?? dailyMinutes} data-weekly-budget={index} onChange={event => setBudgets(values => values.map((value, i) => i === index ? Number(event.target.value) : value))} className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2">
            <option value={0}>{ar ? "راحة" : "Rest"}</option>
            {DAILY_STUDY_MINUTES.map(minutes => <option key={minutes} value={minutes}>{minutes} {ar ? "دقيقة" : "min"}</option>)}
          </select>
        </label>)}
      </div>
      <button type="button" className={control + " mt-3"} onClick={() => {
        if (plan && done > 0 && !window.confirm(ar ? "إعادة إنشاء الجدول ستعيد تسجيل الإنجاز لهذا الأسبوع. هل تريد المتابعة؟" : "Regenerating resets completion for this week. Continue?")) return;
        save(createWeeklyStudyPlan(tasks, dates, budgets));
      }}>{plan ? (ar ? "إعادة إنشاء الجدول" : "Regenerate week") : (ar ? "حفظ جدول الأسبوع" : "Save weekly plan")}</button>
      {plan && <div className="mt-3">
        <p data-weekly-total={total} data-weekly-completed={done} className="text-sm font-bold" aria-live="polite">{ar ? "الوقت المخطط للمهام المكتملة" : "Planned time of completed tasks"}: {done}/{total} {ar ? "دقيقة" : "min"}</p>
        {total > 0 && <progress value={done} max={total} aria-label={ar ? "نسبة إنجاز الجدول" : "Weekly plan completion"} className="mt-2 h-2 w-full accent-[#76543F]" />}
        <div className="mt-3 space-y-2">{plan.map((day, dayIndex) => <article key={day.date} data-weekly-day={day.date} className="rounded-lg bg-white p-3">
          <h6 className="text-sm font-bold">{dateLabel(day.date)}</h6>
          {day.tasks.length === 0 ? <p className="mt-1 text-xs">{ar ? "راحة" : "Rest day"}</p> : day.tasks.map((task, taskIndex) => <div key={task.id} className="mt-2 border-t border-[#A88765]/20 pt-2">
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" data-weekly-task={task.id} checked={task.done} onChange={event => save(plan.map((row, i) => i !== dayIndex ? row : { ...row, tasks: row.tasks.map((entry, j) => j === taskIndex ? { ...entry, done: event.target.checked } : entry) }))} className="mt-1 size-4 shrink-0 accent-[#76543F]" />
              <span>{CMA_DOMAINS.find(domain => domain.id === task.id)?.[lang]} · {task.minutes} {ar ? "دقيقة" : "min"}<span className="block text-xs">{labels[task.action][lang]}</span></span>
            </label>
            <button type="button" className={control + " mt-2"} onClick={() => onSelectDomain(task.id as CmaDomain)}>{ar ? "افتح الدليل" : "Open guide"}</button>
          </div>)}
        </article>)}</div>
      </div>}
    </>}
    <CmaStudyTimer lang={lang} part={part} plannedMinutes={plan ? total : null} />
  </details>;
}
