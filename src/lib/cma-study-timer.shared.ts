export const STUDY_TIMER_KEY = "cma-study-timer-v1";
export const MAX_STUDY_MS = 8 * 60 * 60 * 1000;
export type StudyTimer = { domain: string; elapsedMs: number; startedAt: number | null };
export type StudyLog = { domain: string; date: string; durationMs: number; savedAt: number };
export type StudyTimerState = { timer: StudyTimer | null; log: StudyLog[] };
export function localStudyDate(date: Date): string {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}
export function studyElapsed(timer: StudyTimer | null, now: number): number {
  if (!timer) return 0;
  return Math.min(MAX_STUDY_MS, timer.elapsedMs + (timer.startedAt === null ? 0 : Math.max(0, now - timer.startedAt)));
}
export function readStudyTimer(raw: string | null, validDomains: readonly string[]): StudyTimerState {
  const data = raw ? JSON.parse(raw) : null;
  const valid = new Set(validDomains);
  const log: StudyLog[] = [];
  if (Array.isArray(data?.log)) for (const row of data.log.slice(0, 200)) {
    if (row && valid.has(row.domain) && typeof row.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(row.date) &&
      Number.isSafeInteger(row.savedAt) && row.savedAt > 0 && row.savedAt <= 8.64e15 &&
      Number.isSafeInteger(row.durationMs) && row.durationMs >= 1000 && row.durationMs <= MAX_STUDY_MS) {
      log.push({ domain: row.domain, date: row.date, savedAt: row.savedAt, durationMs: row.durationMs });
    }
  }
  const t = data?.timer;
  const timer = t && valid.has(t.domain) && Number.isSafeInteger(t.elapsedMs) && t.elapsedMs >= 0 && t.elapsedMs <= MAX_STUDY_MS &&
    (t.startedAt === null || Number.isSafeInteger(t.startedAt) && t.startedAt > 0 && t.startedAt <= 8.64e15)
    ? { domain: t.domain, elapsedMs: t.elapsedMs, startedAt: t.startedAt } : null;
  return { timer, log };
}
export function finishStudyTimer(state: StudyTimerState, now: number): StudyTimerState {
  const durationMs = studyElapsed(state.timer, now);
  if (!state.timer || durationMs < 1000) return state;
  return { timer: null, log: [{ domain: state.timer.domain, durationMs, date: localStudyDate(new Date(now)), savedAt: now }, ...state.log].slice(0, 200) };
}
export function sumStudyLog(log: readonly StudyLog[], dates: readonly string[], domains: readonly string[]): number {
  const dateSet = new Set(dates), domainSet = new Set(domains);
  return log.filter(row => dateSet.has(row.date) && domainSet.has(row.domain)).reduce((sum, row) => sum + row.durationMs, 0);
}
