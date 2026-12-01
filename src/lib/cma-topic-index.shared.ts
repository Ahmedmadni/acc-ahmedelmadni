/** Index immutable study-bank records once while retaining their source order. */
export function indexCmaQuestionsByTopic<T extends { topicId: string }>(questions: readonly T[]): Map<string, T[]> {
  const index = new Map<string, T[]>();
  for (const question of questions) {
    const existing = index.get(question.topicId);
    if (existing) existing.push(question);
    else index.set(question.topicId, [question]);
  }
  return index;
}

/** Group the bank in one pass, preserving the original order within each domain. */
export function indexCmaQuestionsByDomain<T extends {topicId:string},D extends string>(questions:readonly T[],domainByTopic:ReadonlyMap<string,D>):Map<D,T[]>{
  const index=new Map<D,T[]>();
  for(const question of questions){
    const domain=domainByTopic.get(question.topicId);
    if(domain===undefined)continue;
    const rows=index.get(domain);
    if(rows)rows.push(question);
    else index.set(domain,[question]);
  }
  return index;
}
