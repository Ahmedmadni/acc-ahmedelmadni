import type { WeeklyStudyDay } from "./cma-study-priority.shared";

export const CMA_STUDY_ACTIVITY_EVENT = "cma-study-activity-changed";

export function summarizeWeeklyCompletion(plan: readonly WeeklyStudyDay[] | null) {
  if (!plan) return null;
  const tasks=plan.flatMap(day=>day.tasks);
  const planned=tasks.reduce((sum,t)=>sum+t.minutes,0);
  const completed=tasks.filter(t=>t.done).reduce((sum,t)=>sum+t.minutes,0);
  return {planned,completed,tasks:tasks.length,done:tasks.filter(t=>t.done).length,percent:planned?100*completed/planned:null};
}
export function summarizeFlashcards(raw: string | null, ids: readonly string[], now: number) {
  const value=raw?JSON.parse(raw):null;
  const known=new Set(ids);
  const clean=(input:unknown)=>new Set(Array.isArray(input)?input.filter((id):id is string=>typeof id==="string"&&known.has(id)):[]);
  const reviewed=clean(value?.reviewed).size;
  const difficult=clean(value?.difficult).size;
  let scheduled=0;
  for(const id of known){
    const due=value?.due?.[id];
    if(typeof due==="number"&&Number.isFinite(due)&&due>now&&due<=8.64e15)scheduled++;
  }
  return {total:known.size,reviewed,difficult,due:known.size-scheduled};
}
