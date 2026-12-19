import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use local preview");
const url = new URL("/library/standards", origin).href;
const key = "dipifr-study-progress-v1";
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [360, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.goto(url, { waitUntil: "networkidle" });
    const section = page.locator("#dipifr-progress");
    const field = section.locator("#dipifr-progress-ias16");
    for (const lang of ["en", "ar"]) {
      if (await section.getAttribute("lang") !== lang) {
        await page.getByRole("button", { name: lang === "ar" ? "التبديل إلى العربية" : "Switch to English", exact: true }).click();
      }
      await page.locator(`#dipifr-progress[lang="${lang}"] [data-storage="available"]`).waitFor();
      assert.equal(await section.getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
      assert.equal(await section.getByRole("combobox").count(), 4);
      assert.equal(await field.locator("option").count(), 5);
      assert.ok(await section.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      const planner = section.locator("#dipifr-weekly-plan");
      await planner.locator('[data-weekly-storage="available"]').waitFor();
      const start = planner.locator('input[type="date"]');
      await start.fill("2024-02-27");
      assert.deepEqual(await planner.locator("time").evaluateAll(items => items.map(item => item.dateTime)),
        ["2024-02-27", "2024-02-29", "2024-03-02", "2024-03-04"]);
      const finished = planner.getByRole("checkbox").first();
      if (!await finished.isChecked()) {
        await finished.focus();
        await page.keyboard.press("Space");
      }
      await planner.locator('[data-weekly-completed="1"][data-weekly-due="3"]').waitFor();
      const wanted = lang === "en" ? "mastered" : "not-started";
      await field.focus();
      await page.keyboard.press(lang === "en" ? "End" : "Home");
      await field.locator(`option[value="${wanted}"]:checked`).waitFor({ state: "attached" });
      await section.locator(`[data-mastered="${lang === "en" ? 1 : 0}"]`).waitFor();
      await page.reload({ waitUntil: "networkidle" });
      await section.locator('[data-storage="available"]').waitFor();
      assert.equal(await field.inputValue(), wanted);
      await planner.locator('[data-weekly-storage="available"]').waitFor();
      assert.equal(await start.inputValue(), "2024-02-27");
      assert.equal(await finished.isChecked(), true);
    }
    await page.evaluate(key => {
      localStorage.setItem(key, "{invalid");
      localStorage.setItem("dipifr-weekly-study-v1", "{invalid-week");
    }, key);
    await page.reload({ waitUntil: "networkidle" });
    await section.locator('[data-storage="temporary"]').waitFor();
    await field.selectOption("mastered");
    assert.equal(await page.evaluate(key => localStorage.getItem(key), key), "{invalid");
    assert.equal(await field.inputValue(), "mastered");
    const invalidPlanner = section.locator("#dipifr-weekly-plan");
    await invalidPlanner.locator('[data-weekly-storage="temporary"]').waitFor();
    await invalidPlanner.locator('input[type="date"]').fill("2024-03-01");
    assert.equal(await invalidPlanner.locator("time").count(), 4);
    assert.equal(await page.evaluate(() => localStorage.getItem("dipifr-weekly-study-v1")), "{invalid-week");
    await page.close();

    const unavailable = await browser.newPage({ viewport: { width, height: 800 } });
    await unavailable.addInitScript(key => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (name, value) {
        if (name === key) throw new DOMException("Simulated storage write failure", "QuotaExceededError");
        return original.call(this, name, value);
      };
    }, key);
    await unavailable.goto(url, { waitUntil: "networkidle" });
    const fallback = unavailable.locator("#dipifr-progress");
    await fallback.locator('[data-storage="available"]').waitFor();
    const fallbackField = fallback.locator("#dipifr-progress-ias23");
    await fallbackField.selectOption("practised");
    await fallback.locator('[data-storage="temporary"]').waitFor();
    assert.equal(await fallbackField.inputValue(), "practised");
    await unavailable.reload({ waitUntil: "networkidle" });
    await fallback.locator('[data-storage="available"]').waitFor();
    assert.equal(await fallbackField.inputValue(), "not-started");
    await unavailable.close();
    console.log("DipIFR progress checks passed at " + width + "px");
  }
} finally {
  await browser.close();
}
