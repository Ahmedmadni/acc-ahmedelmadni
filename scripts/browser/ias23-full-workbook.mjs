import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const url = path => new URL(path, origin).href;
const ids = ["ias23-scope-qualifying-asset", "ias23-excluded-costs", "ias23-timing-sheet",
  "ias23-specific-borrowing", "ias23-effective-interest", "ias23-foreign-exchange", "ias23-general-borrowing",
  "ias23-special-cases-sheet", "ias23-post-capitalisation", "ias23-disclosure-sheet", "ias23-capstone-sheet"];
const toNumber = text => Number(text.replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) % 16))
  .replace(/[٫]/g, ".").replace(/[^\d.]/g, ""));
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [360, 390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    await page.goto(url("/library/standards/ias-23"), { waitUntil: "networkidle" });
    const workbook = page.locator("[data-ias23-workbook]");
    await workbook.waitFor();
    for (const lang of ["en", "ar"]) {
      if (lang === "ar") await page.getByRole("button", { name: "التبديل إلى العربية", exact: true }).click();
      await page.locator(`[data-ias23-workbook][lang="${lang}"]`).waitFor();
      const direction = lang === "ar" ? "rtl" : "ltr";
      assert.equal(await workbook.getAttribute("dir"), direction);
      assert.deepEqual(await workbook.locator("[data-ias23-html-sheet]").evaluateAll(els => els.map(el => el.id)), ids);
      const toc = workbook.locator("[data-ias23-workbook-nav]");
      if (!await toc.isVisible()) await workbook.locator("[data-ias23-workbook-contents] > summary").press("Enter");
      await toc.waitFor();
      assert.deepEqual(await toc.locator("ol a").evaluateAll(els => els.map(el => el.hash.slice(1))), ids);
      const lifecycle = workbook.locator("[data-ias23-lifecycle]");
      assert.equal(await lifecycle.locator("a").count(), 5);
      assert.ok(await lifecycle.evaluate(el => !!(el.compareDocumentPosition(document.querySelector("[data-ias23-html-sheet]")) & Node.DOCUMENT_POSITION_FOLLOWING)));
      await lifecycle.locator("a").first().press("Enter");
      await page.waitForURL(address => address.hash === "#" + ids[0]);
      const pagination = workbook.locator("[data-ias23-sheet-pagination]");
      assert.equal(await pagination.count(), ids.length);
      for (let i = 0; i < ids.length; i++) {
        const prev = pagination.nth(i).locator("[data-ias23-prev]");
        const next = pagination.nth(i).locator("[data-ias23-next]");
        assert.equal(await prev.getAttribute("href"), "#" + (ids[i - 1] ?? "ias23-lifecycle"));
        assert.equal(await next.getAttribute("href"), "#" + (ids[i + 1] ?? "ias23-exam-review"));
      }
      await pagination.first().locator("[data-ias23-next]").press("Enter");
      await page.waitForURL(address => address.hash === "#" + ids[1]);
      await pagination.nth(1).locator("[data-ias23-prev]").press("Enter");
      await page.waitForURL(address => address.hash === "#" + ids[0]);
      let journals = 0;
      let formulas = 0;
      for (const id of ids) {
        await toc.locator(`a[href="#${id}"]`).press("Enter");
        await page.waitForURL(address => address.hash === "#" + id);
        const sheet = workbook.locator("#" + id);
        assert.equal(await sheet.getAttribute("dir"), direction);
        const cases = sheet.locator("[data-ias23-sheet-case]");
        assert.ok(await cases.count() > 0, "Practice case required: " + id);
        for (const item of await cases.all()) {
          const trigger = item.locator("summary");
          const solution = item.locator("[data-ias23-sheet-calculation]");
          assert.equal(await solution.isVisible(), false);
          await trigger.press("Enter");
          await solution.waitFor();
          assert.equal(await solution.evaluate(el => getComputedStyle(el).direction), direction);
          for (const formula of await solution.locator("[data-ias23-formula]").all()) {
            assert.equal(await formula.getAttribute("dir"), "ltr");
            assert.equal(await formula.evaluate(el => getComputedStyle(el).unicodeBidi), "isolate");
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
          await trigger.press("Enter");
          journals++;
        }
        assert.ok(await sheet.locator('a[href^="https://www.ifrs.org/"]').count() > 0);
        assert.ok(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
      }
      assert.equal(journals, 12);
      const exam = workbook.locator("[data-ias23-exam-review]");
      const questions = exam.locator("[data-ias23-mcq]");
      assert.equal(await questions.count(), 10);
      assert.equal(await exam.locator("table").count(), 3, "Two diagnostics and one written-case journal");
      assert.equal(await exam.locator("[data-written-model] table").count(), 1);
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
      assert.ok(formulas >= 7);
      await page.locator("#ias23-capitalisation-practice").waitFor();
      await page.locator("#ias16-ias23-capstone").waitFor();
      const indexLink = workbook.locator('a[href="/library/glossary?standard=ias-23"]');
      assert.equal((await indexLink.textContent()).trim(), lang === "ar" ? "فهرس المصطلحات" : "Terminology Index");
      assert.ok(await workbook.locator('a[href="#ias16-ias23-capstone"]').count());
      assert.equal(await page.locator("[data-ias16-html-sheet]").count(), 0, "IAS16 test selectors remain scoped");
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    }
    await page.goto(url("/library/standards/ias-16"), { waitUntil: "networkidle" });
    assert.equal(await page.locator("[data-ias23-workbook]").count(), 0);
    assert.equal(await page.locator("[data-ias16-html-sheet]").count(), 9);
    await page.close();
  }
} finally {
  await browser.close();
}
