import { isCmaScorableQuestion } from "./cma-source-review.shared";

export type PracticeQuestion = { id: string; answerIndex: number; sourceLayoutReview?: boolean; choices: { en: string[]; ar: string[] } };
export type PracticeRecord = { first: number; latest: number; attempts: number };
export type PracticeProgress = Record<string, PracticeRecord>;
export const CMA_PRACTICE_KEY = "cma-topic-practice-v1";

function validChoice(question: PracticeQuestion, choice: unknown): choice is number {
  return typeof choice === "number" && Number.isInteger(choice) && choice >= 0 && choice < question.choices.en.length;
}

export function readPracticeProgress(raw: string | null, questions: readonly PracticeQuestion[]): PracticeProgress {
  const source: unknown = raw ? JSON.parse(raw) : {};
  if (!source || typeof source !== "object" || Array.isArray(source)) return {};
  const result: PracticeProgress = {};
  const records = source as Record<string, unknown>;
  for (const question of questions) {
    if (!isCmaScorableQuestion(question) || !Object.hasOwn(records, question.id)) continue;
    const value = records[question.id] as Partial<PracticeRecord> | null;
    if (!value || !validChoice(question, value.first) || !validChoice(question, value.latest) ||
      typeof value.attempts !== "number" || !Number.isSafeInteger(value.attempts) || value.attempts < 1 ||
      (value.attempts === 1 && value.first !== value.latest)) continue;
    result[question.id] = { first: value.first, latest: value.latest, attempts: value.attempts };
  }
  return result;
}

export function recordPracticeAnswer(progress: PracticeProgress, question: PracticeQuestion, choice: number): PracticeProgress {
  if (!isCmaScorableQuestion(question) || !validChoice(question, choice)) return progress;
  const previous = progress[question.id];
  return { ...progress, [question.id]: { first: previous?.first ?? choice, latest: choice, attempts: Math.min(Number.MAX_SAFE_INTEGER, (previous?.attempts ?? 0) + 1) } };
}

export function summarizePracticeProgress(questions: readonly PracticeQuestion[], progress: PracticeProgress) {
  let eligible = 0, answered = 0, firstCorrect = 0, latestCorrect = 0, attempts = 0;
  for (const question of questions) {
    if (!isCmaScorableQuestion(question)) continue;
    eligible++;
    const record = progress[question.id];
    if (!record) continue;
    answered++;
    attempts += record.attempts;
    if (record.first === question.answerIndex) firstCorrect++;
    if (record.latest === question.answerIndex) latestCorrect++;
  }
  return { eligible, answered, firstCorrect, latestCorrect, attempts, needsReview: answered - latestCorrect };
}

/** Only currently incorrect scored answers; corrected answers leave the queue. */
export function listPracticeMistakes<T extends PracticeQuestion>(questions: readonly T[], progress: PracticeProgress): T[] {
  return questions.filter(question => {
    if (!isCmaScorableQuestion(question) || !Object.hasOwn(progress, question.id)) return false;
    const record = progress[question.id];
    return validChoice(question, record?.latest) && record.latest !== question.answerIndex;
  }).sort((a, b) => progress[b.id].attempts - progress[a.id].attempts);
}
