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
