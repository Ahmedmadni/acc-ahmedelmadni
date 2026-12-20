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
        for (const item of await cases.all()) {
          const solution = item.locator("[data-ias16-sheet-calculation]");
          assert.equal(await solution.isVisible(), false);
          await item.locator("summary").press("Enter");
          await solution.waitFor();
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
