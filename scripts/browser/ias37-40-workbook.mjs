import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { chromium } from "playwright";
import { iasProvisionPropertyTopicWorkbooks } from "../../src/components/library/ias-provision-property-topic-workbooks.ts";

const stage = process.env.IFRS_WORKBOOK_STAGE ?? "after";
assert.ok(["before","after"].includes(stage));
// Explicitly distinguish the reconciled live base from the historical pre-#654 pinned baseline.
const baseNotesExpected=process.env.IFRS_BASE_NOTES_EXPECTED??"absent";
assert.ok(["present","absent"].includes(baseNotesExpected));
const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1","localhost","[::1]"].includes(origin.hostname));
const out=path.resolve("artifacts/ias37-40-workbook");
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true});
const result=[];
const standardKey="accounting-library-ifrs-language-v1";
const cmaKey="accounting-library-cma-language-v1";
const ids=["dipifr-standard-cheat-sheet","summary","scope","accounting","presentation","workflow","pitfalls","expanded-study","example","practice-cases","checklist","sources"];
const align=el=>{
  const header=document.querySelector("[data-library-header]")?.getBoundingClientRect().height??0;
  const nav=document.querySelector("[data-study-navigation][data-sticky='true']")?.getBoundingClientRect().height??0;
  window.scrollTo({top:Math.max(0,scrollY+el.getBoundingClientRect().top-header-nav-20),behavior:"instant"});
};
const getHashes=async (page,code)=>Object.fromEntries(await Promise.all(ids.map(async id=>{
  const section=page.locator("#"+id);
  assert.equal(await section.count(),1,"Existing section "+id+" retained");
  return [id,createHash("sha256").update((await section.innerText()).replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)%16)).replace(/\s+/g," ").trim()).digest("hex")];
})));
const toNumber=text=>Number(text.replace(/[٠-٩۰-۹]/g,digit=>String(digit.charCodeAt(0)%16)).replace(/[^\d]/g,""));
const noOverflow=async page=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Page horizontal overflow");
const noUnderline=async locator=>assert.ok(await locator.evaluateAll(es=>es.every(e=>!getComputedStyle(e).textDecorationLine.includes("underline"))),"New links use button style without underlines");
try{
for(const width of [360,390,1440]){
 for(const [code,slug] of [["IAS 37","ias-37"],["IAS 40","ias-40"]]){
  const context=await browser.newContext({viewport:{width,height:900},isMobile:width<500,hasTouch:width<500});
  await context.route("**/*",route=>{try{if(new URL(route.request().url()).origin===origin.origin)return route.continue();}catch{}return route.abort();});
  const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(/Encountered two children with the same key/.test(m.text()))errors.push(m.text());});
  const url=new URL("/library/standards/"+slug,origin).href;
  const workbook=page.locator("[data-ifrs-topic-workbook]");
  try{
    await page.goto(url,{waitUntil:"networkidle",timeout:90000});
    await page.locator("#standard-guide h1").waitFor({timeout:60000});
    const defaultLang="ar";
    await page.waitForFunction(lang=>document.documentElement.lang===lang,defaultLang);
    assert.equal(await page.evaluate(k=>localStorage.getItem(k),standardKey),null,"Fresh browser has no saved study choice");
    const languages=["ar","en"];
    for(const lang of languages){
      if(await page.evaluate(()=>document.documentElement.lang)!==lang){
        await page.getByRole("button",{name:lang==="ar"?"التبديل إلى العربية":"Switch to English",exact:true}).click();
        await page.waitForFunction(l=>document.documentElement.lang===l,lang);
      }
      await noOverflow(page);
      const hashes=await getHashes(page,code);
      const row={stage,width,code,lang,hashes,defaultLang,topics:0,cases:0,journals:0,formulaRows:0,glossary:0,overflow:0};
      const partial=page.locator("#dipifr-standard-cheat-sheet");assert.equal(await partial.count(),1,"Original #648 cheat sheet present");
      const noteSelector=code==="IAS 37"?"[data-ias37-study-notes-download]":"[data-ias40-study-notes-download]";
      const notes=page.locator(noteSelector);
      const expectedHref=code==="IAS 37"?"https://drive.google.com/uc?id=1EvCHwNKFpYP2J3--3wkUpIUl4AfRyaTe&export=download":"https://drive.google.com/uc?id=1UMJsKmlUMmkIjq6jgwo37iCHmDp0FR_z&export=download";
      if(stage==="before"){
        if(baseNotesExpected==="present"){
          assert.equal(await page.locator("[data-ias37-study-notes-download],[data-ias40-study-notes-download]").count(),1,"Reconciled base retains exactly one correct #654 study note action");
          assert.equal(await notes.count(),1);assert.ok(await notes.isVisible());
          assert.equal(await notes.getAttribute("href"),expectedHref);assert.equal((await notes.innerText()).trim(),lang==="ar"?`تنزيل مذكرة شرح ${code} (PDF)`:`Download ${code} study notes (PDF)`);
          assert.ok(await notes.evaluate(el=>Boolean(el.compareDocumentPosition(document.querySelector("#dipifr-standard-cheat-sheet"))&Node.DOCUMENT_POSITION_FOLLOWING)),"Original #654 hero action precedes partial cheat sheet in reconciled baseline");
          row.baselineNotes="present";row.baselineNoteHref=expectedHref;
        }else{
          assert.equal(await page.locator("[data-ias37-study-notes-download],[data-ias40-study-notes-download]").count(),0,"Historical pinned base predates independent #654 owner merge");
          row.baselineNotes="absent";
        }
        assert.equal(await workbook.count(),0,"Baseline lacks the approved workbook");
        assert.equal(await page.locator("[data-ifrs-topic-blueprint], #dipifr-glossary, [data-ifrs-topic-sheet]").count(),0);
        await page.screenshot({path:path.join(out,`before-${slug}-${width}-${lang}.png`)});
      }else{
        await workbook.waitFor({timeout:60000});
        await page.locator(`[data-ifrs-topic-workbook][lang="${lang}"]`).waitFor();
        assert.equal(await workbook.getAttribute("dir"),lang==="ar"?"rtl":"ltr");
        assert.equal(await workbook.getAttribute("data-ifrs-topic-workbook"),code);
        assert.ok(await page.evaluate(()=>Boolean(document.querySelector("#ifrs-topic-workbook").compareDocumentPosition(document.querySelector("#summary"))&Node.DOCUMENT_POSITION_FOLLOWING)),"Workbook precedes existing guide");
        assert.equal(await page.locator("#standard-guide a[href='#ifrs-topic-workbook']").count(),1);
        assert.equal(await page.locator("[data-ias37-study-notes-download],[data-ias40-study-notes-download]").count(),1,"Exactly one correct #654 study note action");
        assert.equal(await notes.count(),1);assert.ok(await notes.isVisible());
        assert.equal(await notes.getAttribute("href"),expectedHref);assert.equal((await notes.innerText()).trim(),lang==="ar"?`تنزيل مذكرة شرح ${code} (PDF)`:`Download ${code} study notes (PDF)`);
        assert.equal(await page.locator("#standard-guide "+noteSelector).count(),1,"Verified PDF action appears exactly once in the standard header");
        assert.ok(await notes.evaluate(el=>Boolean(el.compareDocumentPosition(document.querySelector("#ifrs-topic-workbook"))&Node.DOCUMENT_POSITION_FOLLOWING)&&Boolean(el.compareDocumentPosition(document.querySelector("#dipifr-standard-cheat-sheet"))&Node.DOCUMENT_POSITION_FOLLOWING)),"Header notes action precedes both retained cheat-sheet layers");
        await notes.evaluate(align);await page.screenshot({path:path.join(out,`after-${slug}-${width}-${lang}-notes.png`)});
        const blueprint=workbook.locator("[data-ifrs-topic-blueprint]");
        assert.equal(await blueprint.locator("ol").first().locator("li").count(),5);
        const topics=iasProvisionPropertyTopicWorkbooks[code];
        const expected=topics.map(x=>x.sheet.id);
        assert.deepEqual(await workbook.locator("[data-ifrs-topic-sheet]").evaluateAll(els=>els.map(x=>x.id)),expected);
        assert.deepEqual(await blueprint.locator("[data-ifrs-topic-jump]").evaluateAll(els=>els.map(x=>x.hash.slice(1))),expected);
        assert.ok(await workbook.locator("a[href^='#']").evaluateAll(links=>links.every(a=>document.querySelector(a.hash))),"All internal anchors resolve");
        assert.equal(await workbook.locator('a[href="#practice-cases"]').count(),1,"Existing open-practice link retained");
        await noUnderline(workbook.locator("a"));
        await blueprint.evaluate(align);
        await page.screenshot({path:path.join(out,`after-${slug}-${width}-${lang}-blueprint.png`)});
        for(const {sheet,review} of topics){
          const jump=blueprint.locator(`[data-ifrs-topic-jump="${sheet.id}"]`);
          await jump.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
          await jump.press("Enter");
          await page.waitForFunction(id=>document.activeElement?.id===id,sheet.id);
          assert.equal(await page.locator("#ifrs-topic-workbook").count(),1,"Workbook remains globally unique after anchor navigation");
          assert.equal(await page.locator("#dipifr-standard-cheat-sheet").count(),1,"Original partial remains globally unique after anchor navigation");
          const matchingIds=await page.evaluate(id=>Array.from(document.querySelectorAll("[id]")).filter(e=>e.id===id).map(e=>({tag:e.tagName,dir:e.getAttribute("dir"),outer:e.outerHTML.slice(0,220)})),sheet.id);
          assert.equal(matchingIds.length,1,"Topic anchor must be globally unique: "+sheet.id+" "+JSON.stringify(matchingIds));
          assert.equal(matchingIds[0].dir,lang==="ar"?"rtl":"ltr");
          const section=workbook.locator(`[data-ifrs-topic-sheet][id="${sheet.id}"]`);
          assert.equal(await section.count(),1,"Unique topic belongs to workbook");
          assert.equal(await section.locator("[data-ifrs-topic-exam]").innerText(),review.exam[lang]);
          const items=section.locator("[data-ifrs-topic-case]");
          assert.equal(await items.count(),sheet.cases.length);
          for(let caseIndex=0;caseIndex<sheet.cases.length;caseIndex++){
          const item=items.nth(caseIndex); const mode=review.entryModes[caseIndex];
          assert.equal(await item.getAttribute("data-ifrs-topic-entry-mode"),mode);
          const show=item.locator("[data-ifrs-topic-show]"),explain=item.locator("[data-ifrs-topic-explain]");
          assert.equal(await show.isVisible(),false);
          await item.locator("summary").press("Enter");
          await show.waitFor();
          assert.ok(await explain.isVisible());
          assert.ok(await item.evaluate(el=>Boolean(el.querySelector("[data-ifrs-topic-show]").compareDocumentPosition(el.querySelector("[data-ifrs-topic-explain]"))&Node.DOCUMENT_POSITION_FOLLOWING)));
          const formulas=show.locator("[data-ifrs-topic-formula]");
          assert.deepEqual(await formulas.allTextContents(),sheet.cases[caseIndex].calculation.filter(x=>"math" in x).map(x=>x.math));
          assert.ok(await formulas.evaluateAll(els=>els.every(e=>e.dir==="ltr"&&getComputedStyle(e).unicodeBidi==="isolate")));
          const dr=sheet.cases[caseIndex].journals.reduce((n,r)=>n+r.debit,0),cr=sheet.cases[caseIndex].journals.reduce((n,r)=>n+r.credit,0);
          assert.equal(dr,cr);
          if(mode==="adjustment") assert.ok(await item.locator("[data-ifrs-topic-worksheet-note]").isVisible());
          const report=review.reports[caseIndex];
          if(report){const table=item.locator("[data-ifrs-topic-report]");assert.ok(await table.isVisible());assert.deepEqual(await table.locator("[data-ifrs-report-value]").evaluateAll(es=>es.map(e=>Number(e.getAttribute("data-ifrs-report-value")))),report.rows.flatMap(r=>r.values));assert.ok(await item.evaluate(el=>Boolean(el.querySelector("[data-ifrs-topic-report]").compareDocumentPosition(el.querySelector("[data-ifrs-topic-explain]"))&Node.DOCUMENT_POSITION_FOLLOWING)));}
          else assert.equal(await item.locator("[data-ifrs-topic-report]").count(),0);
          if(mode!=="reconciliation"){
          assert.equal(Number(await item.locator("[data-journal-debit]").getAttribute("data-journal-debit")),dr);
          assert.equal(Number(await item.locator("[data-journal-credit]").getAttribute("data-journal-credit")),cr);
          const rendered=[];for(const journalRow of await item.locator("table:not([data-ifrs-topic-report]) tbody tr").all()) rendered.push((await journalRow.locator("td").allTextContents()).map(toNumber));
          assert.deepEqual(rendered,sheet.cases[caseIndex].journals.map(r=>[r.debit,r.credit]),"Exact displayed bilingual journal entries");
          assert.ok(await item.evaluate(el=>Boolean(el.querySelector("[data-journal-debit]").compareDocumentPosition(el.querySelector("[data-ifrs-topic-explain]"))&Node.DOCUMENT_POSITION_FOLLOWING)));
          row.journals++;
          }else{assert.equal(await item.locator("[data-journal-debit]").count(),0);assert.ok(await item.locator("[data-ifrs-topic-reconciliation]").isVisible());}
          assert.equal(await explain.locator("p").first().innerText(),review.working[caseIndex].why[lang]);
          if((sheet.id===expected[1]||sheet.id==="ias37-onerous-contracts"||sheet.id==="ias40-transfers-into-fv")&&caseIndex===0){
            await show.evaluate(align);
            await page.screenshot({path:path.join(out,`after-${slug}-${width}-${lang}-${sheet.id}-worked.png`)});
          }
          await item.locator("summary").press("Enter");assert.equal(await show.isVisible(),false);
          await noOverflow(page);
          row.cases++;row.formulaRows+=await formulas.count();
          }
          row.topics++;
        }
        const glossary=workbook.locator("[data-ifrs-topic-glossary]");
        const terms=glossary.locator("[id^='dipifr-term-']");
        assert.equal(await terms.count(),12);row.glossary=12;
        const firstTerm=terms.first();const term=await firstTerm.getAttribute("id");
        const glossaryId=term.replace("dipifr-term-","glossary-");
        const toIndex=firstTerm.locator(`a[href$="#${glossaryId}"]`);
        await toIndex.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
        await toIndex.press("Enter");await page.waitForURL(a=>a.pathname==="/library/glossary"&&a.searchParams.get("standard")===slug&&a.hash==="#"+glossaryId);
        await page.locator("#"+glossaryId).waitFor();
        assert.equal(await page.locator("[data-glossary-count]").getAttribute("data-glossary-count"),"12");
        assert.equal(await page.locator("#dipifr-glossary-standard").inputValue(),slug);
        await noUnderline(page.locator("#"+glossaryId+" a"));
        const back=page.locator(`#${glossaryId} a[href$="#${term}"]`);
        await back.press("Enter");await page.waitForURL(a=>a.pathname===new URL(url).pathname&&a.hash==="#"+term);
        await page.locator("#"+term).waitFor();
        await page.waitForFunction(id=>document.activeElement?.id===id,term);
        const savedBeforeReload=await page.evaluate(k=>localStorage.getItem(k),standardKey);
        if(lang==="en") assert.equal(savedBeforeReload,"en","Explicit English choice saved before reload");
        if(savedBeforeReload!==null) assert.equal(savedBeforeReload,lang);
        await page.goto(url,{waitUntil:"networkidle",timeout:90000});
        assert.equal(await page.evaluate(k=>localStorage.getItem(k),standardKey),savedBeforeReload,"Saved preference persists across document reload");
        // The server renders Arabic by default; the client restores a saved choice in useEffect.
        // Wait for actual hydrated language in both the document and workbook, not network idle alone.
        await page.waitForFunction(expected=>{
          const workbook=document.querySelector("[data-ifrs-topic-workbook]");
          const dir=expected==="ar"?"rtl":"ltr";
          return document.documentElement.lang===expected && document.documentElement.dir===dir && workbook?.getAttribute("lang")===expected && workbook?.getAttribute("dir")===dir;
        },lang,{timeout:15000});
        assert.equal(await page.evaluate(()=>document.documentElement.lang),lang,"Study language persists over reload/navigation");
        assert.equal(await workbook.getAttribute("lang"),lang,"Rendered study content restores saved language");
        assert.equal(await page.locator("#ifrs-topic-workbook").count(),1);
        assert.equal(await page.locator("#dipifr-standard-cheat-sheet").count(),1);
        assert.equal(await page.evaluate(k=>localStorage.getItem(k),standardKey),savedBeforeReload,"Hydration preserves saved preference");
        if(lang==="en")assert.equal(await page.evaluate(k=>localStorage.getItem(k),standardKey),"en");
        assert.equal(await page.evaluate(k=>localStorage.getItem(k),cmaKey),null,"Never changes CMA preference");
      }
      assert.deepEqual(errors,[]);
      result.push(row);
      console.log("WORKBOOK",JSON.stringify({stage,width,code,lang,topics:row.topics,cases:row.cases,journals:row.journals,glossary:row.glossary}));
    }
  }finally{await context.close();}
 }
}
}finally{await fs.writeFile(path.join(out,stage+".json"),JSON.stringify(result,null,2));await browser.close();}
assert.equal(result.length,12);
if(stage==="after"){
 const before=JSON.parse(await fs.readFile(path.join(out,"before.json"),"utf8"));
 assert.equal(before.length,12);
 for(const current of result){
  const original=before.find(record=>record.width===current.width&&record.code===current.code&&record.lang===current.lang);
  assert.deepEqual(current.hashes,original.hashes,"Detailed guide content must remain unchanged");
  assert.equal(current.topics,({"IAS 37":9,"IAS 40":8})[current.code]);assert.equal(current.cases,({"IAS 37":13,"IAS 40":13})[current.code]);assert.equal(current.journals,({"IAS 37":11,"IAS 40":11})[current.code]);assert.equal(current.glossary,12);
 }
 console.log("12/12 bilingual viewport combinations; 156/156 original interactive cases including 132 balanced journal sets; 144/144 existing section text hashes unchanged including original partial cheat sheets; glossary links and Arabic-first/English persistence verified.");
}else console.log("12/12 baseline combinations: approved IAS 37/40 full workbooks, blueprint and glossary anchors absent; existing section hashes recorded.");
