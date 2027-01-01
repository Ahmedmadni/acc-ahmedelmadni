import assert from "node:assert/strict";
import test from "node:test";
const sum=(...values)=>values.reduce((a,v)=>a+v,0);

test("08 Q1: draft balances, fixed deferred purchase consideration, acquisition and closing SFP balance",()=>{
 assert.equal(sum(9600,2080,3200,2200,700),17780);
 assert.equal(sum(5000,1000,6080,3500,2200),17780);
 assert.equal(sum(4500,1400,1000,100),7000);
 assert.equal(sum(2000,1800,1700,1500),7000);
 const share=500*4,defer=Math.round(1210/(1.1**2)),unwind=defer*.1;
 assert.equal(share,2000);assert.equal(defer,1000);assert.equal(unwind,100);
 const cost=2000+share+defer;
 assert.equal(2080-80+share+defer,cost);
 const acqNet=2000+1400+600,nci=1100,gw=cost+nci-acqNet;
 assert.equal(acqNet,4000);assert.equal(gw,2100);
 const amort=600/5,post=1800-1400-amort;
 assert.equal(post,280);
 const re=6080-80-unwind+post*.75,nciEnd=nci+post*.25;
 assert.equal(re,6110);assert.equal(nciEnd,1170);
 const assets=sum(9600,4500,600-amort,gw,3200,1400,2200,1000,700,100);
 const equity=sum(5000,500,1000,1500,re,nciEnd);
 const liab=sum(3500,1700,2200,1500,defer,unwind);
 assert.equal(assets,25280);assert.equal(equity,15280);assert.equal(liab,10000);
 assert.equal(assets-equity-liab,0);
});
test("08 Q2: IFRS 2 counterparty choice and IAS 40 mixed use transfer",()=>{
 const eq=14-12,l1=90*100*15/2,e1=90*100*eq/2,l2=92*100*18,e2=92*100*eq;
 assert.equal(l1,67500);assert.equal(e1,9000);assert.equal(l1+e1,76500);
 assert.equal(l2,165600);assert.equal(e2,18400);assert.equal(l2-l1+e2-e1,107500);
 assert.equal((l1+e1)+(l2-l1+e2-e1),l2+e2);
 const op=480000-480000/24,transfer=510000-op;
 assert.equal(op,460000);assert.equal(transfer,50000);
 assert.equal(780000-720000,60000);assert.equal(1320000-780000-510000,30000);
});
test("08 Q3: individual impairment reversal and CGU caps",()=>{
 const orig=800000/8,loss=800000-2*orig-420000,pre=420000-420000/6;
 assert.equal(loss,180000);assert.equal(pre,350000);
 const closing=Math.min(575000,800000-3*orig);
 assert.equal(closing-pre,150000);assert.equal(closing/5,100000);
 const cguLoss=100000+600000+300000-810000;
 const plant=600000-(cguLoss-100000)*2/3,lic=300000-(cguLoss-100000)/3;
 assert.equal(cguLoss,190000);assert.equal(plant,540000);assert.equal(lic,270000);
 const plantPre=plant-plant/6,licPre=lic-lic/3,excess=800000-plantPre-licPre;
 const plantRev=Math.min(excess*plantPre/(plantPre+licPre),600000-600000/6-plantPre);
 const licRev=Math.min(excess*licPre/(plantPre+licPre),300000-300000/3-licPre);
 assert.equal(plantRev,50000);assert.equal(licRev,20000);
 assert.equal(plantPre+licPre+plantRev+licRev,700000);
 assert.equal(excess-plantRev-licRev,100000);
});
test("08 Q4: valuation market selection and separate investment values",()=>{
 assert.equal((14-2)*1000,12000);
 assert.equal(14-2-1,11);assert.equal(16-2.5-.5,13);assert.equal((16-2.5)*1000,13500);
 assert.equal(450000+60000-30000,480000);
});
