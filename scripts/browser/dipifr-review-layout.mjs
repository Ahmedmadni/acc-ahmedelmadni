import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const origin=new URL(process.env.CMA_SMOKE_URL||"http://127.0.0.1:4173");
assert.ok(["127.0.0.1","localhost","[::1]"].includes(origin.hostname));
const url=p=>new URL(p,origin).href;
const out=path.resolve("artifacts/dipifr-review-layout");
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{})});
const evidence=[];
const langTexts=(locator,lang)=>locator.locator(`p[lang="${lang}"]`).allTextContents();
async function assertNoOverflow(page){
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Page-wide overflow");
}
async function noSolution(page,requests){
  assert.equal(await page.locator("[data-mock-solutions]").count(),0);
  assert.ok(!requests.some(r=>r.includes("dipifr-mock-solution-")),"No solution modules before explicit reveal");
}
async function verifyTable(table,model,lang){
  assert.deepEqual(await table.locator("thead th").allTextContents(),model.headers.map(x=>x[lang]));
  const rows=await table.locator("tbody tr").all();
  assert.equal(rows.length,model.rows.length);
  for(let i=0;i<rows.length;i++)assert.deepEqual(await rows[i].locator("th,td").allTextContents(),model.rows[i].map(x=>x[lang]));
  const region=table.locator("xpath=..");
  assert.equal(await region.getAttribute("dir"),lang==="ar"?"rtl":"ltr");
  assert.equal(await region.getAttribute("tabindex"),"0");
  assert.ok(await region.evaluate(e=>e.clientWidth<=e.parentElement.clientWidth+1),"Table scroll contained");
  assert.ok(await table.locator(".dm-numeric-cell bdi").count()>=1,"Numerical values kept LTR");
}
async function verifyAnswer(partNode,model,language){
  const langs=language==="both"?["ar","en"]:[language];
  const phases=await partNode.locator("[data-review-phase]").evaluateAll(es=>es.map(x=>x.getAttribute("data-review-phase")));
  assert.deepEqual(phases,model.tables?.length?["show","tables","explain"]:["show","explain"]);
  for(const phase of ["show","explain"]){
    const node=partNode.locator(`[data-review-phase="${phase}"]`);
    for(const lang of ["ar","en"]){
      const actual=await langTexts(node,lang);
      assert.deepEqual(actual,langs.includes(lang)?model[phase].map(x=>x[lang]):[],`Exact ${phase} ${lang} answer wording`);
    }
    assert.equal(await node.locator(".dm-review-step").count(),model[phase].length);
  }
  if(model.tables?.length){
    const tables=partNode.locator(".dm-solution-table");
    assert.equal(await tables.count(),model.tables.length);
    for(let i=0;i<model.tables.length;i++){
      const rendered=tables.nth(i);
      for(const lang of langs)await verifyTable(rendered.locator(`[lang="${lang}"] table`),model.tables[i],lang);
      assert.equal(await rendered.locator("table").count(),langs.length);
    }
  }
  const marks=partNode.locator(".dm-mark-row");
  assert.equal(await marks.count(),model.marking.length);
  for(let i=0;i<model.marking.length;i++){
    const label=marks.nth(i),criterion=model.marking[i];
    assert.equal(await label.locator("input").getAttribute("data-mock-mark"),criterion.id);
    assert.equal(await label.locator("b").innerText(),String(criterion.marks));
    for(const lang of langs)assert.equal(await label.locator(`.dm-mark-copy > span[lang="${lang}"]`).textContent(),criterion.text[lang]);
  }
  for(const lang of langs)assert.deepEqual(await langTexts(partNode.locator(".dm-traps"),lang),model.traps.map(t=>t[lang]));
}
try{
 for(const width of [360,390,1440]){
  for(const number of [1,14,26,27,28,29,30]){
   const context=await browser.newContext({viewport:{width,height:900}});
   await context.route("**/*",route=>new URL(route.request().url()).origin===origin.origin?route.continue():route.abort());
   const page=await context.newPage();const requests=[],errors=[];
   page.on("request",r=>requests.push(r.url()));page.on("pageerror",e=>errors.push(e.message));
   const n=String(number).padStart(2,"0");
   const paper=(await import(`../../src/data/dipifr-mock-paper-${n}.ts`))["paper"+n];
   const solutions=(await import(`../../src/data/dipifr-mock-solution-${n}.ts`))["paper"+n+"Solutions"];
   try{
    await page.goto(url("/library/dipifr-exams"),{waitUntil:"networkidle"});
    await page.locator(`[data-mock-choose="${number}"]`).click();
    await page.locator("[data-mock-start]").click();
    await page.locator("[data-mock-attempt]").waitFor();
    if(width<900)await page.locator('[data-mock-mobile-tab="answer"]').click();
    await page.locator(".dm-editor:visible").fill("Exact saved learner answer");
    await noSolution(page,requests);
    await page.locator("[data-mock-submit]").click();
    await page.locator("[data-mock-confirm]").click();
    await page.locator("[data-mock-reveal]").waitFor();
    await noSolution(page,requests);
    await page.locator("[data-mock-reveal]").click();
    await page.locator("[data-mock-solutions]").waitFor();
    const part=page.locator(".dm-review-part").first();
    const model=solutions[0].parts[0];
    assert.equal(await page.locator("[data-mock-solutions]").getAttribute("data-review-language"),"ar");
    const student=page.locator("[data-mock-student-answer]").first();
    if(width<900){assert.equal(await student.getAttribute("open"),null);await student.locator("summary").click();}
    else {await page.waitForFunction(()=>document.querySelector("[data-mock-student-answer]")?.open===true);}
    assert.equal(await student.innerText().then(x=>x.includes("Exact saved learner answer")),true);
    assert.equal(await page.locator(".dm-missed-panel").getAttribute("open"),null,"Missed-standard list collapsed by default, not in reading path");
    await page.locator(".dm-missed-summary").click();
    assert.notEqual(await page.locator(".dm-missed-panel").getAttribute("open"),null);
    await page.locator(".dm-missed-summary").click();
    await verifyAnswer(part,model,"ar");
    const math=part.locator('.dm-inline-math');
    assert.ok(await math.count()>0,"Arabic worked expressions isolated left-to-right");
    assert.ok(await math.evaluateAll(nodes=>nodes.every(n=>n.getAttribute("dir")==="ltr" && getComputedStyle(n).unicodeBidi==="isolate")));
    if(number===1)assert.ok((await math.allTextContents()).some(s=>s.includes("600 ÷ 5 × 6/12 = 60")));
    await assertNoOverflow(page);
    if(width>=900)assert.equal(await page.locator(".dm-review-compare").first().evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(" ").length),2);
    else{
      assert.equal(await page.locator(".dm-review-compare").first().evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(" ").length),1);
      assert.ok(await page.locator("[data-mock-model-answer]").first().evaluate(e=>e.getBoundingClientRect().top<e.nextElementSibling.getBoundingClientRect().top));
    }
    // Quiet reading mode improves the available work width without altering saved answers.
    await page.locator('[data-mock-review-view="study"]').click();
    assert.equal(await page.locator("[data-mock-student-answer]").count(),0);
    assert.equal(await page.locator(".dm-review-compare").first().getAttribute("data-review-view"),"study");
    await page.locator('[data-mock-review-lang="both"]').click();
    await verifyAnswer(part,model,"both");
    await assertNoOverflow(page);
    await part.locator('[aria-controls="review-q1a-tables"]').click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),"review-q1a-tables");
    await page.screenshot({path:path.join(out,`paper-${number}-${width}-table-bilingual.png`)});
    await page.locator('[data-mock-review-lang="en"]').click();
    await verifyAnswer(part,model,"en");
    await page.locator('[data-mock-review-lang="ar"]').click();
    await verifyAnswer(part,model,"ar");
    await page.locator('[data-mock-review-view="compare"]').click();
    if(width<900)await page.locator("[data-mock-student-answer]").first().locator("summary").click();
    else await page.waitForFunction(()=>document.querySelector("[data-mock-student-answer]")?.open===true);
    assert.match(await page.locator("[data-mock-student-answer]").first().innerText(),/Exact saved learner answer/);
    // Score changes only through the existing criterion ID, including after language changes.
    await part.locator('[aria-controls="review-q1a-marks"]').click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),"review-q1a-marks");
    const mark=page.locator("[data-mock-mark]").first();
    await mark.check();
    assert.equal(await part.locator("[data-mock-part-score]").innerText(),`${model.marking[0].marks} / 25`);
    assert.equal(await page.locator("[data-mock-question-review-score]").innerText(),`${model.marking[0].marks} / 25`);
    assert.equal(await page.locator("[data-mock-score]").innerText(),`${model.marking[0].marks} / 100`);
    await page.locator('[data-mock-review-lang="both"]').click();
    assert.equal(await mark.isChecked(),true);
    await part.locator('[aria-controls="review-q1a-marks"]').click();
    await page.screenshot({path:path.join(out,`paper-${number}-${width}-marking.png`)});
    // Part navigation and original wording on a multi-part question.
    await page.locator('[data-mock-review-question="2"]').click();
    const q2=paper.questions[1];
    const partNodes=page.locator(".dm-review-part");
    assert.equal(await partNodes.count(),solutions[1].parts.length);
    for(let i=0;i<solutions[1].parts.length;i++){
      const node=partNodes.nth(i);
      assert.equal(await node.locator(".dm-requirement-text").textContent(),q2.parts[i].requirement);
      await verifyAnswer(node,solutions[1].parts[i],"both");
    }
    if(solutions[1].parts.length>1){
      const pid="review-"+solutions[1].parts[1].partId;
      await page.locator(`.dm-review-part-nav [aria-controls="${pid}"]`).click();
      assert.equal(await page.evaluate(()=>document.activeElement.id),pid);
    }
    if(number>=26){
      for(const questionNumber of [3,4]){
        await page.locator(`[data-mock-review-question="${questionNumber}"]`).click();
        const current=solutions[questionNumber-1], stem=paper.questions[questionNumber-1];
        const parts=page.locator(".dm-review-part");
        assert.equal(await parts.count(), current.parts.length);
        for(let i=0;i<current.parts.length;i++){
          assert.equal(await parts.nth(i).locator(".dm-requirement-text").textContent(),stem.parts[i].requirement);
          await verifyAnswer(parts.nth(i),current.parts[i],"both");
        }
        await assertNoOverflow(page);
      }
    }
    await page.locator('[data-mock-review-lang="ar"]').click();
    await page.locator('[data-mock-review-question="1"]').click();
    await page.locator('[data-mock-review-view="study"]').click();
    await part.locator('[aria-controls="review-q1a-show"]').click();
    await page.screenshot({path:path.join(out,`paper-${number}-${width}-study-show.png`)});
    await assertNoOverflow(page);
    assert.equal(await page.locator(".dm-reading-links a").first().evaluate(e=>getComputedStyle(e).textDecorationLine),"none");
    await page.reload({waitUntil:"networkidle"});
    await page.locator("[data-mock-resume]").click();
    await page.locator("[data-mock-reveal]").waitFor();
    assert.equal(await page.locator("[data-mock-solutions]").count(),0);
    await page.locator("[data-mock-reveal]").click();
    await page.locator("[data-mock-solutions]").waitFor();
    assert.equal(await page.locator("[data-mock-score]").innerText(),`${model.marking[0].marks} / 100`);
    assert.deepEqual(errors,[]);
    evidence.push({paper:number,width,actualArabicEnglishSourceText:true,showTablesExplain:true,languageOptions:true,focusedStudy:true,sideBySide:width>=900,tableContained:true,exactMarkIds:true,markProgress:true,partNavigation:true,savedReview:true,hideUntilReveal:true,noHorizontalOverflow:true});
   }finally{await context.close()}
  }
 }
}finally{await browser.close()}
await fs.writeFile(path.join(out,"results.json"),JSON.stringify(evidence,null,2));
console.log("DIPIFR_REVIEW_LAYOUT_OK="+JSON.stringify(evidence));
