import type { CaseTask, PracticeCase } from "@/data/cma-interactive-cases";
import { gradeCase, readCaseArray } from "./cma-case-practice.shared";

export const CASE_STORAGE_KEY = "cma-case-practice-v1";
export const CASE_HISTORY_LIMIT = 30;
export type CaseSession = { caseId: string; revision: string; startedAt: number; submittedAt: number | null; answers: Record<string, string> };
export type CaseHistory = { caseId: string; startedAt: number; submittedAt: number; total: number; answered: number; correct: number };
export type CaseState = { session: CaseSession | null; history: CaseHistory[] };
const timestamp = (v: unknown): v is number => typeof v === "number" && Number.isSafeInteger(v) && v > 0 && v <= 8.64e15;
const count = (v: unknown, max: number): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max;
const object = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Detect changes to the case content and answer ordering; not a cryptographic integrity check. */
export function caseRevision(item: PracticeCase): string {
  const source = JSON.stringify(item);
  let hash = 2166136261;
  for (let i = 0; i < source.length; i++) hash = Math.imul(hash ^ source.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(16) + ":" + source.length;
}

/** Preserve incomplete drafts, including numeric text being edited, but reject malformed structure. */
export function validCaseDraft(task: CaseTask, value: unknown): value is string {
  if (typeof value !== "string" || value.length > 1024) return false;
  if (value === "") return true;
  if (task.kind === "number") return value.length <= 40;
  if (task.kind === "choice") return /^\d+$/.test(value) && count(Number(value), task.choices.length - 1);
  let parsed: unknown;
  try { parsed = JSON.parse(value); } catch { return false; }
  if (!Array.isArray(parsed)) return false;
  const values = readCaseArray(value);
  if (task.kind === "table") return values.length === task.rows.length && values.every(v => typeof v === "string" && v.length <= 40);
  const chosen = values.filter(v => v !== null);
  if (chosen.some(v => !count(v, task.choices.length - 1)) || new Set(chosen).size !== chosen.length) return false;
  return task.kind === "match" ? values.length === task.rows.length : values.length === chosen.length;
}
export function readCaseState(raw: string | null, cases: readonly PracticeCase[]): CaseState {
  const data = raw ? JSON.parse(raw) : null;
  const byId = new Map(cases.map(item => [item.id, item]));
  const history: CaseHistory[] = [];
  if (Array.isArray(data?.history)) for (const row of data.history.slice(0, CASE_HISTORY_LIMIT)) {
    if (!row || !byId.has(row.caseId) || !timestamp(row.startedAt) || !timestamp(row.submittedAt) || row.submittedAt < row.startedAt ||
      !count(row.total, 100) || row.total < 1 || !count(row.answered, row.total) || !count(row.correct, row.answered)) continue;
    history.push({caseId: row.caseId, startedAt: row.startedAt, submittedAt: row.submittedAt, total: row.total, answered: row.answered, correct: row.correct});
  }
  const s = data?.session;
  const item = s && typeof s.caseId === "string" ? byId.get(s.caseId) : undefined;
  const invalid = { session: null, history };
  if (!s || !item || s.revision !== caseRevision(item) || !timestamp(s.startedAt) ||
    (s.submittedAt !== null && (!timestamp(s.submittedAt) || s.submittedAt < s.startedAt)) || !object(s.answers)) return invalid;
  const answers: Record<string, string> = {};
  for (const [id, value] of Object.entries(s.answers)) {
    const task = item.tasks.find(t => t.id === id);
    if (!task || !validCaseDraft(task, value)) return invalid;
    answers[id] = value;
  }
  return {session: {caseId: item.id, revision: s.revision, startedAt: s.startedAt, submittedAt: s.submittedAt, answers}, history};
}
export function finishCaseState(state: CaseState, cases: readonly PracticeCase[], now: number): CaseState {
  const session = state.session;
  if (!session || session.submittedAt !== null || !timestamp(now)) return state;
  const item = cases.find(c => c.id === session.caseId);
  if (!item || caseRevision(item) !== session.revision) return state;
  const result = gradeCase(item.tasks, session.answers);
  const submittedAt = Math.max(session.startedAt, now);
  const entry = {caseId: item.id, startedAt: session.startedAt, submittedAt, total: result.total, answered: result.answered, correct: result.correct};
  return { session: {...session, submittedAt}, history: [entry, ...state.history].slice(0, CASE_HISTORY_LIMIT) };
}
