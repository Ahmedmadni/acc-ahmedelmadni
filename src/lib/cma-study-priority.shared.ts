export type StudyEvidence = { eligible: number; answered: number; firstCorrect: number; latestCorrect: number; needsReview: number };
export type StudyPriority = "no-bank" | "collect-evidence" | "review-mistakes" | "consolidate" | "maintain";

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
