import { isCmaScorableQuestion } from "./cma-source-review.shared";
export const MOCK_SIZES = [20, 50, 100] as const;
export type MockDomain = { id: string; weight: number };
export type MockQuestion = { id: string; topicId: string; answerIndex: number; choices: { en: string[]; ar: string[] }; sourceLayoutReview?: boolean };

export function mockQuotas(domains: readonly MockDomain[], count: number) {
  if (!MOCK_SIZES.some(size => size === count) || !domains.length ||
      new Set(domains.map(domain => domain.id)).size !== domains.length ||
      domains.some(domain => !Number.isFinite(domain.weight) || domain.weight <= 0)) return [];
  const weight = domains.reduce((sum, domain) => sum + domain.weight, 0);
  const rows = domains.map(domain => {
    const exact = count * domain.weight / weight;
    return { id: domain.id, count: Math.floor(exact), fraction: exact - Math.floor(exact) };
  });
  const order = [...rows].sort((a, b) => b.fraction - a.fraction);
  const missing = count - rows.reduce((sum, row) => sum + row.count, 0);
  for (let i = 0; i < missing; i++) order[i].count++;
  return rows.map(({ id, count }) => ({ id, count }));
}
function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.max(0, Math.floor(random() * (i + 1))));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
/** No substitution across domains; a shortage is visible rather than silently changing the blueprint. */
export function buildMockDeck<T extends MockQuestion>(questions: readonly T[], topicDomains: ReadonlyMap<string, string>, domains: readonly MockDomain[], count: number, random = Math.random) {
  const quotas = mockQuotas(domains, count);
  const pool = new Map<string, T[]>();
  const seen = new Set<string>();
  for (const question of questions) {
    if (!isCmaScorableQuestion(question) || seen.has(question.id) || !Number.isInteger(question.answerIndex) ||
        question.answerIndex < 0 || question.answerIndex >= question.choices.en.length ||
        question.choices.en.length < 2) continue;
    const domain = topicDomains.get(question.topicId);
    if (!domain || !quotas.some(row => row.id === domain)) continue;
    seen.add(question.id);
    const entries = pool.get(domain) ?? [];
    entries.push(question);
    pool.set(domain, entries);
  }
  const coverage = quotas.map(quota => ({ ...quota, available: pool.get(quota.id)?.length ?? 0 }));
  if (!quotas.length || coverage.some(row => row.available < row.count)) return { questions: [] as T[], coverage };
  return { questions: shuffle(coverage.flatMap(row => shuffle(pool.get(row.id) ?? [], random).slice(0, row.count)), random), coverage };
}
export function scoreMock<T extends MockQuestion>(questions: readonly T[], answers: Readonly<Record<string, number>>, topicDomains: ReadonlyMap<string, string>) {
  const domains = new Map<string, { total: number; answered: number; correct: number }>();
  let answered = 0, correct = 0, total = 0;
  for (const question of questions) {
    if (!isCmaScorableQuestion(question)) continue;
    total++;
    const id = topicDomains.get(question.topicId) ?? "unknown";
    const row = domains.get(id) ?? { total: 0, answered: 0, correct: 0 };
    row.total++;
    const answer = answers[question.id];
    if (Object.hasOwn(answers, question.id) && Number.isInteger(answer) && answer >= 0 && answer < question.choices.en.length) {
      answered++; row.answered++;
      if (answer === question.answerIndex) { correct++; row.correct++; }
    }
    domains.set(id, row);
  }
  return { total, answered, correct, unanswered: total - answered, domains: Array.from(domains, ([id, row]) => ({ id, ...row })) };
}
