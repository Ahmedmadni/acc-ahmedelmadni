import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const url = path => new URL(path, origin).href;
const ids = ["ias23-scope-qualifying-asset", "ias23-excluded-costs", "ias23-timing-sheet",
  "ias23-specific-borrowing", "ias23-effective-interest", "ias23-foreign-exchange", "ias23-general-borrowing",
  "ias23-special-cases-sheet", "ias23-post-capitalisation", "ias23-disclosure-sheet", "ias23-capstone-sheet"];
const toNumber = text => Number(text.replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) % 16))
  .replace(/[٫]/g, ".").replace(/[^\d.]/g, ""));
const browser = await chromium.launch({ headless: true });
await mkdir("artifacts/ias23-parity", { recursive: true });
try {
  for (const width of [360, 390, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 850 } });
    const page = await context.newPage();
    await page.goto(url("/library/standards/ias-23"), { waitUntil: "networkidle" });
    const workbook = page.locator("[data-ias23-workbook]");
    await workbook.waitFor();
    for (const lang of ["en", "ar"]) {
      if ((await workbook.getAttribute("lang")) !== lang) await page.getByRole("button", { name: lang === "ar" ? "التبديل إلى العربية" : "Switch to English", exact: true }).click();
      await page.locator(`[data-ias23-workbook][lang="${lang}"]`).waitFor();
      const direction = lang === "ar" ? "rtl" : "ltr";
      assert.equal(await workbook.getAttribute("dir"), direction);
      assert.deepEqual(await workbook.locator("[data-ias23-html-sheet]").evaluateAll(els => els.map(el => el.id)), ids);
      const toc = workbook.locator("[data-ias23-workbook-nav]");
      // Desktop automatically expands on hydration; do not toggle it closed while the effect runs.
      if (width >= 1024) await toc.waitFor();
      else if (!await toc.isVisible()) await workbook.locator("[data-ias23-workbook-contents] > summary").press("Enter");
      await toc.waitFor();
      assert.deepEqual(await toc.locator("ol a").evaluateAll(els => els.map(el => el.hash.slice(1))), ids);
      assert.equal(await workbook.locator("[data-ias23-map-branch]").count(), 7);
      assert.equal(await workbook.locator("#ias23-study-cover a").count(), 3);
      const blueprint = workbook.locator("[data-ias23-blueprint]");
      assert.equal(await blueprint.locator("ol > li").count(), 5);
      for(const href of await blueprint.locator("a").evaluateAll(els=>els.map(el=>el.hash))) {
        assert.equal(await page.locator(href).count(), 1, "Blueprint points to a unique target");
      }
      const alignBelowSticky = (el) => {
        const header = document.querySelector("[data-library-header]")?.getBoundingClientRect().height ?? 0;
        const nav = document.querySelector("[data-study-navigation][data-sticky='true']")?.getBoundingClientRect().height ?? 0;
        window.scrollTo({top:Math.max(0,scrollY+el.getBoundingClientRect().top-header-nav-34), behavior:"instant"});
      };
      await workbook.locator("[data-ias23-mind-map]").evaluate(alignBelowSticky);
      await page.screenshot({path:`artifacts/ias23-parity/map-${lang}-${width}.png`});
      const lifecycle = workbook.locator("[data-ias23-lifecycle]");
      assert.equal(await lifecycle.locator("a").count(), 5);
      assert.ok(await lifecycle.evaluate(el => !!(el.compareDocumentPosition(document.querySelector("[data-ias23-html-sheet]")) & Node.DOCUMENT_POSITION_FOLLOWING)));
      const go = async (link, id) => {
        await link.press("Enter");
        await page.waitForURL(address => address.hash === "#" + id);
        // Wait for the app's sticky-nav correction and focus, not just the native hash.
        await page.waitForFunction(target => document.activeElement?.id === target, id);
      };
      await go(lifecycle.locator("a").first(),ids[0]);
      const pagination = workbook.locator("[data-ias23-sheet-pagination]");
      assert.equal(await pagination.count(), ids.length);
      for (let i = 0; i < ids.length; i++) {
        const prev = pagination.nth(i).locator("[data-ias23-prev]");
        const next = pagination.nth(i).locator("[data-ias23-next]");
        assert.equal(await prev.getAttribute("href"), "#" + (ids[i - 1] ?? "ias23-lifecycle"));
        assert.equal(await next.getAttribute("href"), "#" + (ids[i + 1] ?? "ias23-exam-review"));
      }
      await go(pagination.first().locator("[data-ias23-next]"),ids[1]);
      await go(pagination.nth(1).locator("[data-ias23-prev]"),ids[0]);
      let journals = 0;
      let formulas = 0;
      for (const id of ids) {
        await go(toc.locator(`a[href="#${id}"]`),id);
        const sheet = workbook.locator("#" + id);
        assert.equal(await sheet.getAttribute("dir"), direction);
        assert.equal(await sheet.locator("[data-ias23-exam-trap]").count(), 1);
        assert.ok(await sheet.getByRole("heading",{name:lang==="ar"?"لماذا؟":"Why?",exact:true}).isVisible());
        for (const ref of await sheet.locator('a[href^="https://www.ifrs.org/"]').all()) assert.equal(await ref.evaluate(el=>getComputedStyle(el).textDecorationLine),"none");
        const cases = sheet.locator("[data-ias23-sheet-case]");
        assert.ok(await cases.count() > 0, "Practice case required: " + id);
        for (const item of await cases.all()) {
          const trigger = item.locator("summary");
          const solution = item.locator("[data-ias23-sheet-calculation]");
          assert.equal(await solution.isVisible(), false);
          await trigger.press("Enter");
          await solution.waitFor();
          const explain = item.locator("[data-ias23-explain]");
          assert.ok(await explain.isVisible());
          assert.ok(await solution.evaluate(el=>Boolean(el.compareDocumentPosition(el.closest("article").querySelector("[data-ias23-explain]")) & Node.DOCUMENT_POSITION_FOLLOWING)));
          assert.ok(await item.locator("[data-ias23-show] ol li").count()>0);
          assert.ok((await explain.textContent()).includes("EXPLAIN"));
          assert.equal(await solution.evaluate(el => getComputedStyle(el).direction), direction);
          for (const formula of await solution.locator("[data-ias23-formula]").all()) {
            assert.equal(await formula.getAttribute("dir"), "ltr");
            assert.equal(await formula.evaluate(el => getComputedStyle(el).unicodeBidi), "isolate");
            assert.ok((await formula.textContent()).trim(), "Working row must have a calculation");
            formulas++;
          }
          const totals = [0, 0];
          for (const row of await item.locator("tbody tr").all()) {
            const amounts = (await row.locator("td").allTextContents()).map(toNumber);
            assert.equal(amounts.length, 2);
            totals[0] += amounts[0]; totals[1] += amounts[1];
          }
          assert.ok(totals[0] > 0);
          assert.equal(totals[0], totals[1], "Rendered journals balance: " + id);
          assert.equal(await item.locator("[data-journal-debit]").getAttribute("data-journal-debit"), String(totals[0]));
          assert.equal(await item.locator("[data-journal-credit]").getAttribute("data-journal-credit"), String(totals[1]));
          if (id === "ias23-capstone-sheet") {
            assert.equal(totals[0], 118000);
            const math = (await solution.locator("[data-ias23-formula]").allTextContents()).join(" ");
            for (const value of ["47,000","7.2%","18,000"]) assert.ok(math.includes(value), "Expected capstone amount " + value);
          }
          if (id === "ias23-capstone-sheet") {
            await solution.evaluate(alignBelowSticky);
            await page.screenshot({path:`artifacts/ias23-parity/working-${lang}-${width}.png`});
          }
          await trigger.press("Enter");
          journals++;
        }
        assert.ok(await sheet.locator('a[href^="https://www.ifrs.org/"]').count() > 0);
        assert.ok(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
      }
      assert.equal(journals, 12);
      const exam = workbook.locator("[data-ias23-exam-review]");
      assert.equal(await exam.locator("[data-ias23-exam-time] > div").count(),3);
      assert.equal(await exam.locator("[data-ias23-exam-keywords] a").count(),4);
      const writtenModels=exam.locator("[data-written-model]");
      assert.equal(await writtenModels.count(),2);
      for (const written of await writtenModels.all()) {
      await written.locator("summary").press("Enter");
      assert.ok(await written.locator("[data-ias23-written-show]").isVisible());
      assert.ok(await written.locator("[data-ias23-written-explain]").isVisible());
      assert.ok(await written.locator("[data-ias23-written-show]").evaluate(el=>Boolean(el.compareDocumentPosition(el.closest("[data-written-model]").querySelector("[data-ias23-written-explain]")) & Node.DOCUMENT_POSITION_FOLLOWING)));
      await written.locator("summary").press("Enter");
      }
      const quick = workbook.locator("[data-ias23-quick-review]");
      assert.equal(await quick.locator("[data-ias23-quick-calculation]").count(),2);
      assert.equal(await quick.locator("iframe").count(),1);
      const print = quick.frameLocator("iframe");
      assert.equal(await print.locator("tbody tr").count(),7);
      for (const exercise of await quick.locator("[data-ias23-quick-calculation]").all()) {
        await exercise.locator("summary").press("Enter");
        assert.ok(await exercise.locator("[data-ias23-quick-show]").isVisible());
        assert.ok(await exercise.locator("[data-ias23-quick-explain]").isVisible());
      }
      const questions = exam.locator("[data-ias23-mcq]");
      assert.equal(await questions.count(), 10);
      assert.equal(await exam.locator("table").count(), 4, "Two diagnostics and two written-case journals");
      assert.equal(await exam.locator("[data-written-model] table").count(), 2);
      for (const question of await questions.all()) {
        const options = question.getByRole("radio");
        const feedback = question.locator("[data-ias23-mcq-feedback]");
        const check = question.getByRole("button");
        assert.equal(await options.count(), 4);
        assert.equal(await feedback.textContent(), "");
        assert.ok(await check.isDisabled());
        await options.first().check();
        assert.ok(await check.isEnabled());
        await check.press("Enter");
        assert.ok((await feedback.textContent()).includes(lang === "ar" ? "الإجابة:" : "Answer:"));
        assert.ok(await feedback.locator("bdi").textContent());
        await options.nth(1).check();
        assert.equal(await feedback.textContent(), "", "Changing a choice requires rechecking");
      }
      assert.equal(formulas, 37);
      const interactive=page.locator("#ias23-capitalisation-practice");
      await interactive.waitFor();
      await interactive.locator("details > summary").first().press("Enter");
      assert.ok(await interactive.locator("[data-ias23-practice-show]").isVisible());
      assert.ok(await interactive.locator("[data-ias23-practice-explain]").isVisible());
      await interactive.locator("details > summary").first().press("Enter");
      const joint=page.locator("#ias16-ias23-capstone");
      await joint.waitFor();
      await joint.locator('input[value="ready"]').check();
      await joint.getByRole("button",{name:lang==="ar"?"راجع إجابتي":"Check my answer",exact:true}).click();
      await joint.locator("details > summary").first().press("Enter");
      assert.ok(await joint.locator("[data-ias23-joint-show]").isVisible());
      assert.ok(await joint.locator("[data-ias23-joint-explain]").isVisible());
      assert.ok(await joint.locator("[data-ias23-joint-show]").evaluate(el=>Boolean(el.compareDocumentPosition(el.closest("details").querySelector("[data-ias23-joint-explain]")) & Node.DOCUMENT_POSITION_FOLLOWING)));
      assert.ok((await joint.locator("[data-ias23-joint-show]").textContent()).includes("525,500"));
      await joint.locator("details > summary").first().press("Enter");
      const indexLink = workbook.locator('a[href="/library/glossary?standard=ias-23"]');
      assert.equal(await indexLink.count(),2);
      for (const link of await indexLink.all()) assert.equal((await link.textContent()).trim(), lang === "ar" ? "فهرس المصطلحات" : "Terminology Index");
      const glossary = await context.newPage();
      await glossary.setViewportSize({ width, height:850 });
      const keyword=exam.locator("[data-ias23-exam-keywords] a").first();
      await glossary.goto(url(await keyword.getAttribute("href")), { waitUntil: "networkidle" });
      await glossary.locator("#glossary-qualifying-asset").waitFor();
      assert.equal(await glossary.locator("#dipifr-glossary-standard").inputValue(),"ias-23");
      assert.equal(await glossary.locator("#dipifr-glossary-query").inputValue(),"Qualifying asset");
      await glossary.close();
      assert.ok(await workbook.locator('a[href="#ias16-ias23-capstone"]').count());
      assert.equal(await page.locator("[data-ias16-html-sheet]").count(), 0, "IAS16 test selectors remain scoped");
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    }
    await page.goto(url("/library/standards/ias-16"), { waitUntil: "networkidle" });
    assert.equal(await page.locator("[data-ias23-workbook]").count(), 0);
    assert.equal(await page.locator("[data-ias16-html-sheet]").count(), 9);
    console.log("IAS23_PARITY_OK",width,"AR/EN 11 sheets, 12 workings and balanced journals, 7 branches, 5 decision nodes, written practice, 10 MCQ, print and glossary");
    await context.close();
  }
} finally {
  await browser.close();
}
