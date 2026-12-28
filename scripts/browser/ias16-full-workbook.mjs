import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const url = path => new URL(path, origin).href;
const ids = [
  "ias16-recognition-sheet",
  "ias16-subsequent-costs-sheet",
  "ias16-initial-measurement-sheet",
  "ias16-cost-model",
  "ias16-revaluation-sheet",
  "ias16-depreciation",
  "ias16-impairment-compensation",
  "ias16-derecognition",
  "ias16-presentation-disclosure",
];
const toNumber = text => Number(text
  .replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) % 16))
  .replace(/[^\d]/g, ""));
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [360, 390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    await page.goto(url("/library/standards/ias-16"), { waitUntil: "networkidle" });
    const workbook = page.locator("[data-ias16-workbook]");
    await workbook.waitFor();
    for (const lang of ["en", "ar"]) {
      if ((await workbook.getAttribute("lang")) !== lang) {
        await page.getByRole("button", { name: lang === "ar" ? "التبديل إلى العربية" : "Switch to English", exact: true }).click();
      }
      await page.locator(`[data-ias16-workbook][lang="${lang}"]`).waitFor();
      const direction = lang === "ar" ? "rtl" : "ltr";
      assert.equal(await workbook.getAttribute("dir"), direction);
      const worksheets = workbook.locator("[data-ias16-html-sheet]");
      assert.deepEqual(await worksheets.evaluateAll(els => els.map(el => el.id)), ids, "All nine worksheets in learning order");
      const toc = workbook.locator("[data-ias16-workbook-nav]");
      // Desktop automatically expands on hydration; do not toggle it closed while the effect runs.
      if (width >= 1024) await toc.waitFor();
      else if (!await toc.isVisible()) await workbook.locator("[data-ias16-workbook-contents] > summary").press("Enter");
      await toc.waitFor();
      assert.deepEqual(await toc.locator("a").evaluateAll(els => els.map(el => el.hash.slice(1))), ids);
      let journals = 0;
      let formulas = 0;
      for (const id of ids) {
        const link = toc.locator(`a[href="#${id}"]`);
        // Center the real control below the sticky toolbar before invoking it.
        await link.evaluate(el => el.scrollIntoView({block:"center", behavior:"instant"}));
        await link.click();
        await page.waitForURL(address => address.hash === "#" + id);
        const sheet = workbook.locator("#" + id);
        assert.equal(await sheet.getAttribute("dir"), direction);
        const cases = sheet.locator("[data-ias16-sheet-case]");
        assert.ok(await cases.count() > 0, "Each worksheet offers a practice case: " + id);
        for (const item of await cases.all()) {
          const solution = item.locator("[data-ias16-sheet-calculation]");
          assert.equal(await solution.isVisible(), false);
          const trigger = item.locator("summary");
          await trigger.press("Enter");
          await solution.waitFor();
          assert.equal(await solution.evaluate(el => getComputedStyle(el).direction), direction);
          for (const formula of await solution.locator("bdi[data-ias16-formula]").all()) {
            assert.equal(await formula.getAttribute("dir"), "ltr");
            assert.equal(await formula.evaluate(el => getComputedStyle(el).unicodeBidi), "isolate");
            formulas++;
          }
          if (await item.locator("[data-journal-debit]").count()) {
            const totals = [0, 0];
            for (const row of await item.locator("tbody tr").all()) {
              const values = (await row.locator("td").allTextContents()).map(toNumber);
              assert.equal(values.length, 2);
              totals[0] += values[0]; totals[1] += values[1];
            }
            assert.ok(totals[0] > 0, "Worked journal debits must be positive");
            assert.equal(totals[0], totals[1], "Displayed debits and credits balance");
            assert.equal(Number(await item.locator("[data-journal-debit]").getAttribute("data-journal-debit")), totals[0]);
            assert.equal(Number(await item.locator("[data-journal-credit]").getAttribute("data-journal-credit")), totals[1]);
            journals++;
          } else {
            assert.equal(await item.locator("[data-ias16-no-journal]").count(), 1, "Explain a presentation-only case");
          }
          await trigger.press("Enter");
        }
        const refs = await sheet.locator('a[href^="https://www.ifrs.org/"]').evaluateAll(els => els.map(el => el.href));
        assert.ok(refs.length > 0 && refs.every(ref => new URL(ref).hostname === "www.ifrs.org"), "Only authoritative reference links promoted");
        assert.ok(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1), "Worksheet has no overflow: " + id);
      }
      assert.ok(journals >= 6 && formulas >= 6, "Multiple cases render actual journals and isolated formulas");
      assert.equal(await page.locator("#ias16-model-sheets [data-ias16-html-sheet]").count(), 2, "Legacy model group preserved");
      for (const id of ["ias16-initial-cost-practice", "ias16-lifecycle-practice", "dipifr-glossary"]) {
        assert.ok(await page.locator("#" + id).count());
      }
      assert.ok(await page.locator('a[href="/library/standards/ias-23#ias16-ias23-capstone"]').count());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      console.log("IAS16_REGRESSION_OK",width,lang);
    }
    await page.goto(url("/library/standards/ias-23"), { waitUntil: "networkidle" });
    assert.equal(await page.locator("[data-ias16-workbook]").count(), 0);
    await page.close();
  }
} finally {
  await browser.close();
}
