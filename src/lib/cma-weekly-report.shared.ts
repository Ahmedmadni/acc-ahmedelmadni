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
