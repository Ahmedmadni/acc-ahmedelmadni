import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const url = path => new URL(path, origin).href;
const ids = ["ias23-scope-qualifying-asset", "ias23-specific-borrowing", "ias23-general-borrowing",
  "ias23-timing-sheet", "ias23-special-cases-sheet", "ias23-disclosure-sheet", "ias23-capstone-sheet"];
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
      assert.deepEqual(await toc.locator("a").evaluateAll(els => els.map(el => el.hash.slice(1))), ids);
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
      assert.equal(journals, 8);
      assert.ok(formulas >= 7);
      await page.locator("#ias23-capitalisation-practice").waitFor();
      await page.locator("#ias16-ias23-capstone").waitFor();
      await workbook.locator('a[href="/library/glossary?standard=ias-23"]').first().waitFor();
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
