import {test} from "node:test";
import assert from "node:assert/strict";
import {paper17} from "../../src/data/dipifr-mock-paper-17.ts";
import {paper17Solutions} from "../../src/data/dipifr-mock-solution-17.ts";

const sum=xs=>xs.reduce((a,b)=>a+b,0);
const round=(v,places=2)=>Number(v.toFixed(places));
const parse=s=>Number(s.replaceAll(",","").replace("–","0").replace(/\((.*)\)/,"-$1"));
function verifyShown(partId, values){
  const key=paper17Solutions.flatMap(q=>q.parts).find(p=>p.partId===partId);
  for(const lang of ["ar","en"]){
    const content=key.show.map(s=>s[lang]).join(" ");
    for(const value of values) assert.ok(content.includes(value),partId+" "+lang+" missing "+value);
  }
}
test("17: complete four questions, independent marking points and scope",()=>{
  assert.equal(paper17.durationMinutes,195);
  assert.equal(paper17.questions.length,4);
  assert.equal(paper17.questions[0].exhibits.length,5);
  assert.equal(paper17.questions[0].parts.length,1);
  const ids=new Set();
  for(const q of paper17.questions){
    assert.equal(sum(q.parts.map(p=>p.marks)),25);
    const solution=paper17Solutions.find(s=>s.questionId===q.id);
    for(const p of q.parts){
      const key=solution.parts.find(s=>s.partId===p.id);
      assert.equal(sum(key.marking.map(k=>k.marks)),p.marks);
      for(const element of [...key.show,...key.explain,...key.traps,...key.marking.map(k=>k.text)]){
        assert.ok(element.ar && element.en);
      }
      for(const mark of key.marking){assert.ok(!ids.has(mark.id));ids.add(mark.id);}
    }
  }
  assert.equal(sum(paper17.questions.flatMap(q=>q.parts).map(p=>p.marks)),100);
});
test("17 Q1: independent consolidation using draft input table; result and attribution close",()=>{
  const rows=paper17.questions[0].exhibits[1].table.rows;
  const p=rows.map(row=>parse(row[1])), s=rows.map(row=>parse(row[2]));
  assert.equal(sum(p.slice(0,-1)),p.at(-1));assert.equal(sum(s.slice(0,-1)),s.at(-1));
  const [r,c,d,a,_,f,t]=[s[0]/2,s[1]/2,s[2]/2,-900/2-160,0,s[5]/2,s[6]/2];
  const post=sum([r,c,d,a,f,t]);assert.equal(post,750);
  const uplift=120, depreciation=320/4/2, qualifying=72, internalInterest=90, service=160;
  const adjusted=post-uplift-depreciation,nci=adjusted*.20;
  const revenue=p[0]+r-service,cost=p[1]+c-uplift,gross=revenue+cost;
  const dist=p[2]+d,admin=p[3]+a+service-depreciation,op=gross+dist+admin;
  const investing=p[4]-internalInterest,preFinance=op+investing,finance=p[5]+f+qualifying;
  const preTax=preFinance+finance,tax=p[6]+t,profit=preTax+tax,owners=profit-nci;
  assert.equal(profit,p.at(-1)+adjusted-internalInterest+qualifying);
  assert.equal(profit,4462);assert.equal(nci,118);assert.equal(owners,4344);
  assert.equal(profit-owners-nci,0);
  assert.equal(-internalInterest+qualifying,-18);
  const answer=paper17Solutions[0].parts[0].tables[0];
  assert.deepEqual(answer.rows.map(row=>parse(row[1].en)),[revenue,cost,gross,dist,admin,op,investing,preFinance,finance,preTax,tax,profit,owners,nci]);
  assert.deepEqual(answer.rows.map(row=>parse(row[1].ar)),[revenue,cost,gross,dist,admin,op,investing,preFinance,finance,preTax,tax,profit,owners,nci]);
});
test("17 Q2: single-transaction deferred tax and three-year group share award",()=>{
  const dtl0=480*.25,dta0=480*.25,asset=480-80,liability=480+24-84;
  const dtl1=asset*.25,dta1=liability*.25;
  assert.deepEqual([dtl0,dta0,asset,liability,dtl1,dta1,dtl0-dtl1,dta0-dta1,dta1-dtl1],[120,120,400,420,100,105,20,15,5]);
  verifyShown("q2a",["120","400","420","100","105"]);
  const cum=[135,126,120].map((e,i)=>e*200*6*(i+1)/3);
  const annual=cum.map((v,i)=>v-(i?cum[i-1]:0));
  assert.deepEqual(cum,[54000,100800,144000]);assert.deepEqual(annual,[54000,46800,43200]);
  assert.equal(sum(annual),120*200*6);
  verifyShown("q2b",["54,000","100,800","46,800","144,000","43,200","24,000"]);
});
test("17 Q3: independent finance-sublease and head-lease schedules with exact displayed four-decimal rows",()=>{
  const ni=110*3.54595, loss=420-ni, interest=ni*.05, closing=ni+interest-110;
  const head=410+410*.06-108;
  assert.deepEqual([round(ni,4),round(loss,4),round(interest,4),round(closing,4),round(head),round(-loss+interest-24.60,4)],[390.0545,29.9455,19.5027,299.5572,326.60,-35.0428]);
  assert.equal(round(390.0545+19.5027-110,4),299.5572);
  verifyShown("q3a",["390.0545","29.9455","19.5027","299.5572","299.56","326.60","35.0428"]);
  const lease=100*3.46511, rise=lease-180, rou=160+rise,int2=lease*.06,close=lease+int2-100,dep=rou/4;
  assert.deepEqual([round(lease),round(rise),round(rou),round(int2),round(close),round(dep),round(rou-dep)],[346.51,166.51,326.51,20.79,267.30,81.63,244.88]);
  verifyShown("q3b",["346.511","166.511","326.511","20.79066","267.30166","81.62775","244.88325"]);
  assert.equal(2*8000,16000);
  verifyShown("q3c",["16,000"]);
});
test("17 Q4: below-market funding, comparative EPS and orderly share price",()=>{
  const loan=600*.88900,grant=600-loan,interest=loan*.04,loanEnd=loan+interest,grantIncome=grant/5;
  assert.deepEqual([round(loan),round(grant),round(interest),round(loanEnd),round(grantIncome),round(grant-grantIncome),round(600/5+interest-grantIncome)],[533.40,66.60,21.34,554.74,13.32,53.28,128.02]);
  verifyShown("q4a",["533.40","66.60","21.34","554.74","13.32","53.28","128.02"]);
  const base=2000000*1.25,wavg=base+500000*3/12;
  assert.deepEqual([wavg,630000/wavg,450000/base],[2625000,.24,.18]);
  verifyShown("q4b",["2,625,000","24","18","33⅓"]);
  const fair=60000*(12.40+12.60)/2,proposed=60000*(11.90-.10);
  assert.deepEqual([fair,proposed,fair-proposed],[750000,708000,42000]);
  verifyShown("q4c",["750,000","708,000","42,000"]);
});
