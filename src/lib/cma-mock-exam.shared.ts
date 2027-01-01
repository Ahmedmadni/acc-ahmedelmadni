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
/** Preserve source order and the first eligible occurrence of each question ID.
 * Build once for a fixed set of domains, independently of the requested exam size. */
export function indexMockPool<T extends MockQuestion>(questions: readonly T[], topicDomains: ReadonlyMap<string,string>, domainIds: readonly string[]) {
  const allowed=new Set(domainIds);
  const pool=new Map<string,T[]>();
  const seen=new Set<string>();
  for(const question of questions){
    if(!isCmaScorableQuestion(question)||seen.has(question.id)||!Number.isInteger(question.answerIndex)||
      question.answerIndex<0||question.answerIndex>=question.choices.en.length||question.choices.en.length<2)continue;
    const domain=topicDomains.get(question.topicId);
    if(!domain||!allowed.has(domain))continue;
    seen.add(question.id);
    const entries=pool.get(domain);
    if(entries)entries.push(question);
    else pool.set(domain,[question]);
  }
  return pool;
}
/** Coverage does not construct or shuffle a deck. */
export function mockPoolCoverage<T extends MockQuestion>(pool:ReadonlyMap<string,readonly T[]>,domains:readonly MockDomain[],count:number){
  const coverage=mockQuotas(domains,count).map(quota=>({...quota,available:pool.get(quota.id)?.length??0}));
  return {coverage,available:coverage.length>0&&coverage.every(row=>row.available>=row.count)};
}
/** No substitution across domains; a shortage is visible rather than silently changing the blueprint. */
export function buildMockDeck<T extends MockQuestion>(questions: readonly T[], topicDomains: ReadonlyMap<string, string>, domains: readonly MockDomain[], count: number, random = Math.random) {
  const quotas=mockQuotas(domains,count);
  const pool=indexMockPool(questions,topicDomains,quotas.map(row=>row.id));
  const {coverage,available}=mockPoolCoverage(pool,domains,count);
  if(!available)return {questions:[] as T[],coverage};
  return {questions:shuffle(coverage.flatMap(row=>shuffle(pool.get(row.id)??[],random).slice(0,row.count)),random),coverage};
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
