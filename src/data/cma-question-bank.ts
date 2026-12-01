import { CMA_PRE_SOURCE_QUESTIONS, CMA_POST_SOURCE_QUESTIONS, type CmaLocalQuestion } from "@/data/cma-question-bank-supplemental";
import { CMA_MORE_QUESTIONS_1_2 } from "@/data/cma-questions-units-1-2";
import { CMA_MORE_QUESTIONS_3_4 } from "@/data/cma-questions-units-3-4";
import { CMA_MORE_QUESTIONS_5_6 } from "@/data/cma-questions-units-5-6";
import { CMA_QUESTIONS_UNIT_7 } from "@/data/cma-questions-unit-7";
import { CMA_QUESTIONS_UNIT_8 } from "@/data/cma-questions-unit-8";
import { CMA_QUESTIONS_UNIT_9 } from "@/data/cma-questions-unit-9";
import { CMA_QUESTIONS_UNIT_10 } from "@/data/cma-questions-unit-10";
import { CMA_QUESTIONS_UNIT_11 } from "@/data/cma-questions-unit-11";
import { CMA_QUESTIONS_UNIT_12 } from "@/data/cma-questions-unit-12";
import { CMA_QUESTIONS_UNIT_13 } from "@/data/cma-questions-unit-13";
import { CMA_QUESTIONS_UNIT_14 } from "@/data/cma-questions-unit-14";
import { CMA_QUESTIONS_UNITS_15_20 } from "@/data/cma-questions-units-15-20";
import { CMA_PART2_QUESTIONS_1_7 } from "@/data/cma-part2-questions-1-7";
import { CMA_PART2_PRACTICE_1_7 } from "@/data/cma-part2-practice-1-7";
import { CMA_PART2_QUESTIONS_8_15 } from "@/data/cma-part2-questions-8-15";
import { CMA_PART2_PRACTICE_8_15 } from "@/data/cma-part2-practice-8-15";
import { CMA_PART2_2019_OUTLINE_ORIGINAL_QUESTIONS } from "@/data/cma-part2-2019-outline-original";
import { CMA_PART2_2026_INDEPENDENT_QUESTIONS } from "@/data/cma-part2-2026-independent-practice";
import { CMA_ICMA_2024_PART2_QUESTIONS } from "@/data/cma-icma-2024-part2";
import { CMA_QUESTIONS_MCQ_VOL_1 } from "@/data/cma-questions-mcq-vol-1";
import { CMA_GLEIM_2025_VOL1_QUESTIONS } from "@/data/cma-questions-gleim-2025-vol1";
import { CMA_GLEIM_2025_VOL2_QUESTIONS } from "@/data/cma-questions-gleim-2025-vol2";

export type { CmaLocalQuestion } from "@/data/cma-question-bank-supplemental";

/** Compatibility aggregate: preserve the source order for whole-bank consumers. */
export const CMA_LOCAL_QUESTIONS: CmaLocalQuestion[] = [
  ...CMA_PRE_SOURCE_QUESTIONS,
  ...CMA_MORE_QUESTIONS_1_2,
  ...CMA_MORE_QUESTIONS_3_4,
  ...CMA_MORE_QUESTIONS_5_6,
  ...CMA_QUESTIONS_UNIT_7,
  ...CMA_QUESTIONS_UNIT_8,
  ...CMA_QUESTIONS_UNIT_9,
  ...CMA_QUESTIONS_UNIT_10,
  ...CMA_QUESTIONS_UNIT_11,
  ...CMA_QUESTIONS_UNIT_12,
  ...CMA_QUESTIONS_UNIT_13,
  ...CMA_QUESTIONS_UNIT_14,
  ...CMA_QUESTIONS_UNITS_15_20,
  ...CMA_PART2_QUESTIONS_1_7,
  ...CMA_PART2_PRACTICE_1_7,
  ...CMA_PART2_QUESTIONS_8_15,
  ...CMA_PART2_PRACTICE_8_15,
  ...CMA_PART2_2019_OUTLINE_ORIGINAL_QUESTIONS,
  ...CMA_PART2_2026_INDEPENDENT_QUESTIONS,
  ...CMA_ICMA_2024_PART2_QUESTIONS,
  ...CMA_QUESTIONS_MCQ_VOL_1,
  ...CMA_GLEIM_2025_VOL1_QUESTIONS,
  ...CMA_GLEIM_2025_VOL2_QUESTIONS,
  ...CMA_POST_SOURCE_QUESTIONS,
];
