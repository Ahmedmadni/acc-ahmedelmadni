import assert from 'node:assert/strict';
export function test14(){
 const acq=600*4,nci0=800, goodwill=acq+nci0-2900;
 const profit=1240+510,nciP=510*.25,ownP=profit-nciP;
 const rev=(240+120)*.75,nciR=120*.75*.25,ownR=rev-nciR;
 const opening=5000+1100+3600+500+80;
 const ownTC=ownP+ownR+80,nciTC=nciP+nciR;
 const closeOwn=opening+ownTC+acq-36-380-260;
 const closeNCI=nci0+nciTC-25;
 const closeTotal=opening+profit+rev+80+acq+nci0-36-380-260-25;
 assert.deepEqual([goodwill,profit,ownP,nciP,rev,ownR,nciR,ownTC,nciTC,closeOwn,closeNCI,closeTotal],[300,1750,1622.5,127.5,270,247.5,22.5,1950,150,13954,925,14879]);
 assert.equal(closeOwn-(5600+2864+4962.5+747.5+160-380),0);
 assert.equal(closeNCI-(800+127.5+22.5-25),0);
 assert.equal(closeTotal-closeOwn-closeNCI,0);
 const progress=360000/(1200000-240000), revenue=(1800000-240000)*progress+240000;
 assert.deepEqual([progress,revenue,revenue-600000,24000*progress,24000*(1-progress)],[.375,825000,225000,9000,15000]);
 const cost=1000000*.06+500000*.09, rate=cost/1500000, expenditures=300000+(360000-120000)*.75+240000*.25;
 assert.deepEqual([cost,rate,expenditures,expenditures*rate,cost-expenditures*rate],[105000,.07,540000,37800,67200]); 
 assert.deepEqual([790000-680000,830000-790000,450000-420000,450000/15/4,450000-450000/15/4],[110000,40000,30000,7500,442500]);
 assert.equal(600*80+400*(74-7),74800);
 const net=50000+250000+100000+70000-30000,loss=net-380000;
 const eq=250000-(loss-50000)*250/350,pat=100000-(loss-50000)*100/350;
 assert.ok(Math.abs(eq+pat+70000-30000-380000)<.001);
 const rounded=x=>Math.round(x*100)/100;
 assert.deepEqual([rounded(eq),rounded(pat),rounded(30000*1.10+70000*1.16),rounded(70000*1.13),rounded(70000*(1.16-1.13)),rounded(70000*(1.18-1.13))],[242857.14,97142.86,114200,79100,2100,3500]);
}
test14();
