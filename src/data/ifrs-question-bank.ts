import { SEED_QUESTIONS, type ExamQuestion } from "@/lib/exam-bank";
import { IFRS_QUESTION_SEED } from "@/data/ifrs-quiz-seed";
import { IFRS_PHASE3_QUESTION_SEED } from "@/data/ifrs-quiz-phase3";
import { IFRS_COVERAGE_QUESTION_SEED } from "@/data/ifrs-quiz-coverage";
import { IFRS_DEPTH_A_QUESTION_SEED } from "@/data/ifrs-quiz-depth-a";
import { IFRS_DEPTH_B_QUESTION_SEED } from "@/data/ifrs-quiz-depth-b";
import { IFRS_DEPTH_C_QUESTION_SEED } from "@/data/ifrs-quiz-depth-c";
import { IFRS_BASELINE_EXTRA_QUESTION_SEED } from "@/data/ifrs-quiz-baseline-extra";
import { IFRS_PHASE4_DEPTH_QUESTION_SEED } from "@/data/ifrs-quiz-phase4-depth";
import { IFRS_PHASE4_BASELINE_QUESTION_SEED } from "@/data/ifrs-quiz-phase4-baseline";
import { IFRS_PHASE5_A_QUESTION_SEED } from "@/data/ifrs-quiz-phase5-a";
import { IFRS_PHASE5_B_QUESTION_SEED } from "@/data/ifrs-quiz-phase5-b";
import { IFRS_PHASE6_GUIDE_QUESTIONS } from "@/data/ifrs-quiz-phase6-guide-mastery";
import { IFRS_PHASE8_ENRICHMENT_QUESTIONS } from "@/data/ifrs-quiz-phase8-enrichment";
import { IFRS_PHASE9_APPLIED_QUESTIONS } from "@/data/ifrs-quiz-phase9-applied";
import { IFRS_REVIEWED_EXTRACT_QUESTIONS } from "@/data/ifrs-quiz-reviewed-extracts";
import { IFRS_REVIEWED_EXTENSION_QUESTIONS } from "@/data/ifrs-quiz-reviewed-extensions";
import { IFRSQUIZ_IMPORTED_QUESTIONS } from "@/data/ifrsquiz-imported-questions";
import { IFRS_ORIGINAL_ADDITIONAL_QUESTIONS } from "@/data/ifrs-original-practice-20261115";
import { IFRS_SBR_ORIGINAL_QUESTIONS } from "@/data/ifrs-sbr-original-questions";

import { detectIfrsStandardCode } from "@/lib/ifrs-standard-code";
export { detectIfrsStandardCode } from "@/lib/ifrs-standard-code";

const layers: ExamQuestion[][] = [
  SEED_QUESTIONS.filter((question) => question.track === "IFRS"),
  IFRS_QUESTION_SEED,
  IFRS_PHASE3_QUESTION_SEED,
  IFRS_COVERAGE_QUESTION_SEED,
  IFRS_DEPTH_A_QUESTION_SEED,
  IFRS_DEPTH_B_QUESTION_SEED,
  IFRS_DEPTH_C_QUESTION_SEED,
  IFRS_BASELINE_EXTRA_QUESTION_SEED,
  IFRS_PHASE4_DEPTH_QUESTION_SEED,
  IFRS_PHASE4_BASELINE_QUESTION_SEED,
  IFRS_PHASE5_A_QUESTION_SEED,
  IFRS_PHASE5_B_QUESTION_SEED,
  IFRS_PHASE6_GUIDE_QUESTIONS,
  IFRS_PHASE8_ENRICHMENT_QUESTIONS,
  IFRS_PHASE9_APPLIED_QUESTIONS,
  IFRS_REVIEWED_EXTRACT_QUESTIONS,
  IFRS_REVIEWED_EXTENSION_QUESTIONS,
  IFRSQUIZ_IMPORTED_QUESTIONS,
  IFRS_ORIGINAL_ADDITIONAL_QUESTIONS,
  IFRS_SBR_ORIGINAL_QUESTIONS,
];

/** Unmerged local items, retained so audits can detect IDs hidden by Map replacement. */
export const IFRS_LOCAL_QUESTION_SOURCE_ITEMS = layers.flat();

const byId = new Map<string, ExamQuestion>();
for (const question of IFRS_LOCAL_QUESTION_SOURCE_ITEMS) byId.set(question.id, question);

export const IFRS_LOCAL_QUESTIONS = [...byId.values()];

export const IFRS_LOCAL_QUESTION_COUNTS = IFRS_LOCAL_QUESTIONS.reduce<Record<string, number>>(
  (counts, question) => {
    const code = detectIfrsStandardCode(question);
    if (code) counts[code] = (counts[code] ?? 0) + 1;
    return counts;
  },
  {},
);

export const IFRS_LOCAL_QUESTION_TOTAL = IFRS_LOCAL_QUESTIONS.length;

/** Standard buckets preserve source order and never mutate question records. */
const byStandard = new Map<string, ExamQuestion[]>();
for (const question of IFRS_LOCAL_QUESTIONS) {
  const code = detectIfrsStandardCode(question);
  if (!code) continue;
  const bucket = byStandard.get(code) ?? [];
  bucket.push(question);
  byStandard.set(code, bucket);
}
export function getIfrsStandardQuestions(code: string): readonly ExamQuestion[] {
  return byStandard.get(code) ?? [];
}
