import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import { accaPastExams } from "../../src/data/dipifr-acca-past-exams.ts";
import { questionReviewLinks } from "../../src/lib/dipifr-mock-links.ts";
import { normalizeShowOrdinal } from "../../src/lib/dipifr-mock-review-display.ts";

const origin=new URL(process.env.CMA_SMOKE_URL||"http://127.0.0.1:4173");
assert.ok(["127.0.0.1","localhost","[::1]"].includes(origin.hostname));
const out=path.resolve("artifacts/dipifr-review-layout/fixes");
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{})});
const results=[];
const root=new URL("/library/dipifr-exams",origin).href;
const noOverflow=page=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);
async function fixture(width){
 const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true});
 await context.route("**/*",route=>new URL(route.request().url()).origin===origin.origin?route.continue():route.abort());
 const page=await context.newPage();const requests=[],errors=[];
 page.on("request",r=>requests.push(r.url()));page.on("pageerror",e=>errors.push(e.message));
 await page.goto(root,{waitUntil:"networkidle"});
 await page.locator('[data-mock-ready="true"]').waitFor({timeout:60000});
 return {context,page,requests,errors};
}
async function begin(page,number,requests){
 const choose=page.locator(`[data-mock-choose="${number}"]`);
 await choose.evaluate(e=>e.scrollIntoView({block:"center",behavior:"instant"}));
 await choose.click();
 await page.locator("[data-mock-start]").click();
 await page.locator("[data-mock-attempt]").waitFor();
 assert.equal(await page.locator("[data-mock-solutions]").count(),0);
 assert.ok(!requests.some(r=>r.includes("dipifr-mock-solution-")));
}
async function reveal(page,requests){
 await page.locator("[data-mock-submit]").click();
 await page.locator("[data-mock-confirm]").click();
 await page.locator("[data-mock-reveal]").waitFor();
 assert.equal(await page.locator("[data-mock-solutions]").count(),0);
 assert.ok(!requests.some(r=>r.includes("dipifr-mock-solution-")));
 await page.locator("[data-mock-reveal]").click();
 await page.locator("[data-mock-solutions]").waitFor();
}
async function assertUnmarked(page){
 assert.equal(await page.locator("[data-mock-score]").innerText(),"لسه ما علّمتش نقاط");
 assert.equal(await page.locator("[data-mock-result]").getAttribute("data-mock-result"),"unmarked");
 assert.equal(await page.locator("[data-mock-percentage]").innerText(),"—");
 assert.doesNotMatch(await page.locator(".dm-score-card").innerText(),/راسب|(?:^|[^0-9])0\s*\/\s*100/);
}
async function verifyStem(page,q){
 const folded=page.locator("[data-mock-review-paper]");
 assert.equal(await folded.getAttribute("open"),null);
 assert.equal(await folded.locator(".dm-question-document").isVisible(),false);
 await folded.locator("summary").click();
 const exhibit=folded.locator(".dm-exhibit");
 assert.equal(await exhibit.count(),q.exhibits.length);
 for(let i=0;i<q.exhibits.length;i++){
  const e=q.exhibits[i],node=exhibit.nth(i);
  assert.ok((await node.locator("h3").textContent()).endsWith(e.title));
  assert.deepEqual(await node.locator("p").allTextContents(),e.paragraphs??[]);
  if(e.table){
   assert.deepEqual(await node.locator("thead th").allTextContents(),e.table.headers);
   const rows=await node.locator("tbody tr").all();
   assert.equal(rows.length,e.table.rows.length);
   for(let j=0;j<rows.length;j++)assert.deepEqual(await rows[j].locator("th,td").allTextContents(),e.table.rows[j]);
  }
 }
 assert.equal(await folded.locator("button").count(),0);
 assert.deepEqual(await folded.locator(".dm-requirement p").allTextContents(),q.parts.map(p=>p.requirement));
 assert.ok(await noOverflow(page));
 await folded.locator("summary").click();
}
async function verifyLinks(page,q,solution){
 const links=page.locator(".dm-reading-links a");
 const expected=questionReviewLinks(q,solution);
 assert.deepEqual(await links.evaluateAll(a=>a.map(x=>[x.getAttribute("data-mock-review-link"),x.getAttribute("href")])),expected.map(x=>[x.standard,x.href]));
 assert.equal(await links.filter({hasText:"فهرس المصطلحات"}).count(),1);
}
try{
 for(const width of [360,390,1440]){
  {
   const {context,page,requests,errors}=await fixture(width);
   try{
    assert.deepEqual(await page.locator("[data-dipifr-model-card] h3").allTextContents(),Array.from({length:30},(_,i)=>`النموذج ${i+1}`));
    await page.locator(".dm-acca-entry").click();
    await page.waitForFunction(()=>document.activeElement?.id==="dm-acca-past-exams");
    const archive=page.locator("[data-mock-acca-index]");
    assert.equal(await archive.locator("[data-acca-session]").count(),6);
    assert.equal(await archive.locator(".dm-acca-topics li").count(),24);
    for(const session of accaPastExams){
     const card=archive.locator(`[data-acca-session="${session.key}"]`);
     assert.equal(await card.locator("[data-acca-question]").getAttribute("href"),session.questionUrl);
     assert.equal(await card.locator("[data-acca-answer]").getAttribute("href"),session.answerUrl);
     for(const link of await card.locator("a").all()){
      assert.equal(await link.getAttribute("target"),"_blank");
      assert.match(await link.getAttribute("rel"),/noopener/);
      assert.equal(await link.evaluate(e=>getComputedStyle(e).textDecorationLine),"none");
     }
    }
    assert.match(await archive.locator(".dm-acca-notice").innerText(),/الملكية الفكرية لـ ACCA/);
    assert.ok(await noOverflow(page));
    await archive.scrollIntoViewIfNeeded();
    await page.screenshot({path:path.join(out,`acca-index-${width}.png`)});
    await archive.locator(".dm-acca-return").click();
    await page.waitForFunction(()=>document.activeElement?.id==="dm-models-heading");
    await begin(page,7,requests);
    assert.equal(await page.locator(".dm-requirement strong").first().innerText(),"Required");
    if(width<900) await page.locator('[data-mock-mobile-tab="answer"]').click();
    await page.locator(".dm-editor:visible").fill("My revision working");
    await reveal(page,requests);
    await assertUnmarked(page);
    const paper=(await import("../../src/data/dipifr-mock-paper-07.ts")).paper07;
    const solutions=(await import("../../src/data/dipifr-mock-solution-07.ts")).paper07Solutions;
    await verifyStem(page,paper.questions[0]);
    assert.deepEqual(await page.locator('[data-review-phase="show"] p[lang="ar"]').allTextContents(),solutions[0].parts[0].show.map(x=>normalizeShowOrdinal(x.ar,7)));
    assert.ok((await page.locator('[data-review-phase="show"] p[lang="ar"]').allTextContents()).every(x=>!/^\s*[٠-٩]+[.)]/u.test(x)));
    const student=page.locator("[data-mock-student-answer]").first();
    if(width<900){
     assert.equal(await student.getAttribute("open"),null);
     await student.locator("summary").click();assert.match(await student.innerText(),/My revision working/);
     await student.locator("summary").click();assert.equal(await student.getAttribute("open"),null);
     await page.locator('[aria-controls="review-q1a-student"]').click();assert.notEqual(await student.getAttribute("open"),null);
    }else{
     await page.waitForFunction(()=>document.querySelector("[data-mock-student-answer]")?.open);
     assert.match(await student.innerText(),/My revision working/);
     assert.equal(await student.evaluate(e=>getComputedStyle(e).position),"sticky");
     const compare=page.locator(".dm-review-compare").first();
     await compare.evaluate(e=>window.scrollTo({top:scrollY+e.getBoundingClientRect().top+100,behavior:"instant"}));
     assert.ok(await student.evaluate(e=>Math.abs(e.getBoundingClientRect().top-20)<=3),"Actually sticks within the desktop comparison grid");
    }
    await verifyLinks(page,paper.questions[0],solutions[0]);
    const mark=solutions[3].parts[0].marking[0];
    const target=page.locator(`[data-mock-missed-point="${mark.id}"]`);
    await page.locator(".dm-missed-summary").click();
    await target.locator("xpath=ancestor::details[contains(@class,'dm-missed-group')]").locator("summary").click();
    await target.click();
    const id="review-mark-q4-"+mark.id;
    await page.waitForFunction(id=>document.activeElement.id===id,id);
    assert.equal(await page.locator("#"+id).getAttribute("data-mock-mark-highlighted"),"true");
    assert.equal(await page.locator("#"+id+" input").isChecked(),false);
    await page.screenshot({path:path.join(out,`missed-point-${width}.png`)});
    await page.locator("#"+id+" input").check();
    assert.equal(await page.locator("[data-mock-score]").innerText(),`${mark.marks} / 100`);
    assert.equal(await page.locator("[data-mock-result]").getAttribute("data-mock-result"),"fail");
    await page.locator("#"+id+" input").uncheck();await assertUnmarked(page);
    await page.locator('[data-mock-review-question="3"]').click();
    await verifyLinks(page,paper.questions[2],solutions[2]);
    assert.equal(await page.locator('.dm-reading-links [data-mock-review-link="IAS 16"]').count(),0);
    assert.equal(await page.locator("[data-mock-review-paper]").getAttribute("open"),null);
    const exported=page.waitForEvent("download");
    await page.getByRole("button",{name:"تنزيل الإجابات",exact:true}).click();
    const html=await fs.readFile(await (await exported).path(),"utf8");
    assert.match(html,/No marks selected yet/);assert.doesNotMatch(html,/Fail \(self-assessed\)|(?:^|[^0-9])0\/100/);
    assert.ok(await noOverflow(page));assert.deepEqual(errors,[]);
    results.push({width,paper:7,accaSix:true,exhibitsExact:true,unmarked:true,label:true,numberFormat:true,stickyOrMobileDisclosure:true,crossQuestionPointFocus:true,canonicalLinks:true,unmarkedExport:true});
   }finally{await context.close();}
  }
  for(const number of [2,3,4,5]){
   const {context,page,requests,errors}=await fixture(width);
   try{
    const n=String(number).padStart(2,"0");
    const paper=(await import(`../../src/data/dipifr-mock-paper-${n}.ts`))["paper"+n];
    const solutions=(await import(`../../src/data/dipifr-mock-solution-${n}.ts`))["paper"+n+"Solutions"];
    await begin(page,number,requests);
    for(const q of paper.questions.filter(q=>q.parts.some(p=>p.enrichment))){
     await page.locator(`[data-mock-question="${q.number}"]`).click();
     const expected=q.parts.filter(p=>p.enrichment).map(p=>p.id);
     assert.deepEqual(await page.locator(".dm-question-document [data-mock-enrichment]").evaluateAll(es=>es.map(e=>e.getAttribute("data-mock-enrichment"))),expected);
    }
    await reveal(page,requests);
    for(const q of paper.questions){
     await page.locator(`[data-mock-review-question="${q.number}"]`).click();
     const expected=q.parts.filter(p=>p.enrichment).map(p=>p.id);
     assert.deepEqual(await page.locator(".dm-review-part [data-mock-enrichment]").evaluateAll(es=>es.map(e=>e.getAttribute("data-mock-enrichment"))),expected);
     await verifyLinks(page,q,solutions.find(s=>s.questionId===q.id));
    }
    await assertUnmarked(page);assert.ok(await noOverflow(page));assert.deepEqual(errors,[]);
    results.push({width,paper:number,preciseEnrichment:true,questionAndReview:true,linksAllQuestions:true});
   }finally{await context.close();}
  }
 }
}finally{await browser.close()}
await fs.writeFile(path.join(out,"results.json"),JSON.stringify(results,null,2));
console.log("DIPIFR_REVIEW_FIXES_OK="+JSON.stringify(results));
