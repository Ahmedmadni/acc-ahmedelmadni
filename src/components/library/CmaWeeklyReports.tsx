import {useEffect,useState,useMemo} from "react";
import {CMA_DOMAINS,type CmaPart} from "@/data/cma-topics";
import type {FullExamHistory} from "@/lib/cma-full-exam.shared";
import {readStudyTimer,STUDY_TIMER_KEY,type StudyLog} from "@/lib/cma-study-timer.shared";
import {CMA_STUDY_ACTIVITY_EVENT} from "@/lib/cma-central-progress.shared";
import {createWeeklyReports,compareWeeklyReports,weeklyTrendPoints,printableWeeklyReport} from "@/lib/cma-weekly-report.shared";

const allIds=CMA_DOMAINS.map(d=>d.id);
const button="min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold";
export function CmaWeeklyReports({lang,fullHistory}:{lang:"ar"|"en";fullHistory:readonly FullExamHistory[]}){
  const ar=lang==="ar";
  const [part,setPart]=useState<CmaPart>("part-1");
  const [version,setVersion]=useState(0);
  const [ready,setReady]=useState(false);
  const [open,setOpen]=useState(false);
  const [printError,setPrintError]=useState(false);
  useEffect(()=>{
    if(!open)return;
    const refresh=()=>setVersion(v=>v+1);
    refresh();
    setReady(true);
    window.addEventListener(CMA_STUDY_ACTIVITY_EVENT,refresh);
    window.addEventListener("storage",refresh);
    window.addEventListener("focus",refresh);
    const timer=window.setInterval(refresh,60000);
    return()=>{window.removeEventListener(CMA_STUDY_ACTIVITY_EVENT,refresh);window.removeEventListener("storage",refresh);window.removeEventListener("focus",refresh);window.clearInterval(timer);};
  },[open]);
  const rows=useMemo(()=>{
    if(!ready||!open)return [];
    let log:StudyLog[]|null=null;
    try{log=readStudyTimer(window.localStorage.getItem(STUDY_TIMER_KEY),allIds).log;}catch{/* unavailable */}
    return createWeeklyReports(new Date(),part,CMA_DOMAINS.filter(d=>d.part===part).map(d=>d.id),key=>window.localStorage.getItem(key),log,fullHistory);
  },[part,fullHistory,ready,version,open]);
  const changes=useMemo(()=>compareWeeklyReports(rows),[rows]);
  const points=useMemo(()=>weeklyTrendPoints(rows),[rows]);
  const charts=[
    {key:"completion" as const,label:ar?"إنجاز الخطة (%)":"Plan completion (%)",max:100},
    {key:"loggedMinutes" as const,label:ar?"الوقت المسجل (دقيقة)":"Logged minutes",max:Math.max(1,...points.map(p=>p.loggedMinutes??0))},
    {key:"mcq" as const,label:ar?"دقة الأسئلة (%)":"MCQ accuracy (%)",max:100},
    {key:"cases" as const,label:ar?"دقة الحالات (%)":"Case accuracy (%)",max:100},
  ];
  const openPrint=()=>{
    setPrintError(false);
    const popup=window.open("","_blank");
    if(!popup){setPrintError(true);return;}
    try{
      popup.opener=null;
      popup.document.open();
      popup.document.write(printableWeeklyReport(rows,part,lang,new Date()));
      popup.document.close();
      popup.document.getElementById("report-print")?.addEventListener("click",()=>popup.print());
    }catch{popup.close();setPrintError(true);}
  };

  const percent=(n:number|null,d:number|null)=>n!==null&&d!==null&&d>0?(100*n/d).toFixed(1)+"%":"—";
  const signed=(n:number|null)=>n===null?"—":(n>0?"+":"")+n.toFixed(1);
  const date=(value:string)=>new Date(value+"T12:00:00").toLocaleDateString(ar?"ar-SA":"en-US",{month:"short",day:"numeric",year:"numeric",calendar:"gregory"});
  return <details data-cma-weekly-reports data-part={part} data-report-active={open} onToggle={event=>setOpen(event.currentTarget.open)} className="mt-7 rounded-3xl border border-[#A88765]/30 bg-[#F5F1EB] p-5 text-[#40382F] sm:p-6" dir={ar?"rtl":"ltr"}>
    <summary className="cursor-pointer font-bold text-[#76543F]">{ar?"التقارير الدراسية الأسبوعية":"Weekly study reports"}</summary>
    <p className="mt-2 text-xs leading-6">{ar?"آخر 12 أسبوعًا تقويميًا من الأحد إلى السبت حسب الجهاز. نقرأ الجدول المحفوظ لكل أسبوع ولا نعيد إنشاءه. إنجاز المهام تسجيل يدوي، والوقت المسجل يُنسب إلى يوم حفظ المؤقت، والاختبار إلى يوم اكتماله. السجلات محدودة بآخر 200 جلسة مؤقت و30 اختبارًا شاملًا؛ غياب سجل لا يثبت عدم المذاكرة. لا توجد بيانات تاريخية مؤرخة لتدريب الموضوعات أو البطاقات.":"Last 12 local calendar weeks, Sunday–Saturday. Each saved schedule is read as stored, not regenerated. Task completion is self-reported; timer time is assigned to its save date and exams to their completion date. Records are limited to the last 200 timer sessions and 30 comprehensive exams; no record does not prove no study. Topic and flashcard activity lack dated historical records."}</p>
    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={ar?"جزء التقارير":"Reports part"}>{(["part-1","part-2"] as const).map(p=><button key={p} type="button" aria-pressed={p===part} onClick={()=>setPart(p)} className={button+(p===part?" bg-[#76543F] text-white":" bg-white")}>{ar?"الجزء ":"Part "}{p==="part-1"?1:2}</button>)}<button type="button" className={button+" bg-white"} onClick={()=>setVersion(v=>v+1)}>{ar?"تحديث التقارير":"Refresh reports"}</button></div>
    {ready&&open&&<><button type="button" data-week-report-print className={button+" mt-3 bg-white"} onClick={openPrint}>{ar?"فتح تقرير للطباعة / PDF":"Open printable report / PDF"}</button>
      {printError&&<p role="alert" className="mt-2 text-xs">{ar?"تعذر فتح التقرير. اسمح بالنوافذ المنبثقة ثم أعد المحاولة.":"Could not open report. Allow pop-ups and try again."}</p>}
      <p className="mt-2 text-xs">{ar?"اختر حفظ بتنسيق PDF من نافذة الطباعة.":"Choose Save as PDF in your browser's print dialog."}</p>
      <section data-week-trends className="mt-4 grid gap-3 sm:grid-cols-2">
        {charts.map(chart=><article key={chart.key} data-week-chart={chart.key} className="min-w-0 rounded-xl bg-white p-3">
          <h4 className="text-sm font-bold">{chart.label}</h4>
          <p className="mt-1 text-xs">{ar?"المقياس من صفر إلى":"Scale: 0 to"} {chart.max.toFixed(chart.key==="loggedMinutes"?1:0)}</p>
          <div className="mt-3 overflow-x-auto" dir="ltr">
            <div className="grid min-w-[320px] grid-cols-12 gap-1">
              {points.map(point=>{const value=point[chart.key];return <div key={point.start} data-trend-week={point.start} data-value={value??"missing"} data-current={point.current} className="min-w-0 text-center" title={point.start+": "+(value===null?"—":value.toFixed(1))}>
                <div className="flex h-24 items-end justify-center border-b border-[#A88765]/30">
                  {value===null?<span className="text-xs text-[#76543F]">—</span>:<div className={"w-4/5 rounded-t-sm "+(point.current?"bg-[#A88765]":"bg-[#76543F]")} style={{height:(100*value/chart.max)+"%"}} aria-hidden="true"/>}
                </div>
                <p className="mt-1 text-[9px] tabular-nums">{point.start.slice(5)}</p>
                <p className="text-[10px] font-bold tabular-nums">{value===null?"—":value.toFixed(0)}</p>
              </div>;})}
            </div>
          </div>
        </article>)}
        <p className="text-xs sm:col-span-2">{ar?"الأسابيع مرتبة من الأقدم إلى الأحدث؛ العمود الفاتح للأسبوع الجاري. الشرطة تعني غياب بيانات قابلة للحساب.":"Oldest to newest; lighter bar marks the current partial week. A dash means no calculable data."}</p>
      </section></>}
    {changes&&<section data-week-report-comparison className="mt-3 rounded-xl bg-white p-3">
      <h4 className="text-sm font-bold">{ar?"مقارنة آخر أسبوعين مكتملين":"Last two completed calendar weeks"}</h4>
      <p className="text-xs mt-1">{date(changes.prior)} — {date(changes.latest)}</p>
      <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
        <p>{ar?"تغير الالتزام (نقطة مئوية)":"Completion change (pp)"}: <bdi>{signed(changes.completionChange)}</bdi></p>
        <p>{ar?"تغير الوقت المسجل (دقيقة)":"Logged time change (min)"}: <bdi>{signed(changes.loggedChange===null?null:changes.loggedChange/60000)}</bdi></p>
        <p>{ar?"تغير دقة الأسئلة (نقطة مئوية)":"MCQ accuracy change (pp)"}: <bdi>{signed(changes.mcqChange)}</bdi></p>
        <p>{ar?"تغير دقة الحالات (نقطة مئوية)":"Case accuracy change (pp)"}: <bdi>{signed(changes.caseChange)}</bdi></p>
      </div>
      <p className="mt-2 text-xs">{ar?"لا تشمل المقارنة الأسبوع الجاري؛ الشرطة تعني عدم كفاية البيانات.":"The current week is excluded; a dash means insufficient data."}</p>
    </section>}
    {open&&(!ready?<p className="mt-3 text-sm">…</p>:<div className="mt-3 space-y-2">{rows.map(row=><article key={row.start} data-week-report={row.start} data-current={row.current} data-plan-status={row.planStatus} data-planned={row.planned??undefined} data-completed={row.completed??undefined} data-attempts={row.attempts} data-logged-ms={row.loggedMs??undefined} className="rounded-xl border border-[#A88765]/25 bg-white p-3">
      <h4 className="text-sm font-bold">{date(row.start)} – {date(row.end)} {row.current&&(ar?"(جارٍ)":"(in progress)")}</h4>
      <div className="mt-2 grid gap-2 sm:grid-cols-2 text-sm">
        <div>{row.planStatus==="saved"?<><p>{ar?"دقائق المهام المكتملة / المخططة":"Completed / planned minutes"}: <bdi>{row.completed}/{row.planned}</bdi></p><p className="text-xs">{ar?"المهام":"Tasks"}: {row.done}/{row.tasks} · {percent(row.completed,row.planned)}</p>{!!row.planned&&<progress className="mt-1 h-2 w-full accent-[#76543F]" value={row.completed??0} max={row.planned} aria-label={ar?"نسبة الالتزام":"Plan completion"}/>}</>:<p>{row.planStatus==="missing"?(ar?"لا يوجد جدول محفوظ":"No saved schedule"):(ar?"تعذر قراءة الجدول":"Schedule unavailable")}</p>}<p className="mt-1 text-xs">{ar?"دقائق المؤقت المسجلة":"Logged timer minutes"}: <bdi>{row.loggedMs===null?"—":(row.loggedMs/60000).toFixed(1)}</bdi></p></div>
        <div><p>{ar?"اختبارات شاملة مكتملة":"Completed comprehensive exams"}: {row.attempts}</p><p className="text-xs">{ar?"الأسئلة":"MCQs"}: {row.mcqTotal?row.mcqCorrect+"/"+row.mcqTotal+" ("+percent(row.mcqCorrect,row.mcqTotal)+")":"—"}</p><p className="text-xs">{ar?"مهام الحالات":"Case tasks"}: {row.caseTotal?row.caseCorrect+"/"+row.caseTotal+" ("+percent(row.caseCorrect,row.caseTotal)+")":"—"}</p></div>
      </div>
    </article>)}</div>)}
  </details>;
}
