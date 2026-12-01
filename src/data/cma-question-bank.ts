import { CMA_PRE_SOURCE_QUESTIONS, CMA_POST_SOURCE_QUESTIONS, type CmaLocalQuestion } from "@/data/cma-question-bank-supplemental";
import { CMA_GLEIM_2025_VOL1_QUESTIONS } from "@/data/cma-questions-gleim-2025-vol1";
import { CMA_GLEIM_2025_VOL2_QUESTIONS } from "@/data/cma-questions-gleim-2025-vol2";

export type { CmaLocalQuestion } from "@/data/cma-question-bank-supplemental";

/** Compatibility aggregate: retain the exact original order for whole-bank consumers. */
export const CMA_LOCAL_QUESTIONS: CmaLocalQuestion[] = [
  ...CMA_PRE_SOURCE_QUESTIONS,
  ...CMA_GLEIM_2025_VOL1_QUESTIONS,
  ...CMA_GLEIM_2025_VOL2_QUESTIONS,
  ...CMA_POST_SOURCE_QUESTIONS,
];
