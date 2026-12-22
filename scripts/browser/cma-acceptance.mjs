// Run against a local development server; never publish or modify real user data.
import assert from "node:assert/strict";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { CMA_DOMAIN_FLASHCARDS } from "../../src/data/cma-domain-flashcards.ts";

const unit1FlashcardCount = CMA_DOMAIN_FLASHCARDS["external-reporting"].length;

const base = new URL(process.env.CMA_SMOKE_URL || "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(base.hostname), "Local server required");
const output = "artifacts/cma-browser";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const evidence = [];
const curriculum = JSON.parse(await readFile(new URL("../../src/data/cma-curriculum-metadata.json", import.meta.url), "utf8"));
const scoringCount = Object.values(curriculum.scorableTopicCounts).reduce((sum, count) => sum + count, 0);
const reviewCount = curriculum.summary.total - scoringCount;

async function verifyCurriculumCounts(page, language) {
  const details = page.locator("[data-cma-compact-header] details");
  await details.waitFor({state:"visible"});
  const wasOpen = await details.evaluate(el => el.open);
  if (!wasOpen) await details.locator("summary").click();
  try {
    const eligible = details.locator("[data-cma-scorable-count]");
    const provisional = details.locator("[data-cma-provisional-count]");
    await eligible.waitFor({state:"visible"});
    assert.equal(await eligible.getAttribute("data-cma-scorable-count"), String(scoringCount));
    assert.equal(await provisional.getAttribute("data-cma-provisional-count"), String(reviewCount));
    assert.ok((await eligible.innerText()).includes(scoringCount.toLocaleString("en-US")));
    assert.ok((await provisional.innerText()).includes(reviewCount.toLocaleString("en-US")));
    assert.ok((await eligible.innerText()).includes(language === "ar" ? "مؤهلًا لاحتساب الدرجات" : "questions eligible for scoring"));
    assert.ok((await provisional.innerText()).includes(language === "ar" ? "لا يدخل في الدرجات" : "excluded from scoring"));
  } finally {
    if (!wasOpen && await details.evaluate(el => el.open)) await details.locator("summary").click();
  }
}

// Vite development-server baseline, not a production bundle or network-speed benchmark.
// Resource Timing records completed browser transfers, including module preloads.
async function transferSnapshot(page) {
  return page.evaluate(() => {
    const entries = performance.getEntriesByType("resource").filter(entry =>
      new URL(entry.name).origin === location.origin);
    const sum = (items, key) => items.reduce((total, entry) => total + entry[key], 0);
    const sourceUnits = entries.flatMap(entry => {
      const match = new URL(entry.name).pathname.match(/cma-gleim-2025-vol[12]-unit-(\d+)\.json$/);
      return match ? [Number(match[1])] : [];
    });
    const questionDataModules = [...new Set(entries.map(entry => new URL(entry.name).pathname).filter(path =>
      /cma-(?:question-bank-supplemental|questions-|part2-(?:questions|practice)-(?:1-7|8-15)|icma-2024)/.test(path)))].sort();
    const navigation = performance.getEntriesByType("navigation")[0];
    return {
      elapsedMs: Math.round(performance.now()),
      resourceCount: entries.length,
      resourceTransferBytes: sum(entries, "transferSize"),
      resourceEncodedBodyBytes: sum(entries, "encodedBodySize"),
      resourceDecodedBodyBytes: sum(entries, "decodedBodySize"),
      documentTransferBytes: navigation?.transferSize ?? null,
      sourceUnits: [...new Set(sourceUnits)].sort((a, b) => a - b),
      questionDataModules,
      sourceReviewModules: [...new Set(entries.map(entry => new URL(entry.name).pathname).filter(path => /cma-unit(?:1[4-9]|20)-source-review/.test(path)))].sort(),
      lessonContentModules: [...new Set(entries.map(entry => new URL(entry.name).pathname).filter(path =>
        /\/cma-lesson-content(?:[.-]|$)/.test(path)))].sort(),
    };
  });
}
try {
  for (const width of [360, 768, 900, 1024, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, locale: "en-US" });
    let page;
    const browserErrors = [];
    try {
      // Isolate the smoke run from real accounts, external APIs and analytics.
      await context.route("**/*", route => {
        const url = new URL(route.request().url());
        return url.origin === base.origin ? route.continue() : route.abort();
      });
      await context.addInitScript(() => performance.setResourceTimingBufferSize(10000));
      page = await context.newPage();
      page.on("pageerror", error => browserErrors.push(error.message));
      const started = Date.now();
      const response = await page.goto(new URL("/library/cma", base).href, { waitUntil: "domcontentloaded" });
      assert.ok(response?.ok(), "CMA route must return HTTP success");
      const main = page.locator("[data-study-main]");
      await main.waitFor({ state: "visible" });
      const english = page.getByRole("button", { name: "التبديل إلى العربية", exact: true });
      await english.waitFor({ state: "visible" });
      // SSR controls can be visible before React attaches event handlers.
      await page.getByText("Autosaved", { exact: true }).waitFor({ state: "attached", timeout: 60000 });
      const groups=page.locator("[data-cma-tool-group]");
      assert.equal(await groups.count(),4);
      assert.equal(await page.locator("[data-cma-tool-group][open]").count(),0,"CMA tools must be collapsed on first visit");
      const filter=page.locator("[data-cma-curriculum-filter]");
      await filter.waitFor({state:"visible"});
      const nav=page.locator("[data-cma-tool-nav]");
      const navSize=await nav.boundingBox();
      assert.ok(navSize&&navSize.height<230,"Collapsed tool launcher must occupy at most two compact rows");
      assert.equal(await page.locator("[data-cma-central-progress]").isVisible(),false);
      assert.equal(await page.locator("[data-cma-central-progress],[data-cma-weekly-reports],[data-cma-progress-backup]").count(),0,"Unvisited tools must not mount");
      assert.equal(await page.locator("[data-cma-timed-mock],[data-cma-case-practice],[data-cma-comprehensive]").count(),0,"Fresh visits must not mount exam tools");
      assert.equal(await page.locator("[data-cma-practice-dashboard],[data-cma-mistake-review],[data-cma-review-dashboard]").count(),0,"Fresh visits must not mount study tools");
      await verifyCurriculumCounts(page, "en");
      const initialToolNodes=await nav.locator("*").count();
      const initialTransfer = await transferSnapshot(page);
      assert.equal(initialTransfer.sourceUnits.length,0,"Initial curriculum visit must not fetch publisher unit JSON");
      assert.equal(initialTransfer.questionDataModules.length,0,"Cold curriculum visit must not fetch any question group before a topic is selected");
      assert.deepEqual(initialTransfer.sourceReviewModules, [], "Cold curriculum must not fetch unit review ledgers");
      assert.equal(initialTransfer.lessonContentModules.length,0,"Cold curriculum must not fetch the lesson content entry");
      // Focus mode is an immediate layout change; no animated elements should
      // remain interactive or occupy space while the student is focused.
      const focusToggle = page.locator('button[title="Focus Mode"]');
      await focusToggle.click();
      await page.locator('button[title="Exit Focus"][aria-pressed="true"]').waitFor();
      assert.equal(await page.locator("[data-library-header], [data-library-tabs]").count(), 0);
      assert.equal(await page.locator("[data-study-main]").isVisible(), true);
      await page.getByRole("button", { name: "تبديل لغة الدراسة إلى العربية", exact: true }).waitFor();
      await page.locator('button[title="Exit Focus"]').click();
      await page.locator("[data-library-header]").waitFor({state:"visible"});
      await page.locator("[data-library-tabs]").waitFor({state:"visible"});
      assert.equal(await focusToggle.getAttribute("aria-pressed"), "false");
      await page.getByRole("button",{name:"Study Unit 1",exact:true}).click();
      await page.getByRole("button",{name:"Open guide and questions",exact:true}).first().click();
      await page.locator('[data-cma-unit-bank="1"][data-bank-status="ready"]').waitFor();
      await page.locator('#cma-study-guide[data-cma-lesson-status="ready"]').waitFor({timeout:60000});
      await page.getByRole("heading",{name:"Core concepts",exact:true}).waitFor();
      await page.waitForFunction(() => {
        const guide = document.getElementById("cma-study-guide");
        if (!guide) return false;
        const top = guide.getBoundingClientRect().top;
        const headerBottom = document.querySelector("[data-library-header]")?.getBoundingClientRect().bottom ?? 0;
        return top >= headerBottom - 2 && top < window.innerHeight / 2;
      }, undefined, {timeout: 15000});
      assert.equal(await page.getByRole("button", {name:"Open guide and questions", exact:true}).count(),0,"Topic grid must not precede the open lesson");
      const openedTopic = await page.locator("[data-cma-active-topic]").getAttribute("data-cma-active-topic");
      await page.getByRole("button",{name:"Close practice",exact:true}).click();
      await page.locator("#cma-study-guide").waitFor({state:"detached"});
      const restoredTopic = page.locator('[id="cma-topic-'+openedTopic+'"]');
      await restoredTopic.waitFor({state:"visible"});
      assert.equal(await restoredTopic.evaluate(el=>document.activeElement===el),true,"Closing the lesson must restore focus to its topic");
      await restoredTopic.click();
      await page.locator('#cma-study-guide[data-cma-lesson-status="ready"]').waitFor({timeout:60000});
      const lessonNav = page.locator("[data-study-navigation]");
      await lessonNav.locator('[data-study-jump="cma-topic-questions"]').click();
      await page.waitForFunction(()=>document.activeElement?.id==="cma-topic-questions");
      await page.getByRole("button",{name:"Back to lesson start",exact:true}).click();
      await page.waitForFunction(()=>document.activeElement?.id==="cma-study-guide");
      const lessonTransfer=await transferSnapshot(page);
      assert.ok(lessonTransfer.lessonContentModules.length>0,"Selecting a topic must fetch the deferred lesson content");
      assert.ok(lessonTransfer.sourceUnits.includes(1),"Opening Unit 1 should fetch its publisher source");
      assert.ok(lessonTransfer.questionDataModules.some(path=>path.includes("cma-questions-units-1-2")),"Unit 1 should fetch its supplemental group");
      assert.deepEqual(lessonTransfer.sourceReviewModules, [], "Unit 1 must not fetch review ledgers for Units 14–20");
      assert.ok(lessonTransfer.questionDataModules.some(path=>path.includes("cma-questions-mcq-vol-1-1-6")),"Unit 1 should fetch its MCQ source range");
      assert.ok(!lessonTransfer.questionDataModules.some(path=>/cma-(?:part2-(?:questions|practice)-(?:1-7|8-15)|questions-units-15-20)/.test(path)),"Unit 1 must not fetch unrelated Part 2 or late-unit question groups");
      assert.ok(!lessonTransfer.questionDataModules.some(path=>/cma-questions-mcq-vol-1-(?:7-8|9-10)/.test(path)),"Unit 1 must not fetch unrelated MCQ unit ranges");

      const examsGroup=page.locator('[data-cma-tool-group="exams"]');
      await examsGroup.locator(":scope > summary").click();
      await page.locator("[data-cma-timed-mock] > summary").waitFor();
      await examsGroup.locator(":scope > summary").click();
      assert.equal(await page.locator("[data-cma-timed-mock]").isVisible(),false);
      assert.equal(await page.locator("[data-cma-timed-mock]").count(),1,"Visited exams retain their state when collapsed");
      // Expand groups for the existing cross-tool regression suite. No component is remounted.
      const expandTools=async()=>{
        await groups.evaluateAll(nodes=>nodes.forEach(node=>{node.open=true;}));
        await page.locator("[data-cma-timed-mock] > summary").waitFor();
        await page.locator("[data-cma-practice-dashboard] > summary").waitFor();
        await page.locator("[data-cma-mistake-review] > summary").waitFor();
        await page.locator("[data-cma-central-progress]").waitFor();
        await page.locator("[data-cma-weekly-reports]").waitFor();
        await page.locator("[data-cma-progress-backup]").waitFor();
      };
      await expandTools();
      const initializedToolNodes=await nav.locator("*").count();
      const expandedTransfer = await transferSnapshot(page);
      assert.ok(initializedToolNodes>initialToolNodes,"Demand loading must add tool markup only after opening");
      const progressGroup=page.locator('[data-cma-tool-group="progress"]');
      await progressGroup.locator(":scope > summary").click();
      assert.equal(await page.locator("[data-cma-central-progress]").count(),1,"Visited tools retain state when collapsed");
      await progressGroup.locator(":scope > summary").click();
      const dock = page.locator('aside[aria-label="Study Notebook"]');
      assert.equal(await dock.isVisible(), false, "Notebook stays closed until explicitly opened");
      await page.getByRole("button", { name: "Open notebook", exact: true }).click();
      const editor = dock.getByRole("textbox", { name: "Notebook typing area", exact: true });
      await editor.waitFor({ state: "visible" });
      const note = "CMA browser smoke " + width;
      await editor.fill(note);
      // Wait for the observable storage write rather than an arbitrary sleep.
      await page.waitForFunction(text => Object.values(localStorage).some(v => v.includes(text)), note);
      await dock.getByRole("button", { name: "Close notebook", exact: true }).click();
      const mock = page.locator("[data-cma-timed-mock]");
      await mock.locator(":scope > summary").click();
      assert.equal(await mock.getAttribute("data-bank-status"),"idle","Opening mock history must not fetch question content");
      const sourceUnitsBeforePart2Mock=(await transferSnapshot(page)).sourceUnits;
      await mock.getByLabel("Exam part").selectOption("part-2");
      await mock.getByRole("button", { name: "Start mock practice", exact: true }).click();
      const mockQuestion = mock.locator("[data-mock-question]");
      await mockQuestion.waitFor();
      await page.locator('[data-cma-timed-mock][data-bank-part="part-2"][data-bank-status="ready"]').waitFor();
      const part2MockTransfer=await transferSnapshot(page);
      assert.deepEqual(part2MockTransfer.sourceUnits,sourceUnitsBeforePart2Mock,"Part 2 mock must not fetch additional Part 1 publisher units");
      const firstMockId = await mockQuestion.getAttribute("data-mock-question");
      await mockQuestion.locator('[data-mock-choice="0"]').click();
      await mock.getByRole("button", { name: "Flag for review", exact: true }).click();
      await mock.getByRole("button", { name: "Next", exact: true }).click();
      const secondMockId = await mockQuestion.getAttribute("data-mock-question");
      assert.notEqual(firstMockId, secondMockId);
      const deadline = await page.evaluate(() => JSON.parse(localStorage.getItem("cma-timed-mock-v1")).session.deadline);
      await examsGroup.locator(":scope > summary").click();
      assert.equal(await mock.isVisible(),false);
      await examsGroup.locator(":scope > summary").click();
      await mockQuestion.waitFor();
      assert.equal(await mockQuestion.getAttribute("data-mock-question"),secondMockId);
      assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("cma-timed-mock-v1")).session.deadline),deadline);

      await page.reload({ waitUntil: "domcontentloaded" });
      await main.waitFor({ state: "visible" });
      await page.getByText("Autosaved", { exact: true }).waitFor({ state: "attached", timeout: 60000 });
      assert.equal(await page.locator("[data-cma-tool-group][open]").count(),0);
      await expandTools();
      await mock.locator(":scope > summary").click();
      await mockQuestion.waitFor();
      assert.equal(await mockQuestion.getAttribute("data-mock-question"), secondMockId);
      assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("cma-timed-mock-v1")).session.deadline), deadline);
      await mock.locator('[data-mock-nav="0"][data-flagged="true"][data-answered="true"]').click();
      assert.equal(await mockQuestion.getAttribute("data-mock-question"), firstMockId);
      assert.equal(await mockQuestion.locator('[data-mock-choice="0"]').getAttribute("aria-pressed"), "true");
      page.once("dialog", dialog => dialog.accept());
      await mock.getByRole("button", { name: "Submit mock", exact: true }).click();
      await mock.locator('[data-mock-result][data-total="20"][data-answered="1"]').waitFor();
      await mock.locator("[data-mock-history] > summary").click();
      await mock.locator('[data-mock-history-row][data-total="20"][data-answered="1"]').waitFor();
      await mock.getByRole("button", { name: "New mock practice", exact: true }).click();
      assert.equal(await mock.locator("[data-mock-history-row]").count(), 1);
      await mock.locator(":scope > summary").click();
      if (await dock.isVisible()) await dock.getByRole("button", { name: "Close notebook", exact: true }).click();

      const dashboard = page.locator("[data-cma-review-dashboard]");
      await dashboard.locator("summary").click();
      const domainRow = dashboard.locator('[data-cma-domain-progress="external-reporting"]');
      await domainRow.waitFor({ state: "visible" });
      assert.equal(await dashboard.locator("[data-cma-domain-progress]").count(), 12);
      assert.equal(await domainRow.getAttribute("data-reviewed"), "0");
      await domainRow.getByRole("button", { name: "Open domain guide", exact: true }).click();
      const practiceDashboard = page.locator("[data-cma-practice-dashboard]");
      await practiceDashboard.locator(":scope > summary").click();
      const practiceTotals = practiceDashboard.locator("[data-practice-totals]");
      await practiceTotals.waitFor({ state: "visible" });
      assert.equal(await practiceTotals.getAttribute("data-answered"), "0");
      const priority = practiceDashboard.locator("[data-cma-study-priority]");
      await priority.locator('[data-priority-domain="external-reporting"][data-action="collect-evidence"]').waitFor();
      assert.equal(await priority.locator("[data-priority-domain]").count(), 6);
      const dailyPlan = priority.locator("[data-cma-daily-plan]");
      await dailyPlan.locator('[data-plan-total="60"]').waitFor();
      await dailyPlan.getByRole("combobox", { name: "Available minutes", exact: true }).selectOption("15");
      await dailyPlan.locator('[data-plan-total="15"]').waitFor();
      assert.equal(await dailyPlan.locator("[data-plan-domain]").count(), 1);
      await dailyPlan.getByRole("combobox", { name: "Available minutes", exact: true }).selectOption("90");
      await dailyPlan.locator('[data-plan-total="90"]').waitFor();
      const blocks = await dailyPlan.locator("[data-plan-domain]").evaluateAll(nodes => nodes.map(node => Number(node.getAttribute("data-minutes"))));
      assert.equal(blocks.reduce((a,b) => a+b,0),90);
      assert.ok(blocks.length <= 3 && blocks.every(minutes => minutes >= 15 && minutes % 5 === 0));
      const weeklyPlan = priority.locator("[data-cma-weekly-plan]");
      await weeklyPlan.locator(":scope > summary").click();
      await weeklyPlan.locator('[data-weekly-budget="0"]').selectOption("15");
      await weeklyPlan.locator('[data-weekly-budget="1"]').selectOption("0");
      await weeklyPlan.getByRole("button", { name: "Save weekly plan", exact: true }).click();
      assert.equal(await weeklyPlan.locator("[data-weekly-day]").count(), 7);
      assert.equal(await weeklyPlan.locator("[data-weekly-day]").nth(1).getByText("Rest day", { exact: true }).count(), 1);
      const firstTask = weeklyPlan.locator("[data-weekly-task]").first();
      await firstTask.check();
      await weeklyPlan.locator('[data-weekly-completed="15"]').waitFor();
      const studyTimer = weeklyPlan.locator("[data-cma-study-timer]");
      await studyTimer.locator(":scope[data-clock-mode=\"idle\"]").waitFor();
      await studyTimer.getByRole("button", { name: "Start timer", exact: true }).click();
      await page.waitForFunction(() => Number(document.querySelector("[data-study-timer-elapsed]")?.getAttribute("data-study-timer-elapsed")) >= 1);
      await studyTimer.locator(":scope[data-clock-mode=\"active\"]").waitFor();
      await studyTimer.getByRole("button", { name: "Pause timer", exact: true }).click();
      await studyTimer.locator(":scope[data-clock-mode=\"idle\"]").waitFor();
      await studyTimer.getByRole("button", { name: "Resume timer", exact: true }).waitFor();
      await studyTimer.getByRole("button", { name: "Save time", exact: true }).click();
      await studyTimer.getByRole("button", { name: "Start timer", exact: true }).waitFor();
      assert.ok(Number(await studyTimer.locator("[data-weekly-logged-ms]").getAttribute("data-weekly-logged-ms")) >= 1000);
      const reports=page.locator("[data-cma-weekly-reports]");
      assert.equal(await reports.locator("[data-week-report]").count(),0,"Closed reports should not render historical rows");
      await reports.locator(":scope > summary").click();
      await reports.locator('[data-week-report][data-current="true"][data-plan-status="saved"][data-completed="15"]').waitFor();
      assert.equal(await reports.locator("[data-week-report]").count(),12);
      assert.ok(Number(await reports.locator('[data-week-report][data-current="true"]').getAttribute("data-logged-ms"))>=1000);
      await reports.getByRole("button",{name:"Part 2",exact:true}).click();
      await reports.locator('[data-week-report][data-current="true"][data-plan-status="missing"]').waitFor();
      await reports.getByRole("button",{name:"Part 1",exact:true}).click();
      await reports.locator('[data-week-report][data-current="true"][data-completed="15"]').waitFor();
      assert.equal(await reports.locator("[data-week-chart]").count(),4);
      assert.equal(await reports.locator('[data-week-chart="completion"] [data-trend-week]').count(),12);
      assert.equal(await reports.locator('[data-week-chart="mcq"] [data-current="true"]').getAttribute("data-value"),"missing");
      const printWindowPromise=page.waitForEvent("popup");
      await reports.locator("[data-week-report-print]").click();
      const printWindow=await printWindowPromise;
      await printWindow.getByRole("heading",{name:"CMA weekly study report",exact:true}).waitFor();
      assert.equal(await printWindow.locator("tbody tr").count(),12);
      await printWindow.getByRole("button",{name:"Print / Save as PDF",exact:true}).waitFor();
      await printWindow.close();

      await reports.locator(":scope > summary").click();
      await reports.locator("[data-week-report]").first().waitFor({state:"detached"});



      await priority.getByRole("button", { name: "Part 2", exact: true }).click();
      await priority.locator('[data-priority-domain="decision-analysis"][data-action="collect-evidence"]').waitFor();
      assert.equal(await priority.locator("[data-priority-domain]").count(), 6);
      await priority.getByRole("button", { name: "Part 1", exact: true }).click();
      await priority.locator('[data-priority-domain="external-reporting"]').getByRole("button", { name: "Open study guide", exact: true }).click();
      await page.locator('[data-cma-unit-bank="1"][data-bank-status="ready"][aria-busy="false"]').waitFor();
      const practiceQuestion = page.locator('[data-practice-question="cma-su1-accrual-income"][data-scorable="true"]');
      await practiceQuestion.locator('[data-practice-choice="0"]').click();
      await practiceDashboard.locator('[data-practice-totals][data-answered="1"][data-first-correct="0"][data-latest-correct="0"][data-attempts="1"]').waitFor();
      const mistakeReview = page.locator("[data-cma-mistake-review]");
      await mistakeReview.locator(":scope > summary").click();
      await mistakeReview.locator('[data-mistake-count="1"]').waitFor();
      const mistake = mistakeReview.locator('[data-mistake-id="cma-su1-accrual-income"]');
      await mistake.waitFor({ state: "visible" });
      await mistakeReview.getByRole("combobox", { name: "Filter by domain", exact: true }).selectOption("cost-mgmt");
      assert.equal(await mistake.count(), 0);
      await mistakeReview.getByRole("combobox", { name: "Filter by domain", exact: true }).selectOption("external-reporting");
      await mistake.getByRole("button", { name: "Retry question", exact: true }).click();
      await page.waitForFunction(() => document.activeElement?.id === "cma-practice-cma-su1-accrual-income");
      assert.equal(await page.locator('[data-cma-unit-bank="1"]').getAttribute("data-bank-status"),"ready");
      assert.equal(await practiceQuestion.locator('[data-practice-choice="1"]').isEnabled(), true);
      const personalized = mistakeReview.locator("[data-cma-personalized-quiz]");
      await personalized.getByRole("combobox", { name: "Maximum questions", exact: true }).selectOption("5");
      await personalized.getByRole("button", { name: "Start personalized practice (1)", exact: true }).click();
      const quizQuestion = personalized.locator('[data-personalized-question="cma-su1-accrual-income"]');
      await quizQuestion.waitFor({ state: "visible" });
      assert.equal(await personalized.getByRole("button", { name: "Show result", exact: true }).isDisabled(), true);
      await quizQuestion.locator('[data-personalized-choice="1"]').click();
      // Resume after the answer is recorded but before the result is finalized.
      await page.reload({ waitUntil: "domcontentloaded" });
      await main.waitFor({ state: "visible" });
      await page.getByText("Autosaved", { exact: true }).waitFor({ state: "attached", timeout: 60000 });
      assert.equal(await page.locator("[data-cma-tool-group][open]").count(),0);
      await expandTools();
      await mistakeReview.locator(":scope > summary").click();
      await quizQuestion.waitFor({ state: "visible" });
      assert.equal(await quizQuestion.locator('[data-personalized-choice="1"]').isDisabled(), true);
      await personalized.getByRole("button", { name: "Show result", exact: true }).waitFor({ state: "visible" });
      await practiceDashboard.locator(":scope > summary").click();
      await practiceDashboard.locator('[data-practice-totals][data-answered="1"][data-first-correct="0"][data-latest-correct="1"][data-attempts="2"]').waitFor();
      await weeklyPlan.locator(":scope > summary").click();
      await weeklyPlan.locator('[data-weekly-completed="15"]').waitFor();
      assert.equal(await weeklyPlan.locator("[data-weekly-task]").first().isChecked(), true);
      assert.ok(Number(await studyTimer.locator("[data-weekly-logged-ms]").getAttribute("data-weekly-logged-ms")) >= 1000);
      await studyTimer.locator("[data-study-time-history] > summary").click();
      assert.equal(await studyTimer.locator("[data-study-log-row]").count(), 1);


      await dashboard.locator("summary").click();
      await domainRow.getByRole("button", { name: "Open domain guide", exact: true }).click();

      await personalized.getByRole("button", { name: "Show result", exact: true }).click();
      await personalized.locator('[data-personalized-result][data-answered="1"][data-correct="1"][data-total="1"]').waitFor();
      const history = personalized.locator("[data-personalized-history]");
      await history.locator("summary").click();
      await history.locator('[data-personalized-history-row][data-correct="1"][data-total="1"]').waitFor();
      assert.equal(await history.locator("[data-personalized-history-row]").count(), 1);
      await history.locator('[data-personalized-trend][data-sessions="1"][data-weighted="100.00"]').waitFor();
      await history.getByText("Complete at least two practices to compare score changes.", { exact: true }).waitFor();
      await personalized.getByRole("button", { name: "New practice", exact: true }).click();
      assert.equal(await personalized.getByRole("button", { name: "Start personalized practice (0)", exact: true }).isDisabled(), true);
      await practiceDashboard.locator('[data-practice-totals][data-answered="1"][data-first-correct="0"][data-latest-correct="1"][data-attempts="2"]').waitFor();
      await mistakeReview.locator('[data-mistake-count="0"]').waitFor();
      assert.equal(await mistake.count(), 0);

      const quickReview = page.getByText("Domain quick review and common mistakes", { exact: true });
      await quickReview.click();
      const flashcards = page.locator("[data-cma-flashcards]");
      await flashcards.waitFor({ state: "visible" });
      const front = flashcards.locator("[data-flashcard-front]");
      const back = flashcards.locator("[data-flashcard-back]");
      const firstFront = await front.innerText();
      assert.equal(await back.count(), 0, "Answer starts hidden");
      assert.equal(await flashcards.getByRole("button", { name: "Mark reviewed", exact: true }).isDisabled(), true);
      await flashcards.getByRole("button", { name: "Show answer", exact: true }).click();
      await back.waitFor({ state: "visible" });
      await flashcards.getByRole("button", { name: "Mark reviewed", exact: true }).click();
      await flashcards.getByText(`Card 1 / ${unit1FlashcardCount} · Reviewed 1 / ${unit1FlashcardCount}`, { exact: true }).waitFor();
      await flashcards.getByRole("button", { name: "Next", exact: true }).click();
      await flashcards.getByText(`Card 2 / ${unit1FlashcardCount} · Reviewed 1 / ${unit1FlashcardCount}`, { exact: true }).waitFor();
      assert.notEqual(await front.innerText(), firstFront);
      assert.equal(await back.count(), 0, "Navigation hides answer");
      await flashcards.getByRole("button", { name: "Previous", exact: true }).click();
      assert.equal(await front.innerText(), firstFront);
      await flashcards.getByRole("button", { name: "Needs practice", exact: true }).click();
      await flashcards.getByText("Difficult cards: 1", { exact: true }).waitFor();
      await flashcards.getByRole("button", { name: "Next", exact: true }).click();
      await flashcards.getByRole("button", { name: "Review difficult card", exact: true }).click();
      await flashcards.getByText(`Card 1 / ${unit1FlashcardCount} · Reviewed 1 / ${unit1FlashcardCount}`, { exact: true }).waitFor();
      assert.equal(await front.innerText(), firstFront);
      assert.equal(await back.count(), 0, "Revisiting hides the solution");
      await flashcards.getByText(`Due for review: ${unit1FlashcardCount}`, { exact: true }).waitFor();
      assert.equal(await flashcards.getByRole("button", { name: "Hard · 1 day", exact: true }).isDisabled(), true);
      await flashcards.getByRole("button", { name: "Show answer", exact: true }).click();
      await flashcards.getByRole("button", { name: "Hard · 1 day", exact: true }).click();
      await flashcards.getByText(`Due for review: ${unit1FlashcardCount - 1}`, { exact: true }).waitFor();
      await dashboard.locator(`[data-cma-domain-progress="external-reporting"][data-reviewed="1"][data-difficult="1"][data-due="${unit1FlashcardCount - 1}"]`).waitFor({ state: "attached" });
      await flashcards.getByRole("button", { name: "Review due card", exact: true }).click();
      await flashcards.getByText(`Card 2 / ${unit1FlashcardCount} · Reviewed 1 / ${unit1FlashcardCount}`, { exact: true }).waitFor();
      assert.equal(await back.count(), 0, "Due-card navigation hides solution");

      await page.reload({ waitUntil: "domcontentloaded" });
      await main.waitFor({ state: "visible" });
      await page.getByText("Autosaved", { exact: true }).waitFor({ state: "attached", timeout: 60000 });
      assert.equal(await page.locator("[data-cma-tool-group][open]").count(),0);
      await expandTools();
      await dashboard.locator("summary").click();
      await practiceDashboard.locator(":scope > summary").click();
      await practiceDashboard.locator('[data-practice-totals][data-answered="1"][data-first-correct="0"][data-latest-correct="1"][data-attempts="2"]').waitFor();

      await mistakeReview.locator(":scope > summary").click();
      await history.locator("summary").click();
      await history.locator('[data-personalized-history-row][data-correct="1"][data-total="1"]').waitFor();
      assert.equal(await history.locator("[data-personalized-history-row]").count(), 1);
      await history.locator('[data-personalized-trend][data-sessions="1"][data-weighted="100.00"]').waitFor();
      await history.getByText("Complete at least two practices to compare score changes.", { exact: true }).waitFor();
      await domainRow.waitFor({ state: "visible" });
      assert.equal(await domainRow.getAttribute("data-reviewed"), "1");
      assert.equal(await domainRow.getAttribute("data-difficult"), "1");
      assert.equal(await domainRow.getAttribute("data-due"), String(unit1FlashcardCount - 1));
      await domainRow.getByRole("button", { name: "Open domain guide", exact: true }).click();
      await quickReview.click();
      await flashcards.getByText(`Card 1 / ${unit1FlashcardCount} · Reviewed 1 / ${unit1FlashcardCount}`, { exact: true }).waitFor();
      await flashcards.getByText("Difficult cards: 1", { exact: true }).waitFor();
      assert.equal(await back.count(), 0, "Reload restores progress, not revealed answer");
      await flashcards.getByText(`Due for review: ${unit1FlashcardCount - 1}`, { exact: true }).waitFor();
      await flashcards.getByRole("button", { name: "Restart review", exact: true }).click();
      await flashcards.getByText("Difficult cards: 0", { exact: true }).waitFor();
      await flashcards.getByText(`Due for review: ${unit1FlashcardCount}`, { exact: true }).waitFor();
      await flashcards.getByText(`Card 1 / ${unit1FlashcardCount} · Reviewed 0 / ${unit1FlashcardCount}`, { exact: true }).waitFor();
      await dashboard.locator(`[data-cma-domain-progress="external-reporting"][data-reviewed="0"][data-difficult="0"][data-due="${unit1FlashcardCount}"]`).waitFor({ state: "attached" });
      await dashboard.screenshot({ path: output + "/review-dashboard-" + width + ".png" });
      await page.screenshot({ path: output + "/flashcards-en-" + width + ".png" });
      await english.click();
      await page.getByRole("button", { name: "Switch to English", exact: true }).waitFor({ state: "visible" });
      await verifyCurriculumCounts(page, "ar");
      await dashboard.getByText("متابعة تقدم مراجعة CMA", { exact: true }).waitFor({ state: "visible" });
      const arReview = page.getByText("مراجعة سريعة للمجال والأخطاء الشائعة", { exact: true });
      // The language switch can remount the lesson route and reset its selected topic.
      // Open the Arabic guide if needed before asserting the localized controls.
      if (!(await arReview.isVisible())) {
        if (!(await domainRow.isVisible())) await dashboard.locator("summary").click();
        await domainRow.getByRole("button", { name: "افتح دليل المجال", exact: true }).click();
      }
      await arReview.waitFor({ state: "visible" });
      if (!(await flashcards.isVisible())) await arReview.click();
      await flashcards.getByRole("button", { name: "إظهار الإجابة", exact: true }).click();
      await back.waitFor({ state: "visible" });
      assert.equal(await flashcards.getAttribute("dir"), "rtl");
      await page.screenshot({ path: output + "/flashcards-ar-" + width + ".png" });

      await page.screenshot({ path: output + "/arabic-" + width + ".png" });
      await page.getByRole("button", { name: "Switch to English", exact: true }).click();
      await page.reload({ waitUntil: "domcontentloaded" });
      await main.waitFor({ state: "visible" });
      await page.getByText("Autosaved", { exact: true }).waitFor({ state: "attached", timeout: 60000 });
      assert.equal(await page.locator("[data-cma-tool-group][open]").count(),0);
      await expandTools();
      assert.equal(await dock.isVisible(), false, "Reload must not reopen saved notes");
      await page.getByRole("button", { name: "Open notebook", exact: true }).click();
      await editor.waitFor({ state: "visible" });
      assert.equal(await editor.inputValue(), note, "Notebook must restore the saved text");
      await page.screenshot({ path: output + "/notebook-" + width + ".png" });
      await dock.getByRole("button", { name: "Close notebook", exact: true }).click();
      const cases = page.locator("[data-cma-case-practice]");
      await cases.locator(":scope > summary").click();
      await cases.locator('[data-case-start="p1-budget-01"]').click();
      const budgetCase = cases.locator('[data-case-id="p1-budget-01"]');
      await budgetCase.locator('[data-case-number="production"]').fill("٨٬٤٠٠");
      await budgetCase.locator('[data-case-number="purchase"]').fill("103,200");
      await budgetCase.locator('[data-case-task="variance"] [data-case-choice="0"]').click();
      await budgetCase.locator('[data-case-task="control"] [data-case-choice="1"]').click();
      const worksheet = budgetCase.locator('[data-case-task="budget-table"]');
      await worksheet.locator('[data-case-table="0"]').fill("٢٥٬٢٠٠");
      await page.reload({ waitUntil: "domcontentloaded" });
      await main.waitFor({ state: "visible" });
      await page.getByText("Autosaved", { exact: true }).waitFor({ state: "attached", timeout: 60000 });
      assert.equal(await page.locator("[data-cma-tool-group][open]").count(),0);
      await expandTools();
      await cases.locator(":scope > summary").click();
      await worksheet.locator('[data-case-table="0"]').waitFor();
      assert.equal(await worksheet.locator('[data-case-table="0"]').inputValue(), "٢٥٬٢٠٠");
      assert.equal(await budgetCase.locator('[data-case-number="production"]').inputValue(), "٨٬٤٠٠");
      assert.equal(await budgetCase.locator('[data-case-task="variance"] [data-case-choice="0"]').getAttribute("aria-pressed"), "true");
      for (const [i,value] of ["٢٥٬٢٠٠","2600","2000","25800"].entries()) await worksheet.locator('[data-case-table="'+i+'"]').fill(value);
      assert.equal(await budgetCase.locator("[data-case-task-status]").count(), 0);
      await budgetCase.getByRole("button", { name: "Submit case", exact: true }).click();
      await budgetCase.locator('[data-case-result][data-correct="5"][data-total="5"][data-answered="5"]').waitFor();
      await budgetCase.getByRole("button", { name: "New case", exact: true }).click();
      await cases.getByRole("combobox", { name: "Exam part", exact: true }).selectOption("part-2");
      await cases.locator('[data-case-start="p2-investment-01"]').waitFor();
      assert.equal(await cases.locator("[data-case-start]").count(), 6);
      assert.equal(new Set(await cases.locator("[data-case-domain]").evaluateAll(nodes => nodes.map(node => node.getAttribute("data-case-domain")))).size, 6);
      await cases.locator('[data-case-start="p2-finance-01"]').click();
      const finance = cases.locator('[data-case-id="p2-finance-01"]');
      await finance.locator('[data-case-number="after-tax"]').fill("6");
      await finance.locator('[data-case-number="wacc"]').fill("9.6");
      await finance.locator('[data-case-number="de"]').fill("66.67");
      await finance.locator('[data-case-task="risk"] [data-case-choice="1"]').click();
      for (const choice of [3,0,2]) await finance.locator('[data-case-multiple="'+choice+'"]').check();
      await finance.getByRole("button", { name: "Submit case", exact: true }).click();
      await finance.locator('[data-case-result][data-correct="5"][data-total="5"][data-answered="5"]').waitFor();
      await finance.getByRole("button", { name: "New case", exact: true }).click();
      await cases.getByRole("combobox", { name: "Exam part", exact: true }).selectOption("part-1");
      await cases.locator('[data-case-start="p1-tech-01"]').waitFor();
      assert.equal(await cases.locator("[data-case-start]").count(), 6);
      assert.equal(new Set(await cases.locator("[data-case-domain]").evaluateAll(nodes => nodes.map(node => node.getAttribute("data-case-domain")))).size, 6);
      await cases.locator('[data-case-start="p1-tech-01"]').click();
      const techCase = cases.locator('[data-case-id="p1-tech-01"]');
      await techCase.locator('[data-case-number="usable"]').fill("9,800");
      await techCase.locator('[data-case-number="precision"]').fill("٢٥");
      await techCase.locator('[data-case-number="false-positives"]').fill("225");
      await techCase.locator('[data-case-task="recall"] [data-case-choice="3"]').click();
      await techCase.getByRole("button", { name: "Submit case", exact: true }).click();
      await techCase.locator('[data-case-result][data-correct="4"][data-total="4"][data-answered="4"]').waitFor();
      await techCase.getByRole("button", { name: "New case", exact: true }).click();
      await cases.locator('[data-case-start="p1-internal-01"]').click();
      const controls = cases.locator('[data-case-id="p1-internal-01"]');
      await controls.locator('[data-case-number="exceptions"]').fill("17");
      await controls.locator('[data-case-number="rate"]').fill("8.5");
      await controls.locator('[data-case-task="control"] [data-case-choice="2"]').click();
      await controls.locator('[data-case-task="conclusion"] [data-case-choice="0"]').click();
      await controls.locator('[data-case-match="0"]').selectOption("2");
      await controls.locator('[data-case-match="1"] option[value="2"][disabled]').waitFor({ state: "attached" });
      assert.equal(await controls.locator('[data-case-match="1"] option[value="2"]').evaluate(option => option.disabled), true);
      await controls.locator('[data-case-match="1"]').selectOption("1");
      await controls.locator('[data-case-match="2"]').selectOption("0");
      await controls.getByRole("button", { name: "Submit case", exact: true }).click();
      await controls.locator('[data-case-result][data-correct="5"][data-total="5"][data-answered="5"]').waitFor();
      await cases.locator("[data-case-history] > summary").click();
      assert.equal(await cases.locator("[data-case-history-row]").count(), 4);
      await page.reload({ waitUntil: "domcontentloaded" });
      await main.waitFor({ state: "visible" });
      await page.getByText("Autosaved", { exact: true }).waitFor({ state: "attached", timeout: 60000 });
      assert.equal(await page.locator("[data-cma-tool-group][open]").count(),0);
      await expandTools();
      await cases.locator(":scope > summary").click();
      await controls.locator('[data-case-result][data-correct="5"][data-total="5"][data-answered="5"]').waitFor();
      await cases.locator("[data-case-history] > summary").click();
      assert.equal(await cases.locator("[data-case-history-row]").count(), 4);
      await controls.getByRole("button", { name: "New case", exact: true }).click();
      assert.equal(await cases.locator("[data-case-history-row]").count(), 4);
      const full = page.locator("[data-cma-comprehensive]");
      await full.locator(":scope > summary").click();
      assert.equal(await full.getAttribute("data-bank-status"),"idle","Opening exam history must not fetch question content");
      await full.getByRole("button",{name:"Start comprehensive practice",exact:true}).click();
      await full.locator('[data-full-phase="mcq"]').waitFor();
      await page.locator('[data-cma-comprehensive][data-bank-status="ready"]').waitFor();
      assert.equal(await full.locator("[data-full-nav]").count(),100);
      await full.locator('[data-full-choice="0"]').click();
      await full.getByRole("button",{name:"Flag for review",exact:true}).click();
      await full.getByRole("button",{name:"Next",exact:true}).click();
      const fullBefore = await page.evaluate(()=>JSON.parse(localStorage.getItem("cma-comprehensive-practice-v1")).exam);
      await page.reload({waitUntil:"domcontentloaded"});
      await main.waitFor({state:"visible"});
      await page.getByText("Autosaved",{exact:true}).waitFor({state:"attached",timeout:60000});
      assert.equal(await page.locator("[data-cma-tool-group][open]").count(),0);
      await expandTools();
      await full.locator(":scope > summary").click();
      await full.locator('[data-full-phase="mcq"]').waitFor();
      assert.equal(await full.locator("[data-full-question]").getAttribute("data-full-question"),fullBefore.ids[1]);
      assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("cma-comprehensive-practice-v1")).exam.mcqDeadline),fullBefore.mcqDeadline);
      assert.equal(await full.locator('[data-full-nav="0"]').getAttribute("data-flagged"),"true");
      page.once("dialog",dialog=>dialog.accept());
      await full.getByRole("button",{name:"Submit MCQs and start cases",exact:true}).click();
      await full.locator('[data-full-phase="cases"]').waitFor();
      assert.equal(await full.locator("[data-full-nav]").count(),0);
      assert.equal(await full.locator("[data-full-case-nav]").count(),2);
      assert.equal(await full.locator("[data-full-solution]").count(),0);
      await full.locator('[data-full-case-nav="1"]').click();
      const secondCase = await full.locator("[data-full-case]").getAttribute("data-full-case");
      assert.equal(secondCase,fullBefore.caseIds[1]);
      page.once("dialog",dialog=>dialog.accept());
      await full.getByRole("button",{name:"Submit comprehensive practice",exact:true}).click();
      await full.locator('[data-full-result][data-mcq-total="100"][data-mcq-answered="1"]').waitFor();
      assert.equal(await full.locator("[data-full-case-nav]").count(),0);
      await full.getByRole("button",{name:"Review cases",exact:true}).click();
      assert.ok(await full.locator("[data-full-solution]").count()>=8);
      await full.locator("[data-full-history] > summary").click();
      await full.locator('[data-full-history-trend][data-attempts="1"]').waitFor();
      const reviewPriorities=full.locator("[data-full-review-priorities]");
      await reviewPriorities.locator('[data-full-priority-domain][data-action="more-evidence"]').first().waitFor();
      assert.equal(await reviewPriorities.locator("[data-full-priority-domain]").count(),6);
      const missed=await reviewPriorities.locator("[data-full-priority-domain]").evaluateAll(nodes=>nodes.reduce((s,n)=>s+Number(n.getAttribute("data-unanswered")),0));
      assert.equal(missed,99);

      assert.equal(await full.locator("[data-full-history-row]").count(),1);
      await full.getByRole("button",{name:"New comprehensive practice",exact:true}).click();
      assert.equal(await full.locator("[data-full-history-row]").count(),1);
      await page.reload({waitUntil:"domcontentloaded"});
      await main.waitFor({state:"visible"});
      await page.getByText("Autosaved",{exact:true}).waitFor({state:"attached",timeout:60000});
      assert.equal(await page.locator("[data-cma-tool-group][open]").count(),0);
      await expandTools();
      if (!(await full.locator("[data-full-history] > summary").isVisible())) await full.locator(":scope > summary").click();
      if (!(await full.locator("[data-full-history-row]").isVisible())) await full.locator("[data-full-history] > summary").click();
      await full.locator('[data-full-history-trend][data-attempts="1"]').waitFor();
      assert.equal(await full.locator("[data-full-history-row]").count(),1);
      await full.getByRole("combobox",{name:"History part",exact:true}).selectOption("part-2");
      await full.locator('[data-full-history-trend][data-attempts="0"]').waitFor();
      await reviewPriorities.locator("[data-full-priority-domain]").first().waitFor({state:"detached"});
      assert.equal(await reviewPriorities.getAttribute("data-attempts"),"0");
      if (!(await priority.isVisible())) await practiceDashboard.locator(":scope > summary").click();
      await priority.locator('[data-study-plan-source="exam"]').waitFor();
      const sourceSelect=priority.getByRole("combobox",{name:"Study plan source",exact:true});
      await priority.locator('[data-cma-daily-plan] [data-plan-total="60"]').waitFor();
      const savedWeekBefore=await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith("cma-weekly-plan-v1:part-1:")).map(k=>[k,localStorage.getItem(k)]));
      assert.ok(savedWeekBefore.length>0);
      await sourceSelect.selectOption("topics");
      await priority.locator('[data-study-plan-source="topics"]').waitFor();
      await sourceSelect.selectOption("exam");
      await priority.locator('[data-study-plan-source="exam"]').waitFor();
      assert.deepEqual(await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith("cma-weekly-plan-v1:part-1:")).map(k=>[k,localStorage.getItem(k)])),savedWeekBefore);
      await sourceSelect.selectOption("auto");
      await priority.getByRole("button",{name:"Part 2",exact:true}).click();
      await priority.locator('[data-study-plan-source="topics"]').waitFor();
      await priority.getByRole("button",{name:"Part 1",exact:true}).click();
      await priority.locator('[data-study-plan-source="exam"]').waitFor();
      const overview=page.locator("[data-cma-central-progress]");
      await overview.locator('[data-overview-exam][data-attempts="1"]').waitFor();
      await overview.locator('[data-overview-topics][data-answered="1"]').waitFor();
      await overview.locator('[data-overview-week][data-completed="15"]').waitFor();
      assert.ok(Number(await overview.locator("[data-overview-week]").getAttribute("data-logged-ms"))>=1000);
      await overview.getByRole("button",{name:"Part 2",exact:true}).click();
      await overview.locator('[data-overview-exam][data-attempts="0"]').waitFor();
      await overview.locator('[data-overview-topics][data-answered="0"]').waitFor();
      await overview.getByRole("button",{name:"Part 1",exact:true}).click();
      await overview.locator('[data-overview-week][data-completed="15"]').waitFor();
      const studyGroup=page.locator('[data-cma-tool-group="study"]');
      await studyGroup.locator(":scope > summary").click();
      assert.equal(await practiceDashboard.isVisible(),false);
      await overview.getByRole("button",{name:"Open weekly plan",exact:true}).click();
      assert.equal(await studyGroup.getAttribute("open"),"");

      const overviewWeek=practiceDashboard.locator("[data-cma-weekly-plan]");
      await overviewWeek.locator('[data-weekly-completed="15"]').waitFor();
      await overviewWeek.locator('[data-weekly-task]').first().uncheck();
      await overview.locator('[data-overview-week][data-completed="0"]').waitFor();
      await overviewWeek.locator('[data-weekly-task]').first().check();
      await overview.locator('[data-overview-week][data-completed="15"]').waitFor();







      evidence.push({ width, height: 900, locale: "en-US", noteRestored: true, languageSwitch: true, flashcards: true, reviewDashboard: true, practiceProgress: true, mistakeReview: true, personalizedPractice: true, personalizedResume: true, historyTrend: true, initialToolNodes, initializedToolNodes, deferredToolMounting: true, transferBaseline: { server: "vite-dev", initial: initialTransfer, lesson: lessonTransfer, expanded: expandedTransfer, part2Mock: part2MockTransfer }, smokeElapsedMs: Date.now() - started });
    } catch (error) {
      if (page) {
        await page.screenshot({ path: output + "/failure-" + width + ".png" }).catch(() => {});
        const dockState = await page.locator("aside").evaluateAll(nodes => nodes.map(node => ({ label: node.getAttribute("aria-label"), role: node.getAttribute("role"), display: getComputedStyle(node).display, textareas: node.querySelectorAll("textarea").length }))).catch(() => []);
        await writeFile(output + "/failure-" + width + ".json", JSON.stringify({ width, message: String(error), browserErrors, dockState }, null, 2));
        console.error(JSON.stringify({ width, browserErrors, dockState }));
      }
      throw error;
    } finally { await context.close(); }
  }
} finally {
  await browser.close();
  await writeFile(output + "/results.json", JSON.stringify(evidence, null, 2));
}
