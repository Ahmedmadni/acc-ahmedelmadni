import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const origin = new URL(process.env.CMA_SMOKE_URL || "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname));
const url = pathname => new URL(pathname, origin).href;
const out = path.resolve("artifacts/cma-browser/dipifr-mock-exam");
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {}) });
const evidence = [];
const key = "dipifr-mock-attempt-v1:dipifr-mock-01";
const getSaved = page => page.evaluate(key => JSON.parse(localStorage.getItem(key) || "null"), key);

async function fixture(width) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, acceptDownloads: true });
  await context.route("**/*", route => new URL(route.request().url()).origin === origin.origin ? route.continue() : route.abort());
  const page = await context.newPage();
  const requests = [];
  const errors = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));
  return { context, page, requests, errors };
}
async function waitHydrated(page) {
  await page.waitForLoadState("networkidle");
}
async function assertNoOverflow(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Document must not overflow horizontally");
}
async function assertHidden(page, requests) {
  assert.equal(await page.locator("[data-mock-solutions]").count(), 0, "No answer key in ordinary exam view");
  assert.ok(!requests.some(request => /dipifr-mock-solution-(?:0[1-9]|[12][0-9]|30)/.test(request)), "No solution import before submission");
}
async function selectTab(page, width, tab) {
  await page.locator(width < 900 ? `[data-mock-mobile-tab="${tab}"]` : `[data-mock-desktop-tab="${tab}"]`).click();
}
async function start(page, mode = "timed") {
  await page.goto(url("/library/dipifr-exams"), { waitUntil: "networkidle" });
  await page.locator("[data-mock-choose='1']").click();
  await page.locator(`input[name="dipifr-mode"][value="${mode}"]`).check();
  if (mode === "single") await page.getByLabel("اختر السؤال المنفرد").selectOption("q3");
  await page.locator("[data-mock-start]").click();
  await page.locator("[data-mock-attempt]").waitFor();
}

try {
  for (const width of [360, 390, 1440]) {
    const { context, page, requests, errors } = await fixture(width);
    try {
      // Discoverable under Professional Certifications, not a hidden direct URL.
      await page.goto(url("/library/certifications"), { waitUntil: "networkidle" });
      await page.locator('[data-dipifr-library-link="mock-exams"]').click();
      await page.waitForURL("**/library/dipifr-exams");
      await page.locator("[data-dipifr-catalog]").waitFor();
      await waitHydrated(page);
      assert.equal(await page.locator("[data-dipifr-model-card]").count(), 30);
      assert.equal(await page.locator("[data-mock-choose]").count(), 30);
      assert.equal(await page.locator("[data-dipifr-mock]").getAttribute("dir"), "rtl");
      assert.equal(await page.locator("body").getByRole("button", {name:"Open notebook"}).count(), 0);
      await assertNoOverflow(page);
      await page.waitForFunction(() => scrollY <= 1);
      await page.screenshot({ path: path.join(out, `catalog-${width}.png`), fullPage: false });
      await page.locator("[data-mock-choose='1']").click();
      assert.equal(await page.locator("input[name='dipifr-mode']").count(), 3);
      await page.screenshot({ path: path.join(out, `start-${width}.png`), fullPage: false });
      await page.locator("[data-mock-start]").click();
      await page.locator("[data-mock-attempt]").waitFor();
      const initial = await getSaved(page);
      assert.equal(initial.deadlineAt - initial.startedAt, 195 * 60_000);
      assert.match(await page.locator("[data-mock-timer]").innerText(), /03:1[45]:\d{2}/);
      assert.equal(await page.locator("[data-mock-question]").count(), 4);
      await page.waitForFunction(() => scrollY <= 1);
      assert.ok(await page.locator(".dm-exam-bar").evaluate(el => Math.abs(el.getBoundingClientRect().top) <= 1));
      assert.equal(await page.locator(".dm-requirement").count(), 1, "Q1 has one 25-mark requirement");
      assert.equal(await page.locator(".dm-exhibit").count(), 5, "Q1 has five original exhibits");
      assert.equal(await page.locator(".dm-question-document").getAttribute("lang"), "en");
      await assertHidden(page, requests);
      assert.equal(await page.locator("[data-mock-reveal],[data-mock-practice-reveal]").count(),0);
      await assertNoOverflow(page);
      await page.screenshot({ path: path.join(out, `question-${width}.png`), fullPage: false });
      if (width < 900) {
        await page.evaluate(() => scrollTo({top:1000,behavior:"instant"}));
        assert.ok(await page.locator(".dm-exam-bar").evaluate(el => Math.abs(el.getBoundingClientRect().top) <= 1), "Timer stays flush at top during mobile reading");
      }

      if (width < 900) {
        await selectTab(page, width, "answer");
        assert.equal(await page.locator(".dm-question-pane").isVisible(), false);
      } else {
        assert.equal(await page.locator(".dm-question-pane").isVisible(), true);
        assert.equal(await page.locator(".dm-answer-pane").isVisible(), true);
      }
      const editor = page.locator(".dm-editor:visible");
      await editor.click();
      await page.keyboard.type("Original workings");
      await page.keyboard.press("Enter");
      await page.keyboard.type("Second sentence");
      assert.match(await page.locator(".dm-words").innerText(), /4\s/);
      await page.getByLabel("عنوان فرعي", { exact: true }).click();
      assert.ok(await editor.locator("h2").count());
      await page.getByLabel("قائمة نقطية", { exact: true }).click();
      assert.ok(await editor.locator("ul").count());
      await page.getByLabel("جدول 3 × 3", { exact: true }).click();
      assert.ok(await editor.locator("table").count());
      await page.getByLabel("تراجع", { exact: true }).click();
      assert.equal(await editor.locator("table").count(), 0);
      await page.getByLabel("إعادة", { exact: true }).click();
      assert.equal(await editor.locator("table").count(), 1);
      await page.locator("[data-mock-question='2']").click();
      if (width < 900) await selectTab(page,width,"answer");
      const partIds = await page.locator("[data-mock-part]").evaluateAll(items => items.map(item => item.dataset.mockPart));
      assert.ok(partIds.length > 1, "Q2 has independently navigable subparts");
      await editor.fill("Q2 part one separately");
      await page.locator(`[data-mock-part="${partIds[1]}"]`).click();
      await editor.fill("Q2 part two separately");
      await page.locator(`[data-mock-part="${partIds[0]}"]`).click();
      assert.match(await editor.innerText(), /Q2 part one separately/);
      assert.doesNotMatch(await editor.innerText(), /Q2 part two separately/);
      await page.locator("[data-mock-question='1']").click();
      if (width < 900) await selectTab(page,width,"answer");
      assert.match(await editor.innerText(), /Original workings/);
      await assertNoOverflow(page);
      await page.screenshot({ path: path.join(out, `answer-${width}.png`), fullPage: false });

      await selectTab(page, width, "calculations");
      await page.getByLabel("A1",{exact:true}).fill("12");
      await page.getByLabel("A2",{exact:true}).fill("8");
      await page.getByLabel("B1",{exact:true}).fill("=SUM(A1:A2)");
      await page.getByLabel("B2",{exact:true}).fill("=(B1+4)*3/2-5");
      await page.getByLabel("C1",{exact:true}).fill("=B2/0");
      await page.getByLabel("D1",{exact:true}).focus();
      assert.equal(await page.getByLabel("B1",{exact:true}).inputValue(), "20");
      assert.equal(await page.getByLabel("B2",{exact:true}).inputValue(), "31");
      assert.equal(await page.getByLabel("C1",{exact:true}).inputValue(), "#DIV/0!");
      await page.locator(".dm-calculator summary").click();
      await page.getByLabel("عملية الآلة الحاسبة").fill("10*5+2");
      await page.getByLabel("عملية الآلة الحاسبة").press("Enter");
      assert.equal(await page.locator("[data-mock-calculator-result]").innerText(), "52");
      await assertNoOverflow(page);
      await page.screenshot({ path: path.join(out, `calculations-${width}.png`), fullPage: false });

      await selectTab(page, width, "notes");
      await page.locator("[data-mock-notes]").fill("Synthetic note: ٢٤٫٧٥");
      await page.locator("[data-mock-flag]").click();
      assert.equal(await page.locator("[data-mock-question='1']").getAttribute("data-status"), "flagged");
      await page.locator("[data-mock-question='2']").click();
      assert.equal(await page.locator("[data-mock-question='2']").getAttribute("aria-current"), "page");
      await page.locator("[data-mock-question='1']").click();
      await assertHidden(page, requests);
      // Reload after a real local-storage save; resume retains timer deadline and answers.
      await page.reload({ waitUntil: "networkidle" });
      await page.locator("[data-mock-resume]").click();
      await page.locator("[data-mock-attempt]").waitFor();
      const resumed = await getSaved(page);
      assert.equal(resumed.deadlineAt, initial.deadlineAt);
      assert.equal(resumed.attemptId, initial.attemptId);
      assert.equal(resumed.answers.q1.notes, "Synthetic note: ٢٤٫٧٥");
      assert.equal(resumed.answers.q1.cells.B2, "=(B1+4)*3/2-5");
      assert.equal(resumed.answers.q1.flagged, true);
      assert.match(resumed.answers.q1.writing, /Original workings/);
      await assertHidden(page, requests);
      if (width === 1440) {
        const downloadPromise = page.waitForEvent("download");
        await page.getByRole("button", {name:"تنزيل الإجابات", exact:true}).click();
        const download = await downloadPromise;
        const exported = await fs.readFile(await download.path(), "utf8");
        assert.match(exported, /Original workings/);
        assert.match(exported, /Synthetic note: ٢٤٫٧٥/);
        assert.match(exported, /=SUM\(A1:A2\)/);
        assert.match(exported, /<td>31<\/td>/);
        assert.doesNotMatch(exported, /SHOW|EXPLAIN|مخطط التصحيح الذاتي/);
        await page.emulateMedia({ media: "print" });
        assert.equal(await page.locator(".dipifr-print-report").isVisible(), true);
        assert.equal(await page.locator(".dm-exam").isVisible(), false);
        const pdf = await page.pdf({ format:"A4", printBackground: true });
        assert.equal(pdf.subarray(0,5).toString(), "%PDF-");
        await page.emulateMedia({media:"screen"});
      }

      await page.locator("[data-mock-submit]").click();
      await page.getByRole("button", {name:"إلغاء", exact:true}).click();
      assert.equal((await getSaved(page)).status, "in-progress");
      await assertHidden(page, requests);
      await page.locator("[data-mock-submit]").click();
      await page.locator("[data-mock-confirm]").click();
      await page.locator("[data-mock-reveal]").waitFor();
      await assertHidden(page, requests);
      await page.locator("[data-mock-reveal]").click();
      await page.locator("[data-mock-solutions]").waitFor();
      assert.ok(requests.some(request => request.includes("dipifr-mock-solution-01")), "Solution fetched on submission");
      assert.equal((await getSaved(page)).status, "submitted");
      assert.equal(await page.locator("[data-mock-score]").innerText(), "لسه ما علّمتش نقاط");
      await page.locator("[data-mock-mark]").first().check();
      assert.doesNotMatch(await page.locator("[data-mock-score]").innerText(), /^0\s/);
      assert.ok(await page.locator(".dm-solution-table").count(), "Q1 classified SOFP solution table visible");
      await page.locator("[data-mock-review-question='4']").click();
      assert.match(await page.locator(".dm-review-sheet-heading").innerText(), /السؤال 4/);
      await assertNoOverflow(page);
      await page.screenshot({ path: path.join(out, `review-${width}.png`), fullPage: false });
      assert.deepEqual(errors, []);
      evidence.push({ width, catalog30:true, timed:true, rtl:true, englishPaper:true, formatting:true, undoRedo:true, formulas:true, calculator:true, flags:true, persistence:true, submissionGate:true, selfMarking:true, printExport:width===1440 });
    } finally { await context.close(); }
  }


  // Every new original paper uses the unchanged environment, isolated local
  // attempt key, deferred answer key and its own complete marking scheme.
  for (const number of Array.from({length:29}, (_,i)=>i+2)) {
    for (const width of [360, 390, 1440]) {
      const { context, page, requests, errors } = await fixture(width);
      const paperKey = "dipifr-mock-attempt-v1:dipifr-mock-" + String(number).padStart(2, "0");
      const saved = () => page.evaluate(k => JSON.parse(localStorage.getItem(k) || "null"), paperKey);
      try {
        await page.goto(url("/library/dipifr-exams"), { waitUntil: "networkidle" });
        assert.equal(await page.locator("[data-mock-choose]").count(), 30);
        assert.equal(await page.locator(".dm-model-disabled").count(), 0);
        await page.locator(`[data-mock-choose="${number}"]`).click();
        await page.locator("[data-mock-start]").click();
        await page.locator("[data-mock-attempt]").waitFor();
        const initial = await saved();
        assert.equal(initial.paperId, "dipifr-mock-" + String(number).padStart(2, "0"));
        assert.equal(initial.deadlineAt - initial.startedAt, 195 * 60_000);
        assert.ok([4, 5].includes(await page.locator(".dm-exhibit").count()));
        assert.equal(await page.locator(".dm-requirement").count(), 1);
        await assertHidden(page, requests);
        await assertNoOverflow(page);
        await page.screenshot({path:path.join(out,`paper-${number}-${width}-question.png`)});
        for (const question of [1,2,3,4]) {
          await page.locator(`[data-mock-question="${question}"]`).click();
          assert.equal(await page.locator(".dm-question-document").getAttribute("lang"), "en");
          assert.match(await page.locator(".dm-document-marks").innerText(), /25 marks/);
          await assertNoOverflow(page);
        }
        await page.locator('[data-mock-question="1"]').click();
        if (width < 900) await selectTab(page, width, "answer");
        await page.locator(".dm-editor:visible").fill("Original attempt for paper " + number);
        await page.locator("[data-mock-flag]").click();
        await page.reload({ waitUntil: "networkidle" });
        await page.locator("[data-mock-resume]").click();
        await page.locator("[data-mock-attempt]").waitFor();
        assert.equal((await saved()).attemptId, initial.attemptId);
        assert.equal((await saved()).deadlineAt, initial.deadlineAt);
        assert.match(JSON.stringify((await saved()).answers), new RegExp("Original attempt for paper " + number));
        assert.equal(await page.evaluate(k => localStorage.getItem(k),key),null,"paper 01 attempt unaffected");
        await assertHidden(page, requests);
        await page.locator("[data-mock-submit]").click();
        await page.locator("[data-mock-confirm]").click();
        await page.locator("[data-mock-reveal]").waitFor();
        await assertHidden(page,requests);
        await page.locator("[data-mock-reveal]").click();
        await page.locator("[data-mock-solutions]").waitFor();
        assert.ok(requests.some(r=>r.includes("dipifr-mock-solution-"+String(number).padStart(2,"0"))));
        assert.equal(await page.locator("[data-mock-score]").innerText(), "لسه ما علّمتش نقاط");
        assert.equal(await page.locator("[data-mock-result]").getAttribute("data-mock-result"),"unmarked");
        assert.equal(await page.locator("[data-mock-missed-total]").innerText(),"100 / 100");
        assert.equal(await page.locator("[data-mock-percentage]").innerText(),"—");
        assert.ok(await page.locator("[data-mock-missed-standard]").count()>1);
        const answerPanel=page.locator("[data-mock-student-answer]").first();
        if(width<900)await answerPanel.locator("summary").click();
        assert.match(await answerPanel.innerText(),new RegExp("Original attempt for paper "+number));
        assert.ok(await page.locator("[data-mock-model-answer]").first().isVisible());
        if(width>=900)assert.ok(await page.locator(".dm-review-compare").first().evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(" ").length===2));

        assert.equal(await page.locator("[data-mock-review-question]").count(),4);
        for (const question of [1,2,3,4]) {
          await page.locator(`[data-mock-review-question="${question}"]`).click();
          assert.match(await page.locator(".dm-review-sheet-heading").innerText(),new RegExp("السؤال " + question));
          assert.equal(await page.locator("[data-mock-review-paper]").getAttribute("open"),null,"Every new question has its original stem folded");
          assert.ok(await page.locator(".dm-solution-block").count()>=2);
          for (const mark of await page.locator("[data-mock-mark]").all()) await mark.check();
          assert.match(await page.locator(`[data-mock-review-question="${question}"]`).innerText(),/25\/25/);
          assert.equal(await page.locator("[data-mock-missed-total]").innerText(),`${100-question*25} / 100`);
          if(question===2) {
            assert.equal(await page.locator("[data-mock-score]").innerText(),"50 / 100");
            assert.equal(await page.locator("[data-mock-percentage]").innerText(),"50%");
            assert.equal(await page.locator("[data-mock-result]").getAttribute("data-mock-result"),"pass");
          }
          await assertNoOverflow(page);
        }
        assert.equal(await page.locator("[data-mock-score]").innerText(),"100 / 100");
        assert.equal(await page.locator("[data-mock-percentage]").innerText(),"100%");
        assert.equal(await page.locator("[data-mock-no-missed]").count(),1);
        if ((number===10 || number===20 || number===25 || number===30) && width===1440) {
          const pending=page.waitForEvent("download");
          await page.getByRole("button",{name:"تنزيل الإجابات",exact:true}).click();
          const file=await pending;
          const exported=await fs.readFile(await file.path(),"utf8");
          assert.match(exported,/100\/100 · 100% · Pass \(self-assessed\)/);
        }
        // A saved submitted attempt does not fetch solutions on reload until asked.
        await page.reload({waitUntil:"networkidle"});
        await page.locator("[data-mock-resume]").click();
        await page.locator("[data-mock-reveal]").waitFor();
        assert.equal(await page.locator("[data-mock-solutions]").count(),0);
        await page.locator("[data-mock-reveal]").click();
        await page.locator("[data-mock-solutions]").waitFor();
        assert.equal(await page.locator("[data-mock-score]").innerText(),"100 / 100");
        await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));
        await page.waitForFunction(()=>scrollY<=1);
        await page.screenshot({path:path.join(out,`paper-${number}-${width}-review.png`)});
        assert.deepEqual(errors,[]);
        evidence.push({paper:number,width,available30:true,allQuestions:true,originalAttemptSaved:true,submissionGate:true,allRubrics25:true,total100:true,threshold50:true,missedByStandard:true,persistentMarks:true,comparison:true});
      } finally { await context.close(); }
    }
  }
  {
    const { context, page, requests, errors } = await fixture(390);
    try {
      await start(page, "single");
      assert.equal(await page.locator("[data-mock-question]").count(), 1);
      assert.equal(await page.locator("[data-mock-question='3']").getAttribute("aria-current"), "page");
      assert.equal((await getSaved(page)).deadlineAt, null);
      await assertHidden(page, requests);
      await page.locator("[data-mock-practice-reveal]").click();
      await page.getByRole("button",{name:"إلغاء",exact:true}).click();
      await assertHidden(page,requests);
      assert.equal((await getSaved(page)).status,"in-progress");
      await page.locator("[data-mock-practice-reveal]").click();
      await page.locator("[data-mock-confirm]").click();
      await page.locator("[data-mock-solutions]").waitFor();
      assert.equal(await page.locator("[data-mock-result]").getAttribute("data-mock-result"),"unmarked");
      assert.equal(await page.locator("[data-mock-review-question]").count(), 1);
      assert.equal(await page.locator("[data-mock-score]").innerText(), "لسه ما علّمتش نقاط");
      await page.locator("[data-mock-mark]").first().check();
      assert.equal(await page.locator("[data-mock-result]").getAttribute("data-mock-result"),"practice");
      assert.deepEqual(errors, []);
      const oldId=(await getSaved(page)).attemptId;
      await page.getByRole("button",{name:"إعادة المحاولة",exact:true}).click();
      await page.locator("input[name='dipifr-mode'][value='practice']").check();
      await page.locator("[data-mock-start]").click();
      assert.equal((await getSaved(page)).attemptId,oldId);
      await page.locator("[data-mock-confirm]").click();
      await page.locator("[data-mock-attempt]").waitFor();
      const replacement=await getSaved(page);
      assert.equal(replacement.mode,"practice");
      assert.notEqual(replacement.attemptId, oldId);
      assert.equal(replacement.deadlineAt,null);
      assert.equal(await page.locator("[data-mock-question]").count(),4);
      assert.equal(await page.locator("[data-mock-solutions]").count(),0);
      await page.locator("[data-mock-practice-reveal]").click();
      await page.locator("[data-mock-confirm]").click();
      await page.locator("[data-mock-solutions]").waitFor();
      assert.equal((await getSaved(page)).status,"submitted");
      assert.equal(await page.locator("[data-mock-score]").innerText(),"لسه ما علّمتش نقاط");
      evidence.push({single:true, practice:true, retryConfirmation:true, questionOnlyReview:true, explicitPracticeReveal:true});
    } finally { await context.close(); }
  }

  {
    const { context, page, requests } = await fixture(390);
    try {
      // The normal wall-clock deadline, accelerated by Playwright (no production override).
      await page.clock.install();
      await start(page, "timed");
      await assertHidden(page, requests);
      await page.clock.fastForward(180 * 60 * 1000 + 1_000);
      await page.waitForFunction(() => document.querySelector(".dm-time-warning")?.textContent?.includes("15 دقيقة"));
      assert.equal((await getSaved(page)).status,"in-progress");
      await page.clock.fastForward(15 * 60 * 1000 + 1_000);
      await page.locator("[data-mock-reveal]").waitFor();
      await assertHidden(page,requests);
      await page.locator("[data-mock-reveal]").click();
      await page.locator("[data-mock-solutions]").waitFor();
      const expired = await getSaved(page);
      assert.equal(expired.status,"submitted");
      assert.equal(expired.submitReason,"expired");
      assert.equal(expired.submittedAt,expired.deadlineAt);
      await page.reload({waitUntil:"networkidle"});
      await page.locator("[data-mock-resume]").click();
      await page.locator("[data-mock-reveal]").click();
      await page.locator("[data-mock-solutions]").waitFor();
      assert.equal(await page.locator("[data-mock-attempt]").count(),0);
      // Corrupted prior bytes must remain until explicit restart confirmation.
      await page.evaluate(key => localStorage.setItem(key,"corrupt-synthetic-attempt"),key);
      await page.reload({waitUntil:"networkidle"});
      assert.match(await page.getByRole("alert").innerText(),/تعذر قراءتها/);
      await page.locator("[data-mock-choose='1']").click();
      await page.locator("[data-mock-start]").click();
      await page.getByRole("button",{name:"إلغاء",exact:true}).click();
      assert.equal(await page.evaluate(key=>localStorage.getItem(key),key),"corrupt-synthetic-attempt");
      evidence.push({expiry:true,warnings:true,expiredResume:true,corruptDataRetained:true});
    } finally { await context.close(); }
  }
} finally {
  await browser.close();
}
await fs.writeFile(path.join(out,"results.json"), JSON.stringify(evidence,null,2));
console.log("DIPIFR_MOCK_EXAM_OK=" + JSON.stringify(evidence));

