import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import { IFRS_STANDARDS, standardPath } from "../../src/data/ifrs-standards.ts";
import { dipIfrJune2027Scope, DIPIFR_JUNE_2027_DOCUMENTS, DIPIFR_JUNE_2027_SYLLABUS } from "../../src/data/dipifr-june-2027-scope.ts";
const stage=process.env.IFRS_WORKBOOK_STAGE??"after";
assert.ok(["before","after"].includes(stage));
const origin=new URL(process.env.IFRS_SMOKE_URL??"http://127.0.0.1:4173");
assert.ok(["127.0.0.1","localhost","[::1]"].includes(origin.hostname));
const out=path.resolve("artifacts/dipifr-june-2027-scope");await fs.mkdir(out,{recursive:true});
const sorted=x=>[...x].sort();const all=IFRS_STANDARDS.map(s=>s.code);
const expected=scope=>all.filter(c=>dipIfrJune2027Scope(c)===scope);
const browser=await chromium.launch({headless:true}),rows=[];
const checkOverflow=async page=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"No page overflow");
const links=async cards=>cards.evaluateAll(items=>items.map(c=>new URL(c.querySelector('a[aria-label][href*="/library/standards/"]').href).pathname));
try{
 for(const width of [360,390,1440]){
  const context=await browser.newContext({viewport:{width,height:900},isMobile:width<500,hasTouch:width<500});
  // Match the existing library entry acceptance context. The app runs locally with synthetic environment values; do not abort its normal resource loaders.
  const page=await context.newPage(),errors=[];page.on("pageerror",e=>errors.push({url:page.url(),message:e.message,stack:e.stack}));
  try{
   await page.goto(new URL("/library",origin).href,{waitUntil:"networkidle",timeout:90000});
   const certifications=page.locator("[data-library-certifications-link]");
   await certifications.waitFor();await certifications.press("Enter");await page.waitForURL(u=>u.pathname==="/library/certifications");
   const entry=page.locator('#dipifr-library-entry [data-dipifr-library-link="standards"]');
   await entry.waitFor();await entry.press("Enter");await page.waitForURL(u=>u.pathname==="/library/standards");
   await page.locator("#dipifr-library-title").waitFor();
   await page.waitForFunction(()=>document.documentElement.lang==="ar");
   assert.equal(await page.evaluate(()=>localStorage.getItem("accounting-library-ifrs-language-v1")),null);
   for(const lang of ["ar","en"]){
    if(await page.evaluate(()=>document.documentElement.lang)!==lang){
      await page.getByRole("button",{name:lang==="ar"?"التبديل إلى العربية":"Switch to English",exact:true}).click();
      await page.waitForFunction(l=>document.documentElement.lang===l,lang);
    }
    await checkOverflow(page);
    if(stage==="before"){
     assert.equal(await page.locator("[data-dipifr-scope-tab]").count(),0);
     const cards=page.locator('article:has(a[aria-label][href*="/library/standards/"][href$="#standard-guide"])');
     assert.equal(await cards.count(),43);
     assert.deepEqual(sorted(await links(cards)),sorted(all.map(standardPath)));
     await cards.first().scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,`before-${width}-${lang}.png`)});
     rows.push({stage,width,lang,all:43,links:await links(cards)});
    }else{
     const library=page.locator("[data-standards-library]");
     assert.equal(await library.getAttribute("dir"),lang==="ar"?"rtl":"ltr");
     const stats=library.locator("[data-standards-library-stats] bdi");
     assert.deepEqual((await stats.allTextContents()).slice(0,3),["43","19","24"]);
     const panel=page.locator("#dipifr-exam-scope");
     await panel.waitFor();
     assert.equal(await page.evaluate(()=>Boolean(document.querySelector("#dipifr-exam-scope").compareDocumentPosition(document.querySelector("#dipifr-start")) & Node.DOCUMENT_POSITION_FOLLOWING)),true,"Explore first; study roadmap still follows");
     if(lang==="ar") await page.screenshot({path:path.join(out,"redesigned-index-"+width+".png")});
     const exam=panel.locator('[data-dipifr-scope-tab="exam"]'),extra=panel.locator('[data-dipifr-scope-tab="extra"]');
     assert.ok((await exam.innerText()).includes(lang==="ar"?"المعايير المقررة — يونيو 2027":"Exam standards — June 2027"));
     assert.ok((await extra.innerText()).includes(lang==="ar"?"خارج قائمة الامتحان — مراجع إضافية":"Outside the exam list — additional references"));
     assert.equal(await panel.locator('[data-dipifr-scope-count="exam"]').innerText(),"33");
     assert.equal(await panel.locator('[data-dipifr-scope-count="extra"]').innerText(),"10");
     assert.equal(await panel.locator('a[href="'+DIPIFR_JUNE_2027_DOCUMENTS+'"]').count(),1);
     assert.equal(await panel.locator('a[href="'+DIPIFR_JUNE_2027_SYLLABUS+'"]').count(),1);
     assert.ok(await panel.locator("a").evaluateAll(es=>es.every(e=>!getComputedStyle(e).textDecorationLine.includes("underline"))));
     const partitions={};
     for(const [scope,button] of [["exam",exam],["extra",extra]]){
       await button.scrollIntoViewIfNeeded();await button.press("Enter");
       assert.equal(await button.getAttribute("aria-pressed"),"true");
       assert.equal(await panel.getAttribute("data-dipifr-exam-scope"),scope);
       const cards=page.locator("[data-dipifr-standard-code]");
       assert.equal(await cards.count(),expected(scope).length);
       assert.deepEqual(sorted(await cards.evaluateAll(es=>es.map(e=>e.getAttribute("data-dipifr-standard-code")))),sorted(expected(scope)));
       assert.deepEqual(sorted(await links(cards)),sorted(expected(scope).map(standardPath)));
       assert.equal(await page.locator("[data-dipifr-extra-reason]").count(),scope==="extra"?10:0);
       assert.ok(await cards.evaluateAll(es=>es.every(e=>e.getAttribute("data-dipifr-standard-scope")===(document.querySelector("#dipifr-exam-scope").getAttribute("data-dipifr-exam-scope")))));
       await checkOverflow(page);await panel.scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,`after-${scope}-${width}-${lang}.png`)});
       await cards.first().scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,`cards-${scope}-${width}-${lang}.png`)});
       partitions[scope]=await links(cards);
     }
     assert.deepEqual(sorted([...partitions.exam,...partitions.extra]),sorted(all.map(standardPath)));
     const search=page.getByRole("textbox",{name:lang==="ar"?"البحث في المعايير":"Search standards"});
     await search.fill("IFRS 7");assert.ok(await page.locator('[data-dipifr-standard-code="IFRS 7"]').isVisible());
     assert.equal(await page.locator('[data-dipifr-standard-scope="exam"]').count(),0);
     await exam.press("Enter");assert.equal(await search.inputValue(),"");assert.equal(await page.locator("[data-dipifr-standard-code]").count(),33);
     // Compact codes, reset, and family filtering work within the active scope.
     await search.fill("IAS-16");
     assert.ok(await page.locator('[data-dipifr-standard-code="IAS 16"]').isVisible());
     await search.fill("IAS١٦");
     assert.ok(await page.locator('[data-dipifr-standard-code="IAS 16"]').isVisible());
     await page.getByRole("button",{name:lang==="ar"?"إعادة ضبط البحث والتصفية":"Reset search and filters",exact:true}).press("Enter");
     assert.equal(await search.inputValue(),"");
     assert.equal(await page.locator("[data-dipifr-standard-code]").count(),33);
     await page.locator("#ifrs-scope-results").getByRole("button",{name:"IAS",exact:true}).press("Enter");
     assert.equal(await page.locator('[data-dipifr-standard-code^="IAS "]').count(),19);
     assert.equal(await page.locator('[data-dipifr-standard-code^="IFRS "]').count(),0);
     await page.getByRole("button",{name:lang==="ar"?"إعادة ضبط البحث والتصفية":"Reset search and filters",exact:true}).press("Enter");
     // The user's direct standard route remains reachable; #654 buttons and full workbook coexist.
     const IAS37=page.locator('[data-dipifr-standard-code="IAS 37"] a[aria-label]');
     await IAS37.press("Enter");await page.waitForURL(u=>u.pathname==="/library/standards/ias-37");
     await page.locator("#standard-guide").waitFor();await page.locator("#ifrs-topic-workbook").waitFor();
     assert.equal(await page.locator("[data-ias37-study-notes-download]").count(),1);
     assert.equal(await page.locator("[data-ias37-study-notes-download]").getAttribute("href"),"https://drive.google.com/uc?id=1EvCHwNKFpYP2J3--3wkUpIUl4AfRyaTe&export=download");
     // The verified memo and summary each have one CTA in the header; do not click third-party downloads from CI.
     const memoLinks={
       "ias-16":"https://drive.google.com/uc?id=1YmxS-SrxcpRtqCTnGbqD7uaIVMG_hzBP&export=download",
       "ias-21":"https://drive.google.com/uc?id=1i40GG_Ai6OXxyA8hbK3xyaCc3XTbLj4I&export=download",
       "ias-23":"https://drive.google.com/uc?id=1r7MAyUc4UhTKeeblrzFbbBnM4Y2ODEGG&export=download",
       "ias-36":"https://drive.google.com/uc?id=1kq9IoGpQJJchTWCC4_VlYNexmB9v7d85&export=download",
       "ias-37":"https://drive.google.com/uc?id=1EvCHwNKFpYP2J3--3wkUpIUl4AfRyaTe&export=download",
       "ias-38":"https://drive.google.com/uc?id=1r59Z7e2Z7LkwX8ymnb3B2GCXC3ax0gmy&export=download",
       "ias-40":"https://drive.google.com/uc?id=1UMJsKmlUMmkIjq6jgwo37iCHmDp0FR_z&export=download",
       "ias-41":"https://drive.google.com/uc?id=16UuTfbt_jNXsXchsYaw-j800IF4VkhyM&export=download",
       "ifrs-6":"https://drive.google.com/uc?id=1PZQAErwfvuSuNcwoFkb9VcF1ESzTax37&export=download",
       "ias-10":"https://drive.google.com/uc?id=1v_hU3IQCpJWRGN7w1b_yPglqNRUlihbo&export=download"
     };
     const summaryLinks={
       "ias-16":"https://drive.google.com/uc?id=1Vlw9YbyE449TcEZcEPqpNcvkvnBV-nHo&export=download",
       "ias-21":"https://drive.google.com/uc?id=1F9sIwGnx7SbDfjrbrazFCBEhG7i6SMcm&export=download",
       "ias-23":"https://drive.google.com/uc?id=1B51gCMIoRCyHpIzj16K_jC8XqBwoHq6L&export=download",
       "ias-36":"https://drive.google.com/uc?id=1tex3q0NMjuC3DK1hX8N4qNfF4AQPnnHl&export=download",
       "ias-37":"https://drive.google.com/uc?id=1bp7YnNEIwggoTJoStwCD8kzcwjsJ6k_6&export=download",
       "ias-38":"https://drive.google.com/uc?id=17i70vL2vMIoT-c7tEkutdGtuGWsdr2X8&export=download",
       "ias-40":"https://drive.google.com/uc?id=1I-FiwyEdeG34xa-5zJWC9gUE9PM3IjQm&export=download",
       "ias-41":"https://drive.google.com/uc?id=1IdXJ-oaMFNVVy1dtY2GAhvZYl24jBthz&export=download",
       "ifrs-6":"https://drive.google.com/uc?id=1NhIXuBvbAMwhvC_1cfRW7xycunKM3jK9&export=download",
       "ias-10":"https://drive.google.com/uc?id=16SsCdD-jtI4lKL4HmFYOsZpbkhL2aCBp&export=download"
     };
     const memoHeader=async(slug,expectedHref)=>{
       const memo=page.locator("[data-standard-memo-download]");
       await memo.waitFor();
       assert.equal(await memo.count(),1);
       assert.equal(await page.locator("#standard-guide [data-standard-memo-download]").count(),1);
       assert.equal(await memo.getAttribute("href"),expectedHref);
       const code=slug.toUpperCase().replace("-"," ");
       assert.equal(await memo.getAttribute("data-standard-memo-download"),code);
       assert.equal((await memo.innerText()).trim(),lang==="ar"?`تنزيل مذكرة شرح ${code} (PDF)`:`Download ${code} study notes (PDF)`);
       assert.ok(await memo.evaluate(el=>!getComputedStyle(el).textDecorationLine.includes("underline")));
       const summary=page.locator("[data-standard-summary-download]");
       if(summaryLinks[slug]){
         await summary.waitFor();
         assert.equal(await summary.count(),1);
         assert.equal(await page.locator("#standard-guide [data-standard-summary-download]").count(),1);
         assert.equal(await summary.getAttribute("href"),summaryLinks[slug]);
         assert.equal(await summary.getAttribute("data-standard-summary-download"),code);
         assert.equal((await summary.innerText()).trim(),lang==="ar"?`تنزيل مختصر ${code} (PDF)`:`Download ${code} summary (PDF)`);
         assert.equal(await summary.getAttribute("class"),await memo.getAttribute("class"));
         assert.ok(await summary.evaluate(el=>el.previousElementSibling?.hasAttribute("data-standard-memo-download")&&!getComputedStyle(el).textDecorationLine.includes("underline")));
         assert.ok(await summary.isVisible());
       }else{
         assert.equal(await summary.count(),0,"No summary download without a supplied summary PDF");
       }
       await checkOverflow(page);
       if(lang==="ar") {
         await page.locator("#standard-guide").scrollIntoViewIfNeeded();
         await page.screenshot({path:path.join(out,"header-"+slug+"-"+width+".png")});
       }
     };
     await memoHeader("ias-37",memoLinks["ias-37"]);
     for(const slug of ["ias-16","ias-21","ias-23","ias-36","ias-38","ias-40","ias-41","ifrs-6","ias-10"]){
       await page.goto(new URL("/library/standards/"+slug,origin).href,{waitUntil:"domcontentloaded",timeout:90000});
       await page.waitForFunction(l=>document.documentElement.lang===l,lang,{timeout:15000});
       await memoHeader(slug,memoLinks[slug]);
     }
     await page.goto(new URL("/library/standards",origin).href,{waitUntil:"networkidle",timeout:90000});
     await page.waitForFunction(l=>document.documentElement.lang===l,lang,{timeout:15000});
     const outside=page.locator('[data-dipifr-scope-tab="extra"]');await outside.press("Enter");
     await page.locator('[data-dipifr-standard-code="IAS 1"] a[aria-label]').press("Enter");await page.waitForURL(u=>u.pathname==="/library/standards/ias-1");
     await page.locator("#standard-guide").waitFor();await checkOverflow(page);
     assert.equal(await page.locator("[data-standard-memo-download]").count(),0,"No placeholder for standards without a verified memo");
     assert.equal(await page.locator("[data-standard-summary-download]").count(),0,"No placeholder for standards without a summary PDF");
     await page.goto(new URL("/library/standards",origin).href,{waitUntil:"networkidle",timeout:90000});await page.waitForFunction(l=>document.documentElement.lang===l,lang,{timeout:15000});
     rows.push({stage,width,lang,exam:33,extra:10,links:partitions,overflow:0});
    }
   }
   assert.deepEqual(errors,[]);
  }finally{await context.close();}
 }
}finally{await browser.close();await fs.writeFile(path.join(out,stage+".json"),JSON.stringify(rows,null,2));}
assert.equal(rows.length,6);
if(stage==="after"){
 const before=JSON.parse(await fs.readFile(path.join(out,"before.json"),"utf8"));assert.equal(before.length,6);
 for(const current of rows){const previous=before.find(r=>r.width===current.width&&r.lang===current.lang);assert.deepEqual(sorted([...current.links.exam,...current.links.extra]),sorted(previous.links),"All original routes preserved across both tabs");}
 console.log("6/6 bilingual viewport journeys; 33/10 exact partition, all 43 original routes retained; filters, source links, notes, summaries and direct navigation verified.");
}else console.log("6/6 original baseline journeys, all 43 catalogue links recorded.");
