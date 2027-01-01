import { isCmaScorableQuestion } from "./cma-source-review.shared";

export const MOCK_STORAGE_KEY = "cma-timed-mock-v1";
export const MOCK_HISTORY_LIMIT = 30;
export const MOCK_MS_PER_QUESTION = 108000;
export type MockPart = "part-1" | "part-2";
export type MockSession = {
  part: MockPart; ids: string[]; startedAt: number; deadline: number; answers: Record<string, number>;
  flags: string[]; index: number; finishedAt: number | null;
};
export type MockDomainResult = { id: string; total: number; answered: number; correct: number };
export type MockHistoryResult = {
  part: MockPart; startedAt: number; finishedAt: number; total: number; answered: number; correct: number; domains: MockDomainResult[];
};
export type MockState = { session: MockSession | null; history: MockHistoryResult[] };
type Question = { id: string; topicId: string; answerIndex: number; choices: { en: string[] }; sourceLayoutReview?: boolean };
type Domain = { id: string; part: MockPart; weight: number };

const isPart = (part: unknown): part is MockPart => part === "part-1" || part === "part-2";
const isSize = (n: unknown): n is number => n === 20 || n === 50 || n === 100;
const isTimestamp = (n: unknown): n is number => typeof n === "number" && Number.isSafeInteger(n) && n > 0 && n <= 8.64e15;
const isCount = (n: unknown, limit: number): n is number => typeof n === "number" && Number.isInteger(n) && n >= 0 && n <= limit;
const isObject = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);
function eligible(q: Question) {
  return isCmaScorableQuestion(q) && q.choices.en.length >= 2 && Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex < q.choices.en.length;
}
function validChoice(q: Question, answer: unknown): answer is number {
  return isCount(answer, q.choices.en.length - 1);
}

/** Restore only IDs and choices, using the currently eligible bank. No question text or keys are stored. */
export function readMockState(raw: string | null, questions: readonly Question[], topicDomains: ReadonlyMap<string, string>, domains: readonly Domain[]): MockState {
  const data = raw ? JSON.parse(raw) : null;
  const history: MockHistoryResult[] = [];
  if (Array.isArray(data?.history)) for (const row of data.history.slice(0, MOCK_HISTORY_LIMIT)) {
    if (!row || !isPart(row.part) || !isSize(row.total) || !isTimestamp(row.startedAt) || !isTimestamp(row.finishedAt) ||
        row.finishedAt < row.startedAt || row.finishedAt > row.startedAt + row.total * MOCK_MS_PER_QUESTION ||
        !isCount(row.answered, row.total) || !isCount(row.correct, row.answered) || !Array.isArray(row.domains)) continue;
    const allowed = new Set(domains.filter(domain => domain.part === row.part).map(domain => domain.id));
    const seen = new Set<string>();
    const breakdown: MockDomainResult[] = [];
    for (const item of row.domains) {
      if (!item || !allowed.has(item.id) || seen.has(item.id) || !isCount(item.total, row.total) || item.total === 0 ||
          !isCount(item.answered, item.total) || !isCount(item.correct, item.answered)) break;
      seen.add(item.id);
      breakdown.push({ id: item.id, total: item.total, answered: item.answered, correct: item.correct });
    }
    if (breakdown.length !== row.domains.length || breakdown.reduce((sum, item) => sum + item.total, 0) !== row.total ||
        breakdown.reduce((sum, item) => sum + item.answered, 0) !== row.answered ||
        breakdown.reduce((sum, item) => sum + item.correct, 0) !== row.correct) continue;
    history.push({ part: row.part, startedAt: row.startedAt, finishedAt: row.finishedAt, total: row.total, answered: row.answered, correct: row.correct, domains: breakdown });
  }
  const invalid: MockState = { session: null, history };
  const s = data?.session;
  if (!s || !isPart(s.part) || !Array.isArray(s.ids) || !isSize(s.ids.length) || new Set(s.ids).size !== s.ids.length ||
      !isTimestamp(s.startedAt) || !isTimestamp(s.deadline) || s.deadline !== s.startedAt + s.ids.length * MOCK_MS_PER_QUESTION ||
      !isCount(s.index, s.ids.length - 1) || !isObject(s.answers) || !Array.isArray(s.flags) ||
      new Set(s.flags).size !== s.flags.length || (s.finishedAt !== null && (!isTimestamp(s.finishedAt) || s.finishedAt < s.startedAt || s.finishedAt > s.deadline))) return invalid;
  const byId = new Map(questions.filter(eligible).map(question => [question.id, question]));
  const allowed = new Set(domains.filter(domain => domain.part === s.part).map(domain => domain.id));
  const ids: string[] = [];
  const answers: Record<string, number> = {};
  for (const id of s.ids) {
    if (typeof id !== "string") return invalid;
    const question = byId.get(id);
    if (!question || !allowed.has(topicDomains.get(question.topicId) ?? "")) return invalid;
    ids.push(id);
    if (Object.hasOwn(s.answers, id)) {
      if (!validChoice(question, s.answers[id])) return invalid;
      answers[id] = s.answers[id];
    }
  }
  if (Object.keys(s.answers).length !== Object.keys(answers).length || s.flags.some((id: unknown) => typeof id !== "string" || !ids.includes(id))) return invalid;
  return { session: { part: s.part, ids, startedAt: s.startedAt, deadline: s.deadline, answers, flags: [...s.flags], index: s.index, finishedAt: s.finishedAt }, history };
}

/** Completion and its immutable result are persisted together. A repeated submission is a no-op. */
export function finishMockState(state: MockState, questions: readonly Question[], topicDomains: ReadonlyMap<string, string>, now: number): MockState {
  const session = state.session;
  if (!session || session.finishedAt !== null || !isTimestamp(now)) return state;
  const byId = new Map(questions.filter(eligible).map(question => [question.id, question]));
  const breakdown = new Map<string, MockDomainResult>();
  let answered = 0, correct = 0;
  for (const id of session.ids) {
    const question = byId.get(id);
    const domain = question && topicDomains.get(question.topicId);
    if (!question || !domain) return state;
    const row = breakdown.get(domain) ?? { id: domain, total: 0, answered: 0, correct: 0 };
    row.total++;
    if (Object.hasOwn(session.answers, id) && validChoice(question, session.answers[id])) {
      row.answered++; answered++;
      if (session.answers[id] === question.answerIndex) { row.correct++; correct++; }
    }
    breakdown.set(domain, row);
  }
  const finishedAt = Math.max(session.startedAt, Math.min(now, session.deadline));
  const result = { part: session.part, startedAt: session.startedAt, finishedAt, total: session.ids.length, answered, correct, domains: Array.from(breakdown.values()) };
  return { session: { ...session, finishedAt }, history: [result, ...state.history].slice(0, MOCK_HISTORY_LIMIT) };
}

export function expireMockState(state: MockState, questions: readonly Question[], topicDomains: ReadonlyMap<string, string>, now: number): MockState {
  return state.session && state.session.finishedAt === null && now >= state.session.deadline ? finishMockState(state, questions, topicDomains, now) : state;
}
