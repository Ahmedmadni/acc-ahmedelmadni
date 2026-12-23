import assert from "node:assert/strict";
import test from "node:test";
test("06 Q1: separate balances, acquisition, realised uplift, retained earnings and group balance",()=>{
 const sum = (...a)=>a.reduce((s,v)=>s+v,0);
 assert.equal(sum(9700,3300,1700,1200,800),sum(6000,5500,3000,2200));
 assert.equal(sum(3000,1400,900,700),sum(2000,2200,1000,800));
 const net=2000+1800+600-200, nci=.2*net, gain=net-3000-nci;
 assert.equal(net,4200);assert.equal(nci,840);assert.equal(gain,360);
 const closing=2000+2200+600/2-200, post=closing-net;
 assert.equal(closing,4300);assert.equal(post,100);
 const re=5500-300+gain+.8*post, cnci=nci+.2*post;
 assert.equal(re,5640);assert.equal(cnci,860);
 const assets=sum(9700,3000,1700,1400,600/2,1200,900,800,700);
 const equity=sum(6000,re,cnci), liabilities=sum(3000,1000,2200,800,200);
 assert.equal(assets,19700);assert.equal(equity,12500);assert.equal(liabilities,7200);
 assert.equal(assets-equity-liabilities,0);
});
test("06 Q2 accounting estimates and inventory reconcile",()=>{
 assert.equal(600000/3,200000);assert.equal(600000-600000/3,400000);
 const fixed=60000/20000*10000;
 const unit=(80000+40000+10000+fixed)/10000;
 assert.equal(unit,16); const nrv=15-2-1; assert.equal(nrv,12);
 const stock=8000*unit+2000*Math.min(unit,nrv);
 const expense=60000-fixed+5000+8000+2000*(unit-nrv);
 assert.equal(stock,152000);assert.equal(expense,51000);
 assert.equal(stock+expense,80000+40000+10000+60000+5000+8000);
});
test("06 Q3 impairment and reclassification reconcile",()=>{
 const north=200000+320000, east=100000+80000, rig=150000;
 assert.equal(north+east+rig,850000);
 const loss=(north-490000)+east;
 assert.equal(loss,210000);assert.equal(north+east+rig-loss,640000);
 assert.equal(490000+rig,640000);
});
