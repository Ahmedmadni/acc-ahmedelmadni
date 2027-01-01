import { CMA_TOPICS, type CmaStudyUnit } from "@/data/cma-topics";
import type { CmaLocalQuestion } from "@/data/cma-question-bank";
import { hasCompleteArabic, assertGleimSourceRecords, type GleimRawRecord } from "@/data/cma-gleim-source.shared";

const topics = new Map(CMA_TOPICS.map((topic) => [topic.id, topic]));
const pendingUnit1SourceReviews = new Set(["1.4.23","1.5.16","1.5.17","1.5.39","1.5.41","1.5.54","1.5.59","1.5.64","1.5.65","1.5.66","1.6.6","1.6.9","1.6.13","1.6.19","1.6.29","2.1.1","2.1.3","2.1.6","2.2.1","2.2.3","2.2.10","2.3.4","2.3.8","2.3.33","2.4.4","2.4.9","2.4.12","2.4.32","3.1.3","3.1.7","3.2.17","3.3.8","3.3.15","3.3.16","3.3.17","3.4.1","3.4.11","3.4.41","3.4.42","3.4.43","3.5.13","3.5.15","3.5.18","3.5.19","4.1.3","4.1.8","4.1.20","4.2.2","4.2.5","4.2.9","4.2.14","4.2.16","4.2.17","4.2.21","4.3.2","4.3.5","4.3.6","4.4.6","4.4.7","5.1.5","5.1.7","5.1.12","5.1.15","5.1.18","5.1.19","5.2.24","5.2.25","5.2.27","5.3.12","5.3.18","5.3.20","6.1.8","6.3.1","6.3.4","6.4.1","6.4.7","6.4.10","7.1.9","7.2.9","7.2.14","7.2.25","7.2.28","7.3.1","7.3.5","7.4.9","7.4.14","7.4.37","7.4.38","7.4.42","7.4.49","7.4.54","7.4.57","7.4.58","8.1.2","8.1.3","8.1.7","8.1.12","8.1.13","8.2.6","8.2.11","8.3.1","8.3.2","8.3.15","8.3.16","8.3.18","8.3.22","8.3.23","8.3.32","8.4.9","8.4.12","9.1.1","9.1.2","9.1.3","9.1.4","9.1.5","9.1.7","9.1.8","9.1.24","9.1.30","9.1.39","9.1.40","9.1.41","9.1.42","9.1.43","9.2.10","9.2.23","9.2.24","9.2.34","9.3.1","9.3.3","9.3.4","9.3.5","9.3.6","9.3.7","9.3.21","9.3.27","9.3.28","9.3.30","9.3.31","9.3.32","9.3.33","10.1.11","10.2.2","10.2.10","10.3.4","10.3.9"]);

/** Source-language items retain their English text while Arabic translation is reviewed. */
export function mapGleimVolume1(records: readonly GleimRawRecord[]): CmaLocalQuestion[] {
assertGleimSourceRecords(records);
return records.map((item) => {
  const topic = topics.get(item.topicId);
  const ar = hasCompleteArabic(item);
  if (!topic || topic.studyUnit !== item.unit)
    throw new Error(`Invalid Gleim 2025 question: SU ${item.unit}.${item.section} Q${item.number}`);
  return {
    id: `cma-gleim-2025-vol1-su${item.unit}-s${item.section}-q${String(item.number).padStart(3, "0")}`,
    track: "CMA",
    studyUnit: item.unit as CmaStudyUnit,
    topicId: item.topicId,
    topic: topic.titleEn,
    examDomain: `Part 1 — Study Unit ${item.unit}`,
    difficulty: "intermediate",
    reference: `Gleim CMA Part 1, 2025 MCQ Bank Vol. 1, SU ${item.unit} §${item.section}, Q${item.number}, p. ${item.page}`,
    question: { ar: ar ? item.stemAr! : item.stem, en: item.stem },
    choices: { ar: ar ? item.choicesAr! : item.choices, en: item.choices },
    answerIndex: item.answerIndex,
    explanation: { ar: ar ? item.explanationAr! : item.explanation, en: item.explanation },
    sourceLanguage: ar ? undefined : "en",
    sourceArabicStatus: ar ? "draft" : undefined,
    sourcePage: item.page,
    answerStatus: item.answerStatus === "inferred" ? "inferred" : "source",
    sourceTextStatus: item.sourceTextStatus,
    sourceLayoutReview: item.sourceTextStatus === "table-reflowed" || item.sourceTextStatus === "reconstructed" || item.answerStatus === "inferred" || pendingUnit1SourceReviews.has(`${item.unit}.${item.section}.${item.number}`) || undefined,
  };
});
}
