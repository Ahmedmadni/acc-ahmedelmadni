import { CMA_LOCAL_QUESTIONS } from "@/data/cma-question-bank";
import { CMA_DOMAINS,CMA_TOPICS,type CmaPart } from "@/data/cma-topics";
import { indexMockPool,mockPoolCoverage } from "@/lib/cma-mock-exam.shared";

const topicDomains=new Map(CMA_TOPICS.map(topic=>[topic.id,topic.domain]));
type Pool=ReturnType<typeof indexMockPool<(typeof CMA_LOCAL_QUESTIONS)[number]>>;
const pools=new Map<CmaPart,Pool>();
/** The published bank is immutable during a page lifetime. Reuse one pool per part. */
export function bankMockCoverage(part:CmaPart,count:number){
  const domains=CMA_DOMAINS.filter(domain=>domain.part===part);
  let pool=pools.get(part);
  if(!pool){pool=indexMockPool(CMA_LOCAL_QUESTIONS,topicDomains,domains.map(domain=>domain.id));pools.set(part,pool);}
  return mockPoolCoverage(pool,domains,count);
}
