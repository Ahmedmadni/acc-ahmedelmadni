import type { PracticeCase } from "@/data/cma-interactive-cases";
import { buildMockDeck, mockQuotas, scoreMock, type MockQuestion } from "./cma-mock-exam.shared";
import { caseRevision, validCaseDraft } from "./cma-case-session.shared";
import { gradeCase } from "./cma-case-practice.shared";
import { isCmaScorableQuestion } from "./cma-source-review.shared";

export const FULL_EXAM_KEY = "cma-comprehensive-practice-v1";
export const MCQ_DURATION = 180 * 60_000;
export const CASE_DURATION = 60 * 60_000;
type Part = "part-1" | "part-2";
type Domain = { id: string; part: Part; weight: number };
export type FullExam = {
  part: Part; ids: string[]; questionRevision: string; caseIds: string[]; caseRevisions: string[];
  startedAt: number; mcqDeadline: number; caseStartedAt: number | null; caseDeadline: number | null; finishedAt: number | null;
  index: number; caseIndex: number; answers: Record<string, number>; flags: string[];
  caseAnswers: Record<string, Record<string, string>>;
};
const stamp = (value: unknown): value is number => typeof value === "number" && Number.isSafeInteger(value) && value > 0 && value <= 8.64e15;
const object = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);
const integer = (value: unknown, max: number): value is number => typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= max;
function eligible(q: MockQuestion) {
  return isCmaScorableQuestion(q) && q.choices.en.length >= 2 && integer(q.answerIndex, q.choices.en.length - 1);
}
function fingerprint(questions: readonly MockQuestion[]): string {
  // A content-change guard, not a cryptographic signature.
  const source = JSON.stringify(questions);
  let hash = 2166136261;
  for (let i = 0; i < source.length; i++) hash = Math.imul(hash ^ source.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(16) + ":" + source.length;
}
export function fullExamPhase(exam: FullExam): "mcq" | "cases" | "finished" {
  return exam.finishedAt !== null ? "finished" : exam.caseStartedAt !== null ? "cases" : "mcq";
}
export function createFullExam(questions: readonly MockQuestion[], cases: readonly PracticeCase[], domains: readonly Domain[], topicDomains: ReadonlyMap<string,string>, part: Part, now: number, random = Math.random): FullExam | null {
  if (!stamp(now) || now + MCQ_DURATION + CASE_DURATION > 8.64e15) return null;
  const deck = buildMockDeck(questions, topicDomains, domains.filter(d => d.part === part), 100, random).questions;
  const available = cases.filter(c => c.part === part && c.tasks.length > 0);
  if (deck.length !== 100 || available.length < 2) return null;
  const first = available.splice(Math.floor(random() * available.length), 1)[0];
  const second = available.splice(Math.floor(random() * available.length), 1)[0];
  if (!first || !second || first.id === second.id) return null;
  return { part, ids: deck.map(q => q.id), questionRevision: fingerprint(deck), caseIds: [first.id, second.id],
    caseRevisions: [caseRevision(first), caseRevision(second)], startedAt: now, mcqDeadline: now + MCQ_DURATION,
    caseStartedAt: null, caseDeadline: null, finishedAt: null, index: 0, caseIndex: 0, answers: {}, flags: [], caseAnswers: {} };
}
/** Expired phases advance at the original deadline, never at the later time of restoration. */
export function advanceFullExam(exam: FullExam, now: number, submit = false): FullExam {
  if (!stamp(now) || exam.finishedAt !== null) return exam;
  let next = exam;
  if (next.caseStartedAt === null && (submit || now >= next.mcqDeadline)) {
    const at = Math.max(next.startedAt, Math.min(now, next.mcqDeadline));
    next = { ...next, caseStartedAt: at, caseDeadline: at + CASE_DURATION };
    // Explicit MCQ submission opens the next phase, not the final result.
    submit = false;
  }
  if (next.caseDeadline !== null && (submit || now >= next.caseDeadline)) {
    next = { ...next, finishedAt: Math.max(next.caseStartedAt!, Math.min(now, next.caseDeadline)) };
  }
  return next;
}
export function readFullExam(raw: string | null, questions: readonly MockQuestion[], cases: readonly PracticeCase[], domains: readonly Domain[], topicDomains: ReadonlyMap<string,string>): FullExam | null {
  if (!raw) return null;
  const s = JSON.parse(raw);
  if (!s || (s.part !== "part-1" && s.part !== "part-2") || !Array.isArray(s.ids) || s.ids.length !== 100 || new Set(s.ids).size !== 100 ||
      !Array.isArray(s.caseIds) || s.caseIds.length !== 2 || new Set(s.caseIds).size !== 2 ||
      !Array.isArray(s.caseRevisions) || s.caseRevisions.length !== 2 || !stamp(s.startedAt) || s.mcqDeadline !== s.startedAt + MCQ_DURATION ||
      !stamp(s.mcqDeadline) || !integer(s.index,99) || !integer(s.caseIndex,1) || !object(s.answers) || !object(s.caseAnswers) ||
      !Array.isArray(s.flags) || new Set(s.flags).size !== s.flags.length || s.flags.some((id: unknown) => typeof id !== "string" || !s.ids.includes(id))) return null;
  if (s.caseStartedAt === null) {
    if (s.caseDeadline !== null || s.finishedAt !== null || Object.keys(s.caseAnswers).length || s.caseIndex !== 0) return null;
  } else {
    if (!stamp(s.caseStartedAt) || s.caseStartedAt < s.startedAt || s.caseStartedAt > s.mcqDeadline || !stamp(s.caseDeadline) ||
        s.caseDeadline !== s.caseStartedAt + CASE_DURATION ||
        (s.finishedAt !== null && (!stamp(s.finishedAt) || s.finishedAt < s.caseStartedAt || s.finishedAt > s.caseDeadline))) return null;
  }
  const quotas = mockQuotas(domains.filter(d => d.part === s.part),100);
  const byId = new Map(questions.filter(eligible).map(q => [q.id,q]));
  const deck: MockQuestion[] = [];
  for (const id of s.ids) {
    if (typeof id !== "string") return null;
    const q = byId.get(id);
    if (!q) return null;
    deck.push(q);
  }
  if (!quotas.length || quotas.some(row => deck.filter(q => topicDomains.get(q.topicId) === row.id).length !== row.count) || fingerprint(deck) !== s.questionRevision) return null;
  const answers: Record<string,number> = {};
  for (const [id,value] of Object.entries(s.answers)) {
    const q = deck.find(q => q.id === id);
    if (!q || !integer(value,q.choices.en.length - 1)) return null;
    answers[id] = value;
  }
  const chosenCases: PracticeCase[] = [];
  for (const [i,id] of s.caseIds.entries()) {
    const item = cases.find(c => c.id === id && c.part === s.part);
    if (!item || caseRevision(item) !== s.caseRevisions[i]) return null;
    chosenCases.push(item);
  }
  const caseAnswers: Record<string,Record<string,string>> = {};
  for (const [id,values] of Object.entries(s.caseAnswers)) {
    const item = chosenCases.find(c => c.id === id);
    if (!item || !object(values)) return null;
    const valid: Record<string,string> = {};
    for (const [taskId,value] of Object.entries(values)) {
      const task = item.tasks.find(t => t.id === taskId);
      if (!task || !validCaseDraft(task,value)) return null;
      valid[taskId] = value;
    }
    caseAnswers[id] = valid;
  }
  return {part:s.part, ids:[...s.ids], questionRevision:s.questionRevision, caseIds:[...s.caseIds], caseRevisions:[...s.caseRevisions],
    startedAt:s.startedAt, mcqDeadline:s.mcqDeadline, caseStartedAt:s.caseStartedAt, caseDeadline:s.caseDeadline, finishedAt:s.finishedAt,
    index:s.index, caseIndex:s.caseIndex, answers, flags:[...s.flags], caseAnswers};
}
export function summarizeFullExam(exam: FullExam, questions: readonly MockQuestion[], cases: readonly PracticeCase[], topicDomains: ReadonlyMap<string,string>) {
  const byId = new Map(questions.map(q => [q.id,q]));
  const deck = exam.ids.map(id => byId.get(id)).filter((q): q is MockQuestion => !!q);
  const mcq = scoreMock(deck, exam.answers, topicDomains);
  const caseResults = exam.caseIds.flatMap(id => {
    const item = cases.find(c => c.id === id);
    return item ? [{ id, ...gradeCase(item.tasks, exam.caseAnswers[id] ?? {}) }] : [];
  });
  return {mcq, cases:caseResults};
}

export const FULL_HISTORY_LIMIT = 30;
type SectionScore = { total: number; answered: number; correct: number };
export type FullExamHistory = {
  part: Part; startedAt: number; caseStartedAt: number; finishedAt: number;
  mcq: SectionScore & { domains: Array<SectionScore & { id: string }> };
  cases: Array<SectionScore & { id: string }>;
};
export type FullExamStorage = { exam: FullExam | null; history: FullExamHistory[] };
function validScore(value: unknown, max: number): value is SectionScore {
  return object(value) && integer(value.total,max) && value.total > 0 &&
    integer(value.answered,value.total) && integer(value.correct,value.answered);
}
function copyScore(value: SectionScore): SectionScore {
  return { total:value.total, answered:value.answered, correct:value.correct };
}
function sameTotals(rows: readonly SectionScore[], score: SectionScore) {
  return (["total","answered","correct"] as const).every(key=>rows.reduce((sum,row)=>sum+row[key],0)===score[key]);
}
/** Historic scores are snapshots, not regraded against future question versions. */
export function readFullHistory(value: unknown, domains: readonly Domain[], cases: readonly PracticeCase[]): FullExamHistory[] {
  if (!Array.isArray(value)) return [];
  const rows: FullExamHistory[] = [];
  const seen = new Set<string>();
  for (const row of value.slice(0, FULL_HISTORY_LIMIT)) {
    if (!row || (row.part!=="part-1"&&row.part!=="part-2") || !stamp(row.startedAt) || !stamp(row.caseStartedAt) || !stamp(row.finishedAt) ||
      row.caseStartedAt<row.startedAt || row.caseStartedAt>row.startedAt+MCQ_DURATION || row.finishedAt<row.caseStartedAt || row.finishedAt>row.caseStartedAt+CASE_DURATION ||
      !row.mcq || !Array.isArray(row.mcq.domains) || !Array.isArray(row.cases) || row.cases.length!==2) continue;
    const breakdownInput: unknown[] = row.mcq.domains;
    if (!validScore(row.mcq,100) || row.mcq.total!==100) continue;
    const domainIds = new Set(domains.filter(d=>d.part===row.part).map(d=>d.id));
    const caseIds = new Set(cases.filter(c=>c.part===row.part).map(c=>c.id));
    const breakdown: FullExamHistory["mcq"]["domains"] = [];
    const caseScores: FullExamHistory["cases"] = [];
    for (const d of breakdownInput) {
      if (!object(d) || typeof d.id!=="string") break;
      const id=d.id;
      if (!domainIds.has(id) || breakdown.some(x=>x.id===id) || !validScore(d,100)) break;
      breakdown.push({id,...copyScore(d)});
    }
    for (const c of row.cases) {
      if (!object(c) || typeof c.id!=="string") break;
      const id=c.id;
      if (!caseIds.has(id) || caseScores.some(x=>x.id===id) || !validScore(c,100)) break;
      caseScores.push({id,...copyScore(c)});
    }
    const key = row.part+":"+row.startedAt;
    if (seen.has(key) || breakdown.length!==breakdownInput.length || !sameTotals(breakdown,row.mcq) || caseScores.length!==2) continue;
    seen.add(key);
    rows.push({part:row.part,startedAt:row.startedAt,caseStartedAt:row.caseStartedAt,finishedAt:row.finishedAt,mcq:{...copyScore(row.mcq),domains:breakdown},cases:caseScores});
  }
  return rows;
}
export function readFullExamStorage(raw: string | null, questions: readonly MockQuestion[], cases: readonly PracticeCase[], domains: readonly Domain[], topicDomains: ReadonlyMap<string,string>): FullExamStorage {
  const value = raw ? JSON.parse(raw) : null;
  if (!object(value)) return {exam:null,history:[]};
  // Older versions stored the current exam directly under the same key.
  const envelope = Object.hasOwn(value,"exam");
  return {exam:readFullExam(JSON.stringify(envelope?value.exam:value),questions,cases,domains,topicDomains),history:readFullHistory(envelope?value.history:null,domains,cases)};
}
export function recordFullResult(history: readonly FullExamHistory[], exam: FullExam | null, questions: readonly MockQuestion[], cases: readonly PracticeCase[], topicDomains: ReadonlyMap<string,string>): FullExamHistory[] {
  if (!exam || exam.finishedAt===null || exam.caseStartedAt===null || history.some(row=>row.part===exam.part&&row.startedAt===exam.startedAt)) return [...history];
  const result=summarizeFullExam(exam,questions,cases,topicDomains);
  if (result.mcq.total!==100 || result.cases.length!==2) return [...history];
  return [{part:exam.part,startedAt:exam.startedAt,caseStartedAt:exam.caseStartedAt,finishedAt:exam.finishedAt,
    mcq:{...copyScore(result.mcq),domains:result.mcq.domains.map(row=>({id:row.id,...copyScore(row)}))},
    cases:result.cases.map(row=>({id:row.id,...copyScore(row)}))},...history].slice(0,FULL_HISTORY_LIMIT);
}
export function summarizeFullHistory(history: readonly FullExamHistory[], part: Part) {
  const rows=history.filter(row=>row.part===part).sort((a,b)=>a.finishedAt-b.finishedAt);
  const points=rows.map(row=>({finishedAt:row.finishedAt,mcq:100*row.mcq.correct/row.mcq.total,case:100*row.cases.reduce((s,c)=>s+c.correct,0)/row.cases.reduce((s,c)=>s+c.total,0)}));
  const latest=points.at(-1), previous=points.at(-2);
  const totalCases=rows.flatMap(row=>row.cases);
  return {points,attempts:rows.length,mcqWeighted:rows.length?rows.reduce((sum,row)=>sum+row.mcq.correct,0)/rows.length:null,
    caseWeighted:totalCases.length?100*totalCases.reduce((s,c)=>s+c.correct,0)/totalCases.reduce((s,c)=>s+c.total,0):null,
    mcqChange:latest&&previous?latest.mcq-previous.mcq:null,caseChange:latest&&previous?latest.case-previous.case:null};
}

/** Observed losses in the most recent three completed practices, not predicted exam readiness.
 * MCQ quotas already reflect domain weight, so do not multiply by weight a second time.
 */
export function fullReviewPriorities(history: readonly FullExamHistory[], domains: readonly Domain[], cases: readonly PracticeCase[], part: Part) {
  const recent = history.filter(row=>row.part===part).sort((a,b)=>b.finishedAt-a.finishedAt||b.startedAt-a.startedAt).slice(0,3);
  const rows = domains.filter(d=>d.part===part).map(domain=>{
    const mcq = recent.flatMap(row=>row.mcq.domains.filter(d=>d.id===domain.id));
    const total=mcq.reduce((sum,d)=>sum+d.total,0);
    const answered=mcq.reduce((sum,d)=>sum+d.answered,0);
    const correct=mcq.reduce((sum,d)=>sum+d.correct,0);
    const wrong=answered-correct, unanswered=total-answered;
    const caseIds=new Set(cases.filter(c=>c.part===part&&c.domain===domain.id).map(c=>c.id));
    const tasks=recent.flatMap(row=>row.cases.filter(c=>caseIds.has(c.id)));
    const caseTotal=tasks.reduce((sum,c)=>sum+c.total,0);
    const caseAnswered=tasks.reduce((sum,c)=>sum+c.answered,0);
    const caseCorrect=tasks.reduce((sum,c)=>sum+c.correct,0);
    const action = !total ? "no-evidence" : !answered || answered<10 ? "more-evidence" : wrong>0 ? "review-errors" : unanswered>0 ? "review-completion" : "maintain";
    return {id:domain.id,weight:domain.weight,total,answered,correct,wrong,unanswered,
      accuracy:answered?100*correct/answered:null,
      lostPerAttempt:recent.length?(wrong+unanswered)/recent.length:0,
      action,caseTotal,caseAnswered,caseCorrect};
  }).sort((a,b)=>b.lostPerAttempt-a.lostPerAttempt||b.weight-a.weight||a.id.localeCompare(b.id));
  return {attempts:recent.length,rows};
}
