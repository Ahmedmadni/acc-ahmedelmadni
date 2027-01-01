import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [360, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.goto(new URL("/library/standards/ias-16", origin).href, { waitUntil: "networkidle" });
    const sheets = page.locator("#ias16-model-sheets");
    await sheets.waitFor();
    for (const lang of ["en", "ar"]) {
      if (lang === "ar") {
        await page.getByRole("button", { name: "التبديل إلى العربية", exact: true }).click();
      }
      await page.locator(`[data-ias16-html-sheet][lang="${lang}"]`).first().waitFor();
      const models = sheets.locator("[data-ias16-html-sheet]");
      assert.equal(await models.count(), 2);
      assert.equal(await models.first().getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
      for (const model of await models.all()) {
        const id = await model.getAttribute("id");
        await sheets.locator(`nav a[href="#${id}"]`).press("Enter");
        await page.waitForURL(location => location.hash === "#" + id);
        const cases = model.locator("[data-ias16-sheet-case]");
        assert.ok(await cases.count() >= (id === "ias16-cost-model" ? 1 : 2));
        for (const [caseIndex, item] of (await cases.all()).entries()) {
          const solution = item.locator("[data-ias16-sheet-calculation]");
          assert.equal(await solution.isVisible(), false);
          await item.locator("summary").press("Enter");
          await solution.waitFor();
          assert.equal(await solution.evaluate(el => getComputedStyle(el).direction), lang === "ar" ? "rtl" : "ltr");
          const expectedFormulas = id === "ias16-cost-model"
            ? ["(120,000 − 12,000) ÷ 6 = 18,000", "120,000 − 2 × 18,000 = 84,000", "84,000 − 74,000 = 10,000"]
            : caseIndex === 0
              ? ["100,000 ÷ 10 = 10,000", "108,000 ÷ 9 = 12,000", "68,000 ÷ 8 = 8,500"]
              : ["72,000 ÷ 9 = 8,000", "90,000 ÷ 8 = 11,250"];
          const formulas = solution.locator("bdi[data-ias16-formula]");
          assert.deepEqual(await formulas.allTextContents(), expectedFormulas, "Exact mathematical reading order");
          for (const formula of await formulas.all()) {
            assert.equal(await formula.getAttribute("dir"), "ltr");
            assert.equal(await formula.evaluate(el => getComputedStyle(el).unicodeBidi), "isolate");
            assert.ok(await formula.evaluate(el => {
              const text = el.firstChild;
              if (!(text instanceof Text)) return false;
              const value = text.textContent ?? "";
              const firstDigit = value.search(/\d/);
              const lastDigit = value.search(/\d\D*$/);
              if (firstDigit < 0 || lastDigit <= firstDigit) return false;
              function point(offset) {
                const range = document.createRange();
                range.setStart(text, offset);
                range.setEnd(text, offset + 1);
                return range.getBoundingClientRect();
              }
              const first = point(firstDigit), last = point(lastDigit);
              return getComputedStyle(el).direction === "ltr" &&
                (last.top > first.top + 1 || (Math.abs(last.top - first.top) <= 1 && first.left < last.left));
            }), "Formula must read left-to-right visually, including across wrapped lines");
          }
          const debit = await item.locator("[data-journal-debit]").getAttribute("data-journal-debit");
          const credit = await item.locator("[data-journal-credit]").getAttribute("data-journal-credit");
          assert.ok(Number(debit) > 0);
          assert.equal(debit, credit);
          if (id === "ias16-cost-model") {
            assert.equal(debit, "28000");
            assert.ok((await solution.innerText()).includes("74,000"));
          }
          await item.locator("summary").press("Enter");
          assert.equal(await solution.isVisible(), false);
        }
        assert.ok(await model.evaluate(el => el.scrollWidth <= el.clientWidth + 1), "Sheet does not overflow");
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Viewport does not overflow");
    }
    await page.goto(new URL("/library/standards/ias-23", origin).href);
    await page.locator("#standard-guide").waitFor();
    assert.equal(await page.locator("[data-ias16-html-sheet]").count(), 0, "Model sheets stay scoped to IAS 16");
    await page.close();
  }
} finally {
  await browser.close();
}
