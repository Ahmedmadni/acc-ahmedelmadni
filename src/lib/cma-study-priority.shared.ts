export type StudyEvidence = { eligible: number; answered: number; firstCorrect: number; latestCorrect: number; needsReview: number };
export type StudyPriority = "no-bank" | "collect-evidence" | "review-mistakes" | "consolidate" | "maintain" | "review-exam-errors" | "review-exam-completion" | "collect-exam-evidence" | "practice-case-tasks";

/** A transparent study heuristic, not an estimate of exam readiness. */
export function studyRecommendation(weight: number, evidence: StudyEvidence) {
  const sampleTarget = Math.min(10, evidence.eligible);
  const coverage = evidence.eligible ? evidence.answered / evidence.eligible : 0;
  const firstAccuracy = evidence.answered ? evidence.firstCorrect / evidence.answered : null;
  const latestAccuracy = evidence.answered ? evidence.latestCorrect / evidence.answered : null;
  let action: StudyPriority;
  if (!evidence.eligible) action = "no-bank";
  else if (evidence.answered < sampleTarget) action = "collect-evidence";
  else if (evidence.needsReview > 0) action = "review-mistakes";
  else if ((firstAccuracy ?? 0) < .8 || coverage < 1) action = "consolidate";
  else action = "maintain";
  // Weight each domain within its own exam part only. Small samples are not treated as low scores.
  const priority = action === "no-bank" ? 0
    : action === "collect-evidence" ? weight * (1 - evidence.answered / Math.max(1, sampleTarget))
    : action === "review-mistakes" ? weight * (1 - (latestAccuracy ?? 0))
    : action === "consolidate" ? weight * Math.max(1 - coverage, 1 - (firstAccuracy ?? 0))
    : 0;
  return { action, sampleTarget, coverage, firstAccuracy, latestAccuracy, priority };
}

export const DAILY_STUDY_MINUTES = [15, 30, 45, 60, 90, 120] as const;
export type DailyStudyTask = { id: string; weight: number; priority: number; action: StudyPriority };
/** Divide a selected time budget into five-minute blocks across at most three domains. */
export function createDailyStudyPlan(tasks: readonly DailyStudyTask[], minutes: number) {
  if (!DAILY_STUDY_MINUTES.some(value => value === minutes)) return [];
  const ordered = [...tasks].filter(task => Number.isFinite(task.priority) && Number.isFinite(task.weight) && task.weight > 0)
    .sort((a, b) => b.priority - a.priority || b.weight - a.weight);
  const active = ordered.filter(task => task.priority > 0);
  const blocks = minutes / 5;
  const selected = (active.length ? active : ordered).slice(0, Math.min(3, Math.floor(blocks / 3) || 1));
  if (!selected.length) return [];
  const shares = selected.map(task => active.length ? task.priority : task.weight);
  const shareTotal = shares.reduce((sum, value) => sum + value, 0);
  const allocation = selected.map(() => 3);
  const remaining = blocks - allocation.reduce((sum, value) => sum + value, 0);
  const fractions = shares.map(value => remaining * value / shareTotal);
  fractions.forEach((value, index) => { allocation[index] += Math.floor(value); });
  const extra = blocks - allocation.reduce((sum, value) => sum + value, 0);
  const order = fractions.map((value, index) => ({ index, remainder: value - Math.floor(value) })).sort((a, b) => b.remainder - a.remainder || a.index - b.index);
  for (let i = 0; i < extra; i++) allocation[order[i].index]++;
  return selected.map((task, index) => ({ ...task, minutes: allocation[index] * 5 }));
}

export type WeeklyStudyDay = { date: string; tasks: Array<DailyStudyTask & { minutes: number; done: boolean }> };
/** Local calendar dates: Sunday through Saturday, without UTC conversion. */
export function localStudyWeek(date: Date): string[] {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay(), 12);
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index, 12);
    return [day.getFullYear(), String(day.getMonth() + 1).padStart(2, "0"), String(day.getDate()).padStart(2, "0")].join("-");
  });
}

/** Rotate study exposure without losing the underlying priority weighting. */
export function createWeeklyStudyPlan(tasks: readonly DailyStudyTask[], dates: readonly string[], budgets: readonly number[]): WeeklyStudyDay[] {
  if (dates.length !== 7 || budgets.length !== 7 || new Set(dates).size !== 7) return [];
  const assigned = new Map<string, number>();
  return dates.map((date, index) => {
    const adjusted = tasks.map(task => ({ ...task, priority: (task.priority + task.weight * .25) / (1 + (assigned.get(task.id) ?? 0) / 15) }));
    const plan = createDailyStudyPlan(adjusted, budgets[index]);
    for (const task of plan) assigned.set(task.id, (assigned.get(task.id) ?? 0) + task.minutes);
    return { date, tasks: plan.map(task => ({ ...task, done: false })) };
  });
}

/** Validate saved tasks against known domains and supported time budgets. */
export function readWeeklyStudyPlan(raw: string | null, dates: readonly string[], validIds: readonly string[]): WeeklyStudyDay[] | null {
  const rows = raw ? JSON.parse(raw) : null;
  if (!Array.isArray(rows) || rows.length !== 7 || dates.length !== 7) return null;
  const ids = new Set(validIds);
  const actions = new Set(["no-bank", "collect-evidence", "review-mistakes", "consolidate", "maintain", "review-exam-errors", "review-exam-completion", "collect-exam-evidence", "practice-case-tasks"]);
  for (let i = 0; i < 7; i++) {
    const day = rows[i];
    if (!day || day.date !== dates[i] || !Array.isArray(day.tasks) || day.tasks.length > 3) return null;
    const seen = new Set<string>();
    let minutes = 0;
    for (const task of day.tasks) {
      if (!task || !ids.has(task.id) || seen.has(task.id) || !actions.has(task.action) ||
          !Number.isFinite(task.weight) || task.weight <= 0 || !Number.isFinite(task.priority) || task.priority < 0 ||
          !Number.isInteger(task.minutes) || task.minutes < 15 || task.minutes % 5 !== 0 || typeof task.done !== "boolean") return null;
      seen.add(task.id);
      minutes += task.minutes;
    }
    if (minutes !== 0 && !DAILY_STUDY_MINUTES.some(value => value === minutes)) return null;
  }
  return rows;
}

export type ExamPlanEvidence = {
  id: string; weight: number; total: number; answered: number; wrong: number; unanswered: number;
  lostPerAttempt: number; caseTotal: number; caseAnswered: number; caseCorrect: number;
};
/** Keep the two scoring scales separate. MCQ loss drives the plan when present;
 * case-task losses drive a separate fallback only when MCQ losses are zero. */
export function createExamReviewTasks(rows: readonly ExamPlanEvidence[], attempts: number): DailyStudyTask[] {
  if (!Number.isInteger(attempts) || attempts < 1 || attempts > 3) return [];
  const hasMcqLoss = rows.some(row => row.lostPerAttempt > 0);
  return rows.map(row => {
    const caseLoss = row.caseTotal - row.caseCorrect;
    const action: StudyPriority = hasMcqLoss && row.lostPerAttempt > 0
      ? row.answered < 10 ? "collect-exam-evidence" : row.wrong > 0 ? "review-exam-errors" : "review-exam-completion"
      : !hasMcqLoss && caseLoss > 0 ? "practice-case-tasks"
      : row.answered < 10 ? "collect-exam-evidence" : "maintain";
    return {id:row.id,weight:row.weight,priority:hasMcqLoss ? row.lostPerAttempt : caseLoss/attempts,action};
  });
}
