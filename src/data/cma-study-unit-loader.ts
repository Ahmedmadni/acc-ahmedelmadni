import { CMA_PRE_SOURCE_QUESTIONS, CMA_POST_SOURCE_QUESTIONS, type CmaLocalQuestion } from "@/data/cma-question-bank-supplemental";
import { loadGleimUnit } from "@/data/cma-gleim-unit-loader";
import type { CmaStudyUnit } from "@/data/cma-topics";

/** Complete unit pool in legacy order, including original and sample questions.
 * Never return a partial pool when the publisher source fails to load. */
export async function loadCmaStudyUnit(unit: CmaStudyUnit): Promise<readonly CmaLocalQuestion[]> {
  if (typeof unit === "number") {
    if (!Number.isInteger(unit) || unit < 1 || unit > 20) throw Error("Unknown CMA study unit");
  } else if (!/^p2-(?:[1-9]|1[0-5])$/.test(unit)) {
    throw Error("Unknown CMA study unit");
  }
  const source = typeof unit === "number" ? await loadGleimUnit(unit) : [];
  return [
    ...CMA_PRE_SOURCE_QUESTIONS.filter(question => question.studyUnit === unit),
    ...source,
    ...CMA_POST_SOURCE_QUESTIONS.filter(question => question.studyUnit === unit),
  ];
}
