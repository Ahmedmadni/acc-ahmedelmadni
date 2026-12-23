import test from "node:test";
import assert from "node:assert/strict";
test("11 Q1 intragroup loss and statement balances",()=>{
 const s=(...x)=>x.reduce((a,b)=>a+b,0);
 assert.equal(s(10000,3000,2000,1500,500),s(7000,6000,2500,1500));
 assert.equal(s(3500,900,800,300),s(2000,1800,1000,700));
 const acq=2000+1400+400,nci=.25*acq,gw=3000+nci-acq;
 const inv= Math.min(420,480),reversal=inv-360;
 assert.equal(reversal,60);assert.equal(480-inv,60);
 const closing=2000+1800+400+reversal,post=closing-acq;
 assert.equal(gw,150);assert.equal(closing,4260);assert.equal(post,460);
 const dep=120/6,unwind=120*.05;assert.equal(dep,20);assert.equal(unwind,6);const re=6000+.75*post-dep-unwind,ncic=nci+.25*post;
 assert.equal(re,6319);assert.equal(ncic,1065);
 const a=s(10000,3500,400,120-dep,gw,2000,900,reversal,1500,800,-360,500,300);
 const e=s(7000,re,ncic),li=s(2500,1000,1500,700,-360,120+unwind);
 assert.equal(a,19850);assert.equal(e,14384);assert.equal(li,5466);assert.equal(a-e-li,0);
});
test("11 Q2 milestones and purchase",()=>{
 const r=(500000+60000)*.4;assert.equal(r,224000);assert.equal(r-150000,74000);
 assert.equal(150000-(200000-80000),30000);assert.equal(150000+30000,180000);
 assert.equal(200000+200000*.1,220000);assert.ok(Math.abs(200000*1.1**2-242000)<.000001);assert.equal(200000-200000/5,160000);
});
test("11 Q3 fair value and ECL recycling",()=>{
 const interest=950000*.08, coupon=50000, ac=950000+interest-coupon,fv=960000,ecl=12000;
 assert.equal(ac,976000);assert.equal(fv-ac,-16000);
 const pl=interest-ecl,oci=fv-ac+ecl;
 assert.equal(pl,64000);assert.equal(oci,-4000);assert.equal(pl+oci,60000);assert.equal(pl+oci,coupon+fv-950000);
});
test("11 Q4 grant methods and segment tests",()=>{
 assert.equal(500000-2*100000,300000);assert.equal(100000-2*20000,60000);
 assert.equal(400000-2*80000+100000-40000,300000);
 assert.ok(305/410<.75&&360/410>=.75);assert.ok(48000/410000>.1);assert.equal(120000-80000,40000);assert.equal(55000-45000,10000);
});
