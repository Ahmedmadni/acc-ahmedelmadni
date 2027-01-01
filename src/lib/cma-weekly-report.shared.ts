import { localStudyWeek, readWeeklyStudyPlan } from "./cma-study-priority.shared";
import { localStudyDate, sumStudyLog, type StudyLog } from "./cma-study-timer.shared";
import type { FullExamHistory } from "./cma-full-exam.shared";

type Part = "part-1" | "part-2";
export const REPORT_WEEK_COUNT = 12;
export type WeeklyReport = {
  start: string; end: string; current: boolean;
  planStatus: "saved" | "missing" | "unavailable";
  planned: number | null; completed: number | null; tasks: number | null; done: number | null;
  loggedMs: number | null;
  attempts: number; mcqCorrect: number; mcqTotal: number; caseCorrect: number; caseTotal: number;
};

export function reportWeeks(now: Date, count = REPORT_WEEK_COUNT): string[][] {
  if (!Number.isFinite(now.getTime()) || !Number.isInteger(count) || count < 1 || count > 52) return [];
  return Array.from({length:count},(_,i)=>localStudyWeek(new Date(now.getFullYear(),now.getMonth(),now.getDate()-7*i,12)));
}

/** Read the original saved plan of each week; do not regenerate it from present-day evidence. */
export function createWeeklyReports(now: Date, part: Part, ids: readonly string[], getPlan: (key:string)=>string|null, log: readonly StudyLog[] | null, history: readonly FullExamHistory[]): WeeklyReport[] {
  return reportWeeks(now).map((dates,index)=>{
    let planStatus:WeeklyReport["planStatus"]="missing";
    let planned:number|null=null, completed:number|null=null, tasks:number|null=null, done:number|null=null;
    try {
      const raw=getPlan("cma-weekly-plan-v1:"+part+":"+dates[0]);
      if(raw!==null){
        const plan=readWeeklyStudyPlan(raw,dates,ids);
        if(plan){
          const entries=plan.flatMap(day=>day.tasks);
          planStatus="saved";
          planned=entries.reduce((s,t)=>s+t.minutes,0);
          completed=entries.filter(t=>t.done).reduce((s,t)=>s+t.minutes,0);
          tasks=entries.length;
          done=entries.filter(t=>t.done).length;
        }else planStatus="unavailable";
      }
    }catch{planStatus="unavailable";}
    const dateSet=new Set(dates);
    const exams=history.filter(row=>row.part===part&&dateSet.has(localStudyDate(new Date(row.finishedAt))));
    const cases=exams.flatMap(row=>row.cases);
    return {start:dates[0],end:dates[6],current:index===0,planStatus,planned,completed,tasks,done,
      loggedMs:log===null?null:sumStudyLog(log,dates,ids),
      attempts:exams.length,mcqCorrect:exams.reduce((s,e)=>s+e.mcq.correct,0),mcqTotal:exams.reduce((s,e)=>s+e.mcq.total,0),
      caseCorrect:cases.reduce((s,c)=>s+c.correct,0),caseTotal:cases.reduce((s,c)=>s+c.total,0)};
  });
}

export function compareWeeklyReports(rows: readonly WeeklyReport[]) {
  // Current week is partial. Compare only the two most recent finished calendar weeks.
  const [latest,prior]=rows.filter(row=>!row.current);
  if(!latest||!prior)return null;
  const rate=(row:WeeklyReport)=>row.planned&&row.completed!==null?100*row.completed/row.planned:null;
  const a=rate(latest),b=rate(prior);
  return {latest:latest.start,prior:prior.start,
    completionChange:a!==null&&b!==null?a-b:null,
    loggedChange:latest.loggedMs!==null&&prior.loggedMs!==null?latest.loggedMs-prior.loggedMs:null,
    mcqChange:latest.mcqTotal&&prior.mcqTotal?100*latest.mcqCorrect/latest.mcqTotal-100*prior.mcqCorrect/prior.mcqTotal:null,
    caseChange:latest.caseTotal&&prior.caseTotal?100*latest.caseCorrect/latest.caseTotal-100*prior.caseCorrect/prior.caseTotal:null};
}

export function weeklyTrendPoints(rows: readonly WeeklyReport[]) {
  const rate=(n:number|null,d:number|null)=>n!==null&&d!==null&&d>0?100*n/d:null;
  return [...rows].reverse().map(row=>({start:row.start,current:row.current,
    completion:rate(row.completed,row.planned),loggedMinutes:row.loggedMs===null?null:row.loggedMs/60000,
    mcq:rate(row.mcqCorrect,row.mcqTotal),cases:rate(row.caseCorrect,row.caseTotal)}));
}

const escapeReport=(value:unknown)=>String(value).replace(/[&<>"']/g,ch=>(({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"} as Record<string,string>)[ch] ?? ch));
export function printableWeeklyReport(rows:readonly WeeklyReport[],part:Part,lang:"ar"|"en",generatedAt:Date):string {
  const ar=lang==="ar";
  const t=(en:string,arabic:string)=>ar?arabic:en;
  const rate=(n:number|null,d:number|null)=>n!==null&&d!==null&&d>0?(100*n/d).toFixed(1)+"%":"—";
  const title=t("CMA weekly study report","تقرير دراسة CMA الأسبوعي");
  const labels=[t("Week","الأسبوع"),t("Completed / planned min","الدقائق المكتملة / المخططة"),t("Completion","الالتزام"),t("Logged min","الدقائق المسجلة"),t("Exams","الاختبارات"),t("MCQs","الأسئلة"),t("Cases","الحالات")];
  const body=rows.map(row=>{
    const period=row.start+" – "+row.end+(row.current?" ("+t("partial","جارٍ")+")":"");
    const plan=row.planStatus==="saved"?row.completed+"/"+row.planned:row.planStatus==="missing"?t("No saved plan","لا يوجد جدول"):t("Unavailable","غير متاح");
    const cells=[period,plan,rate(row.completed,row.planned),row.loggedMs===null?"—":(row.loggedMs/60000).toFixed(1),row.attempts,row.mcqTotal?row.mcqCorrect+"/"+row.mcqTotal+" ("+rate(row.mcqCorrect,row.mcqTotal)+")":"—",row.caseTotal?row.caseCorrect+"/"+row.caseTotal+" ("+rate(row.caseCorrect,row.caseTotal)+")":"—"];
    return "<tr>"+cells.map(cell=>"<td>"+escapeReport(cell)+"</td>").join("")+"</tr>";
  }).join("");
  return '<!doctype html><html lang="'+lang+'" dir="'+(ar?"rtl":"ltr")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escapeReport(title)+'</title><style>'+
    '@page{size:A4 landscape;margin:12mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;margin:20px;color:#27231e;font-size:12px}h1{font-size:22px;margin:0 0 8px}p{line-height:1.5}table{border-collapse:collapse;width:100%;table-layout:fixed}th,td{border:1px solid #aaa;padding:7px;text-align:start;overflow-wrap:anywhere}th{background:#eee;font-weight:700}thead{display:table-header-group}tr{break-inside:avoid}button{padding:9px 16px;font:inherit;margin-bottom:12px}@media print{body{margin:0}button{display:none}th{background:none}}'+
    '</style></head><body><button id="report-print" type="button">'+escapeReport(t("Print / Save as PDF","طباعة / حفظ PDF"))+'</button><h1>'+escapeReport(title)+'</h1><p>'+escapeReport(t("Part","الجزء")+" "+(part==="part-1"?1:2)+" · "+t("Generated","تاريخ الإنشاء")+": "+generatedAt.toLocaleDateString(ar?"ar-SA":"en-US",{calendar:"gregory"}))+'</p><table><thead><tr>'+labels.map(v=>"<th scope=\"col\">"+escapeReport(v)+"</th>").join("")+'</tr></thead><tbody>'+body+'</tbody></table><p>'+escapeReport(t("Current week is partial. Task completion is self-reported; timer time is assigned to its save date. Retained history is limited to 200 timer sessions and 30 comprehensive exams. Missing data is not evidence of no study. MCQ and case scores are independent practice scores, not official CMA grades.","الأسبوع الجاري غير مكتمل. إنجاز المهام تسجيل يدوي، ووقت المؤقت يُنسب إلى يوم الحفظ. السجل محدود بآخر 200 جلسة مؤقت و30 اختبارًا شاملًا. غياب البيانات لا يثبت عدم المذاكرة. نتائج الأسئلة والحالات مستقلة وليست درجات CMA رسمية."))+'</p></body></html>';
}
