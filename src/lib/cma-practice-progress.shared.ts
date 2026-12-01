import { isCmaScorableQuestion } from "./cma-source-review.shared";

export type PracticeQuestion = { id: string; answerIndex: number; sourceLayoutReview?: boolean; choices: { en: string[]; ar: string[] } };
export type PracticeRecord = { first: number; latest: number; attempts: number };
export type PracticeProgress = Record<string, PracticeRecord>;
export const CMA_PRACTICE_KEY = "cma-topic-practice-v1";

function validChoice(question: PracticeQuestion, choice: unknown): choice is number {
  return typeof choice === "number" && Number.isInteger(choice) && choice >= 0 && choice < question.choices.en.length;
}

/** Only scored question IDs and English choice counts are needed to validate saved attempts. */
export type PracticeValidationRow = readonly [id: string, choiceCount: number];

export function practiceValidationIndex(questions: readonly PracticeQuestion[]): PracticeValidationRow[] {
  return questions.filter(isCmaScorableQuestion).map(question => [question.id, question.choices.en.length]);
}

export function readPracticeProgressFromIndex(raw: string | null, index: readonly PracticeValidationRow[]): PracticeProgress {
  const source: unknown = raw ? JSON.parse(raw) : {};
  if (!source || typeof source !== "object" || Array.isArray(source)) return {};
  const result: PracticeProgress = {};
  const records = source as Record<string, unknown>;
  for (const [id, choiceCount] of index) {
    if (!Object.hasOwn(records, id)) continue;
    const value = records[id] as Partial<PracticeRecord> | null;
    const valid = (choice: unknown): choice is number => typeof choice === "number" && Number.isInteger(choice) && choice >= 0 && choice < choiceCount;
    if (!value || !valid(value.first) || !valid(value.latest) ||
      typeof value.attempts !== "number" || !Number.isSafeInteger(value.attempts) || value.attempts < 1 ||
      (value.attempts === 1 && value.first !== value.latest)) continue;
    result[id] = { first: value.first, latest: value.latest, attempts: value.attempts };
  }
  return result;
}

export function readPracticeProgress(raw: string | null, questions: readonly PracticeQuestion[]): PracticeProgress {
  return readPracticeProgressFromIndex(raw, practiceValidationIndex(questions));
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

export const CMA_PERSONALIZED_KEY = "cma-personalized-session-v1";
export const CMA_PERSONALIZED_HISTORY_LIMIT = 30;
export type PersonalizedSession = {
  ids: string[];
  answers: Record<string, number>;
  index: number;
  complete: boolean;
};
export type PersonalizedResult = { finishedAt: number; total: number; correct: number };
export type PersonalizedState = { session: PersonalizedSession | null; history: PersonalizedResult[] };

/** Restore IDs and answers, never copied publisher content; reject stale or inconsistent decks. */
export function readPersonalizedState(raw: string | null, questions: readonly PracticeQuestion[]): PersonalizedState {
  const value = raw ? JSON.parse(raw) : null;
  const history: PersonalizedResult[] = [];
  if (Array.isArray(value?.history)) {
    for (const row of value.history.slice(0, CMA_PERSONALIZED_HISTORY_LIMIT)) {
      if (row && Number.isSafeInteger(row.finishedAt) && row.finishedAt > 0 && row.finishedAt <= 8.64e15 &&
          Number.isInteger(row.total) && row.total >= 1 && row.total <= 20 &&
          Number.isInteger(row.correct) && row.correct >= 0 && row.correct <= row.total) {
        history.push({ finishedAt: row.finishedAt, total: row.total, correct: row.correct });
      }
    }
  }
  const invalid = { session: null, history };
  const session = value?.session;
  if (!session || !Array.isArray(session.ids) || session.ids.length < 1 || session.ids.length > 20 ||
      new Set(session.ids).size !== session.ids.length || !Number.isInteger(session.index) ||
      session.index < 0 || session.index >= session.ids.length || typeof session.complete !== "boolean" ||
      !session.answers || typeof session.answers !== "object" || Array.isArray(session.answers)) return invalid;
  const byId = new Map(questions.filter(isCmaScorableQuestion).map(q => [q.id, q]));
  const ids: string[] = [];
  const answers: Record<string, number> = {};
  for (let i = 0; i < session.ids.length; i++) {
    const id = session.ids[i];
    if (typeof id !== "string") return invalid;
    const question = byId.get(id);
    if (!question) return invalid;
    ids.push(id);
    const hasAnswer = Object.hasOwn(session.answers, id);
    if (i < session.index && !hasAnswer || i > session.index && hasAnswer) return invalid;
    if (hasAnswer) {
      const choice = session.answers[id];
      if (!validChoice(question, choice)) return invalid;
      answers[id] = choice;
    }
  }
  if (Object.keys(session.answers).length !== Object.keys(answers).length) return invalid;
  if (session.complete && (session.index !== ids.length - 1 || Object.keys(answers).length !== ids.length)) return invalid;
  return { session: { ids, answers, index: session.index, complete: session.complete }, history };
}

export function finishPersonalizedSession(state: PersonalizedState, questions: readonly PracticeQuestion[], finishedAt: number): PersonalizedState {
  const session = state.session;
  if (!session || session.complete || session.index !== session.ids.length - 1 ||
      session.ids.some(id => !Object.hasOwn(session.answers, id))) return state;
  const byId = new Map(questions.filter(isCmaScorableQuestion).map(q => [q.id, q]));
  if (session.ids.some(id => !byId.has(id) || !validChoice(byId.get(id)!, session.answers[id]))) return state;
  const result = { finishedAt, total: session.ids.length, correct: session.ids.filter(id => session.answers[id] === byId.get(id)?.answerIndex).length };
  return { session: { ...session, complete: true }, history: [result, ...state.history].slice(0, CMA_PERSONALIZED_HISTORY_LIMIT) };
}

/** Compare observed practice results, not estimated mastery or official exam scores. */
export function summarizePersonalizedHistory(history: readonly PersonalizedResult[]) {
  const chronological = [...history].sort((a, b) => a.finishedAt - b.finishedAt);
  const total = chronological.reduce((sum, row) => sum + row.total, 0);
  const correct = chronological.reduce((sum, row) => sum + row.correct, 0);
  const points = chronological.map(row => ({ ...row, percent: 100 * row.correct / row.total }));
  const latest = points[points.length - 1];
  const previous = points[points.length - 2];
  return {
    sessions: points.length, total, correct,
    weightedAccuracy: total ? 100 * correct / total : null,
    latestChange: latest && previous ? latest.percent - previous.percent : null,
    points,
  };
}
