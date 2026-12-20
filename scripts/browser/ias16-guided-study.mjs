import assert from "node:assert/strict";
import { chromium } from "playwright";

const rootUrl = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1","localhost","[::1]"].includes(rootUrl.hostname));
const origin = rootUrl.origin;
const brow = await chromium.launch({headless:true});
try {
  for (const width of [360,390,1280]) {
    for (const lang of ["ar","en"]) {
      const page = await brow.newPage({viewport:{width,height:850}, locale:lang});
      await page.addInitScript(lang=>localStorage.setItem("accounting-library-ifrs-language-v1",lang),lang);
      await page.goto(origin+"/library/standards/ias-16",{waitUntil:"networkidle"});
      const scope = page.locator("[data-ias16-study-page]");
      const book = scope.locator(`[data-ias16-workbook][lang=${lang}]`);
      await book.waitFor();
      assert.equal(await book.getAttribute("dir"),lang==="ar"?"rtl":"ltr");
      const map = book.locator("#ias16-mind-map");
      const blue = book.locator("#ias16-lifecycle-blueprint");
      const cover = book.locator("#ias16-study-cover");
      const exam = book.locator("#ias16-written-exam");
      const quick = book.locator("#ias16-quick-review");
      for (const item of [map,blue,cover,exam,quick]) assert.equal(await item.count(),1);
      const mapLink = scope.locator('header#standard-guide a[href="#ias16-mind-map"]');
      await mapLink.press("Enter");
      await page.waitForURL(address=>address.hash==="#ias16-mind-map");
      const mobileMap = map.locator("details > summary").first();
      if (width<600 && await mobileMap.count() && await mobileMap.isVisible()) await mobileMap.press("Enter");
      const links = await map.locator('a[href^="#"]').evaluateAll(elements=>elements.map(el=>el.hash.slice(1)));
      assert.equal(await map.locator("[data-ias16-map-branch]").count(),7);
      assert.equal(new Set(links).size,9, "Nine worksheet anchors in seven linked branches");
      assert.ok(await page.evaluate(ids=>ids.every(id=>document.getElementById(id)), links), "All map links resolve");
      assert.equal(await book.locator("[data-ias16-html-sheet]").count(),9);
      assert.equal(await book.locator("[data-ias16-exam-trap]").count(),9);
      const branches = await blue.locator('a[href^="#"]').evaluateAll(elements=>elements.map(el=>el.hash.slice(1)));
      assert.ok(branches.length>=8);
      assert.ok(await page.evaluate(ids=>ids.every(id=>document.getElementById(id)),branches),"Every blueprint choice lands on a valid step or reference");
      const firstNo = blue.locator("ol > li").first().locator("a").nth(1);
      const noTarget = await firstNo.getAttribute("href");
      await firstNo.press("Enter");
      await page.waitForURL(address=>address.hash===noTarget);
      const cases=book.locator("[data-ias16-exam-case]");
      assert.equal(await cases.count(),2);
      for(const [i, marks, minutes, checks] of [[0,8,"14:24",["280,000","13,000","267,000"]],[1,12,"21:36",["44,000","148,500","5,800"]]]) {
        const practice=cases.nth(i);
        const initial=await practice.innerText();
        assert.ok(initial.includes(minutes) && initial.includes(String(marks)));
        assert.ok(checks.every(x=>!initial.includes(x)),"Case solution is not visible before reveal");
        const reveal=practice.locator("[data-ias16-exam-reveal]");
        const control=reveal.locator("summary");
        assert.equal(await reveal.evaluate(el=>el.open),false);
        await control.press("Enter");
        assert.equal(await reveal.evaluate(el=>el.open),true);
        const show=reveal.locator("[data-ias16-show]");
        const explain=reveal.locator("[data-ias16-explain]");
        assert.ok(await show.evaluate(el=>Boolean(el.compareDocumentPosition(el.parentElement.querySelector("[data-ias16-explain]")) & Node.DOCUMENT_POSITION_FOLLOWING)));
        assert.match(await show.innerText(),/SHOW/);
        assert.match(await explain.innerText(),/EXPLAIN/);
        const totals=[0,0];
        for(const row of await show.locator("table tbody tr").all()){
          const values=await row.locator("td").allTextContents();
          assert.equal(values.length,2);
          for(let j=0;j<2;j++)totals[j]+=Number(values[j].replace(/[^0-9.]/g,""));
        }
        assert.ok(totals[0]>0);
        assert.equal(totals[0],totals[1]);
        const revealText=await reveal.innerText();
        for(const check of checks) assert.ok(revealText.includes(check), "Expected independent answer "+check);
        const rubric=await reveal.locator("[data-written-rubric] li bdi").allTextContents();
        assert.equal(rubric.reduce((a,b)=>a+Number(b),0),marks);
        await control.press("Enter");
      }
      assert.equal(await quick.locator("[data-ias16-recall-card]").count(),10);
      assert.equal(await quick.locator("[data-ias16-calculation-card]").count(),2);
      for(const q of await quick.locator("[data-ias16-recall-card], [data-ias16-calculation-card]").all()){
        const detail=q.locator("details");
        const control=detail.locator("summary");
        assert.equal(await detail.evaluate(el=>el.open),false);
        await control.press("Enter");
        assert.equal(await detail.evaluate(el=>el.open),true);
        await control.press("Enter");
      }
      if(width===390) {
        const iframe=quick.locator("[data-ias16-print-frame]");
        const src=await iframe.getAttribute("srcdoc");
        assert.ok(src && src.includes("@page { size: A4"));
        await iframe.evaluate(el=>{el.contentWindow.print=()=>{el.dataset.printInvoked="true"};});
        await quick.locator("[data-ias16-print-button]").click();
        assert.equal(await iframe.getAttribute("data-print-invoked"),"true","Print control opens isolated sheet, not the page");
        const sheet=await brow.newPage();
        await sheet.setContent(src,{waitUntil:"load"});
        assert.equal(await sheet.locator("tbody tr").count(),7);
        const pdf=await sheet.pdf({preferCSSPageSize:true, printBackground:true, path:process.env.IAS16_PDF_PREFIX?process.env.IAS16_PDF_PREFIX+"-"+lang+".pdf":undefined});
        assert.equal((pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)??[]).length,1,"One printable A4 page in "+lang);
        await sheet.close();
      }
      assert.ok(await scope.locator('header#standard-guide a[data-ias16-study-notes-download]').count(), "Existing notes download stays intact");
      const visibleUnderlines = await scope.locator("a, ins, u, [class*='underline']").evaluateAll(elements=>elements.filter(el=>getComputedStyle(el).textDecorationLine.includes("underline")).map(el=>el.textContent?.trim()));
      assert.deepEqual(visibleUnderlines,[]);
      await page.keyboard.press("Tab");
      await mapLink.focus();
      const focus = await mapLink.evaluate(el=>[el.matches(":focus-visible"),getComputedStyle(el).outlineStyle,parseFloat(getComputedStyle(el).outlineWidth)]);
      assert.ok(focus[0]&&focus[1]!=="none"&&focus[2]>=2);
      for (const item of [map,blue,cover,exam,quick]) assert.ok(await item.evaluate(el=>el.scrollWidth<=el.clientWidth+1), "No clipping in following section: "+await item.getAttribute("id"));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"No page horizontal overflow");
      const firstChip=book.locator("[data-ias16-exam-keywords] a").first();
      assert.equal(await book.locator("[data-ias16-exam-keywords] a").count(),6);
      await firstChip.click();
      await page.waitForURL(url=>url.pathname==="/library/glossary"&&url.searchParams.get("standard")==="ias-16"&&!!url.searchParams.get("q"));
      assert.ok(Number(await page.locator("[data-glossary-count]").getAttribute("data-glossary-count"))>0,"Chip finds a live glossary result");
      await page.close();
      console.log(`PASS IAS 16 ${lang} ${width}px: entry, map links, all sheets, exam, quick review, no underlines & keyboard focus`);
    }
  }
} finally { await brow.close(); }
