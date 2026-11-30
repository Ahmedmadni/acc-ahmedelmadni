import { CMA_LOCAL_QUESTIONS } from "@/data/cma-question-bank";
import { CMA_DOMAINS, CMA_TOPICS } from "@/data/cma-topics";
import { CMA_DOMAIN_FLASHCARDS } from "@/data/cma-domain-flashcards";
import { CMA_PRACTICE_CASES } from "@/data/cma-interactive-cases";
import { CMA_PRACTICE_KEY,CMA_PERSONALIZED_KEY,readPracticeProgress,readPersonalizedState } from "@/lib/cma-practice-progress.shared";
import { MOCK_STORAGE_KEY,readMockState } from "@/lib/cma-mock-session.shared";
import { CASE_STORAGE_KEY,readCaseState } from "@/lib/cma-case-session.shared";
import { FULL_EXAM_KEY,readFullExamStorage } from "@/lib/cma-full-exam.shared";
import { STUDY_TIMER_KEY,readStudyTimer } from "@/lib/cma-study-timer.shared";
import { localStudyWeek,readWeeklyStudyPlan } from "@/lib/cma-study-priority.shared";
import { equalBackupValue } from "@/lib/cma-progress-backup.shared";

const ids=CMA_DOMAINS.map(d=>d.id);
const topics=new Map(CMA_TOPICS.map(t=>[t.id,t.domain]));
const fixedKeys=new Set<string>([CMA_PRACTICE_KEY,CMA_PERSONALIZED_KEY,MOCK_STORAGE_KEY,CASE_STORAGE_KEY,FULL_EXAM_KEY,STUDY_TIMER_KEY]);
const flashKeys=new Map(CMA_DOMAINS.map(d=>["cma-flashcards-v1:"+d.id,d.id]));
function weeklyKey(key:string){
  const match=/^cma-weekly-plan-v1:(part-[12]):(\d{4}-\d{2}-\d{2})$/.exec(key);
  if(!match)return null;
  const date=new Date(match[2]+"T12:00:00");
  if(!Number.isFinite(date.getTime()))return null;
  const dates=localStudyWeek(date);
  return dates[0]===match[2]?{part:match[1],dates}:null;
}
export function allowedProgressKey(key:string){
  return fixedKeys.has(key)||flashKeys.has(key)||weeklyKey(key)!==null;
}
function flashValue(value:unknown,domain:typeof ids[number]){
  if(!value||typeof value!=="object"||Array.isArray(value))return false;
  const v=value as Record<string,unknown>;
  if(Object.keys(v).length!==3||!Array.isArray(v.reviewed)||!Array.isArray(v.difficult)||!v.due||typeof v.due!=="object"||Array.isArray(v.due))return false;
  const known=new Set(CMA_DOMAIN_FLASHCARDS[domain].map(c=>c.id));
  return [v.reviewed,v.difficult].every(list=>new Set(list).size===list.length&&list.every(id=>typeof id==="string"&&known.has(id)))&&
    Object.entries(v.due).every(([id,date])=>known.has(id)&&typeof date==="number"&&Number.isFinite(date)&&date>0&&date<=8.64e15);
}
/** Reject records that would be silently discarded or altered by the current readers. */
export function validateProgressEntry(key:string,value:unknown):boolean{
  try{
    const raw=JSON.stringify(value);
    if(key===CMA_PRACTICE_KEY)return equalBackupValue(value,readPracticeProgress(raw,CMA_LOCAL_QUESTIONS));
    if(key===CMA_PERSONALIZED_KEY)return equalBackupValue(value,readPersonalizedState(raw,CMA_LOCAL_QUESTIONS));
    if(key===MOCK_STORAGE_KEY)return equalBackupValue(value,readMockState(raw,CMA_LOCAL_QUESTIONS,topics,CMA_DOMAINS));
    if(key===CASE_STORAGE_KEY)return equalBackupValue(value,readCaseState(raw,CMA_PRACTICE_CASES));
    if(key===FULL_EXAM_KEY){
      const restored=readFullExamStorage(raw,CMA_LOCAL_QUESTIONS,CMA_PRACTICE_CASES,CMA_DOMAINS,topics);
      return equalBackupValue(value,restored)||(restored.exam!==null&&restored.history.length===0&&equalBackupValue(value,restored.exam));
    }
    if(key===STUDY_TIMER_KEY)return equalBackupValue(value,readStudyTimer(raw,ids));
    const domain=flashKeys.get(key);
    if(domain)return flashValue(value,domain);
    const weekly=weeklyKey(key);
    if(weekly){
      const plan=readWeeklyStudyPlan(raw,weekly.dates,CMA_DOMAINS.filter(d=>d.part===weekly.part).map(d=>d.id));
      return plan!==null&&equalBackupValue(value,plan);
    }
  }catch{return false;}
  return false;
}
