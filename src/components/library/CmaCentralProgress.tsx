import { useEffect, useMemo, useState } from "react";
import { CMA_DOMAINS, CMA_TOPICS, type CmaPart } from "@/data/cma-topics";
import { CMA_LOCAL_QUESTIONS } from "@/data/cma-question-bank";
import { CMA_DOMAIN_FLASHCARDS } from "@/data/cma-domain-flashcards";
import { summarizePracticeProgress, type PracticeProgress } from "@/lib/cma-practice-progress.shared";
import { summarizeFullHistory, type FullExamHistory } from "@/lib/cma-full-exam.shared";
import { localStudyWeek, readWeeklyStudyPlan } from "@/lib/cma-study-priority.shared";
import { readStudyTimer, sumStudyLog, STUDY_TIMER_KEY } from "@/lib/cma-study-timer.shared";
import { CMA_STUDY_ACTIVITY_EVENT, summarizeWeeklyCompletion, summarizeFlashcards } from "@/lib/cma-central-progress.shared";
import { CMA_FLASHCARD_PROGRESS_EVENT } from "@/components/library/CmaReviewDashboard";

const topicDomains=new Map(CMA_TOPICS.map(t=>[t.id,t.domain]));
const allIds=CMA_DOMAINS.map(d=>d.id);
const targets={topics:"[data-cma-practice-dashboard]",exam:"[data-cma-comprehensive]",cards:"[data-cma-review-dashboard]",week:"[data-cma-weekly-plan]"} as const;
const control="mt-3 min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-xs font-bold text-[#604831]";
function goTo(target:keyof typeof targets){
  const element=document.querySelector<HTMLDetailsElement>(targets[target]);
  if(!element)return;
  const group=element.closest<HTMLDetailsElement>("[data-cma-tool-group]");
  if(group)group.open=true;
  if(target==="week"){
    const parent=element.closest<HTMLDetailsElement>("[data-cma-practice-dashboard]");
    if(parent)parent.open=true;
  }
  element.open=true;
  element.querySelector<HTMLElement>(":scope > summary")?.focus({preventScroll:true});
  element.scrollIntoView({block:"start",behavior:"auto"});
}
type LocalSummary={
  part:CmaPart;
  flash: ReturnType<typeof summarizeFlashcards>|null;
  week: ReturnType<typeof summarizeWeeklyCompletion>;
  weekReadable:boolean;
  loggedMs:number|null;
};
export function CmaCentralProgress({lang,progress,practiceReady,practiceStorage,fullHistory,part,setPart}:{lang:"ar"|"en";progress:PracticeProgress;practiceReady:boolean;practiceStorage:boolean;fullHistory:readonly FullExamHistory[];part:CmaPart;setPart:(part:CmaPart)=>void}){
  const ar=lang==="ar";
  const [snapshot,setLocal]=useState<LocalSummary|null>(null);
  const local=snapshot?.part===part?snapshot:null;
  const ids=useMemo(()=>CMA_DOMAINS.filter(d=>d.part===part).map(d=>d.id),[part]);
  const practice=useMemo(()=>summarizePracticeProgress(CMA_LOCAL_QUESTIONS.filter(q=>ids.some(id=>topicDomains.get(q.topicId)===id)),progress),[ids,progress]);
  const history=useMemo(()=>summarizeFullHistory(fullHistory,part),[fullHistory,part]);
  useEffect(()=>{
    const refresh=()=>{
      const now=new Date();
      const dates=localStudyWeek(now);
      let flash:LocalSummary["flash"]=null;
      let week:LocalSummary["week"]=null;
      let weekReadable=true;
      let loggedMs:number|null=null;
      try{
        const summaries=CMA_DOMAINS.filter(d=>d.part===part).map(d=>summarizeFlashcards(window.localStorage.getItem("cma-flashcards-v1:"+d.id),CMA_DOMAIN_FLASHCARDS[d.id].map(c=>c.id),now.getTime()));
        flash=summaries.reduce((sum,row)=>({total:sum.total+row.total,reviewed:sum.reviewed+row.reviewed,difficult:sum.difficult+row.difficult,due:sum.due+row.due}),{total:0,reviewed:0,difficult:0,due:0});
      }catch{/* Do not report unreadable storage as zero progress. */}
      try{
        const raw=window.localStorage.getItem("cma-weekly-plan-v1:"+part+":"+dates[0]);
        const plan=readWeeklyStudyPlan(raw,dates,ids);
        weekReadable=!raw||plan!==null;
        week=summarizeWeeklyCompletion(plan);
      }catch{weekReadable=false;}
      try{loggedMs=sumStudyLog(readStudyTimer(window.localStorage.getItem(STUDY_TIMER_KEY),allIds).log,dates,ids);}catch{/* Unknown, not zero. */}
      setLocal({part,flash,week,weekReadable,loggedMs});
    };
    refresh();
    window.addEventListener(CMA_STUDY_ACTIVITY_EVENT,refresh);
    window.addEventListener(CMA_FLASHCARD_PROGRESS_EVENT,refresh);
    window.addEventListener("storage",refresh);
    window.addEventListener("focus",refresh);
    const interval=window.setInterval(refresh,60000);
    return()=>{window.removeEventListener(CMA_STUDY_ACTIVITY_EVENT,refresh);window.removeEventListener(CMA_FLASHCARD_PROGRESS_EVENT,refresh);window.removeEventListener("storage",refresh);window.removeEventListener("focus",refresh);window.clearInterval(interval);};
  },[part,ids]);
  const pct=(value:number|null)=>value===null?"—":value.toFixed(1)+"%";
  const missing=ar?"غير متاح":"Unavailable";
  const card="min-w-0 rounded-xl border border-[#A88765]/25 bg-white/80 p-4";
  return <section data-cma-central-progress data-part={part} className="mt-7 rounded-3xl border border-[#A88765]/30 bg-[#F5F1EB] p-5 text-[#40382F] sm:p-6" dir={ar?"rtl":"ltr"}>
    <h3 className="font-bold text-[#76543F]">{ar?"لوحة متابعة الدراسة":"Study overview"}</h3>
    <p className="mt-2 text-xs leading-6">{ar?"مؤشرات مستقلة للجزء المحدد؛ لا تُجمع في درجة واحدة. البيانات محفوظة في هذا المتصفح، والإنجاز الأسبوعي تسجيل يدوي.":"Independent metrics for the selected part, not a combined score. Data is browser-local; weekly task completion is self-reported."}</p>
    <div className="mt-3 flex gap-2" role="group" aria-label={ar?"جزء لوحة المتابعة":"Overview part"}>{(["part-1","part-2"] as const).map(p=><button key={p} type="button" aria-pressed={part===p} onClick={()=>setPart(p)} className={"min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold "+(part===p?"bg-[#76543F] text-white":"bg-white")}>{ar?"الجزء ":"Part "}{p==="part-1"?1:2}</button>)}</div>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      <article className={card} data-overview-topics data-answered={practiceReady?practice.answered:undefined}>
        <h4 className="text-sm font-bold">{ar?"تدريب الموضوعات":"Topic practice"}</h4>
        {practiceReady?<><p className="mt-2 text-xl font-bold" dir="ltr">{practice.answered}/{practice.eligible}</p><p className="text-xs">{ar?"أسئلة مختلفة محلولة":"Distinct questions answered"}</p>
        <p className="mt-2 text-xs">{ar?"دقة أول محاولة":"First-attempt accuracy"}: {pct(practice.answered?100*practice.firstCorrect/practice.answered:null)} · {ar?"أخطاء حالية":"Current mistakes"}: {practice.needsReview}</p>
        {!practiceStorage&&<p className="mt-1 text-xs">{ar?"التخزين غير متاح؛ قد تكون البيانات مؤقتة.":"Storage unavailable; data may be session-only."}</p>}</>:<p className="mt-2 text-xs">…</p>}
        <button type="button" className={control} onClick={()=>goTo("topics")}>{ar?"افتح تدريب الموضوعات":"Open topic practice"}</button>
      </article>
      <article className={card} data-overview-exam data-attempts={history.attempts}>
        <h4 className="text-sm font-bold">{ar?"الاختبارات الشاملة":"Comprehensive practice"}</h4>
        <p className="mt-2 text-xl font-bold" dir="ltr">{history.attempts}</p><p className="text-xs">{ar?"محاولات مكتملة في السجل":"Completed attempts in history"}</p>
        <p className="mt-2 text-xs">{ar?"دقة الأسئلة":"MCQ accuracy"}: {pct(history.mcqWeighted)} · {ar?"دقة الحالات":"Case accuracy"}: {pct(history.caseWeighted)}</p>
        <button type="button" className={control} onClick={()=>goTo("exam")}>{ar?"افتح الاختبارات الشاملة":"Open comprehensive practice"}</button>
      </article>
      <article className={card} data-overview-cards data-reviewed={local?.flash?.reviewed}>
        <h4 className="text-sm font-bold">{ar?"بطاقات المراجعة":"Flashcards"}</h4>
        {local?.flash?<><p className="mt-2 text-xl font-bold" dir="ltr">{local.flash.reviewed}/{local.flash.total}</p><p className="text-xs">{ar?"بطاقات تمت مراجعتها":"Reviewed cards"}</p><p className="mt-2 text-xs">{ar?"جديدة أو مستحقة":"New or due"}: {local.flash.due} · {ar?"صعبة":"Difficult"}: {local.flash.difficult}</p></>:<p className="mt-2 text-xs">{local?missing:"…"}</p>}
        <button type="button" className={control} onClick={()=>goTo("cards")}>{ar?"افتح متابعة المراجعة":"Open review progress"}</button>
      </article>
      <article className={card} data-overview-week data-planned={local?.week?.planned} data-completed={local?.week?.completed} data-logged-ms={local?.loggedMs??undefined}>
        <h4 className="text-sm font-bold">{ar?"التزام الأسبوع الحالي":"Current week commitment"}</h4>
        {local?.week?<><p className="mt-2 text-xl font-bold" dir="ltr">{local.week.completed}/{local.week.planned}</p><p className="text-xs">{ar?"دقائق مخططة لمهام مكتملة / إجمالي الدقائق":"Completed-task planned minutes / total planned"}</p><p className="mt-2 text-xs">{ar?"المهام المكتملة":"Completed tasks"}: {local.week.done}/{local.week.tasks} · {pct(local.week.percent)}</p></>:<p className="mt-2 text-xs">{!local?"…":!local.weekReadable?missing:ar?"لا يوجد جدول محفوظ":"No saved schedule"}</p>}
        <p className="mt-2 text-xs">{ar?"الوقت المسجل بالمؤقت (دقيقة)":"Logged timer minutes"}: {local?.loggedMs==null?"—":(local.loggedMs/60000).toFixed(1)}</p>
        <button type="button" className={control} onClick={()=>goTo("week")}>{ar?"افتح جدول المذاكرة":"Open weekly plan"}</button>
      </article>
    </div>
  </section>;
}
