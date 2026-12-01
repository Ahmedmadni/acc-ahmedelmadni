import { CMA_IMA_2020_SAMPLE_QUESTIONS } from "@/data/cma-ima-2020-sample-questions";
import type { CmaLocalQuestion } from "@/data/cma-question-bank-supplemental-inline";

export type { CmaLocalQuestion } from "@/data/cma-question-bank-supplemental-inline";
export { CMA_PRE_SOURCE_QUESTIONS } from "@/data/cma-question-bank-supplemental-inline";

export const CMA_POST_SOURCE_QUESTIONS: CmaLocalQuestion[] = [...CMA_IMA_2020_SAMPLE_QUESTIONS];
