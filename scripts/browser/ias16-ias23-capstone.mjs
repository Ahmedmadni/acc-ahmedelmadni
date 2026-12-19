import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [360, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.goto(new URL("/library/standards/ias-23", origin).href, { waitUntil: "networkidle" });
    const section = page.locator("#ias16-ias23-capstone");
    await section.waitFor();
    for (const lang of ["ar", "en"]) {
      if ((await section.getAttribute("lang")) !== lang) {
        await page.getByRole("button", { name: lang === "ar" ? "التبديل إلى العربية" : "Switch to English", exact: true }).click();
      }
      await page.locator(`#ias16-ias23-capstone[lang="${lang}"]`).waitFor();
      assert.equal(await section.getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
      const solution = section.locator(":scope > details ol");
      const reveal = section.locator(":scope > details > summary");
      assert.equal(await reveal.count(), 0, "No solution before submitting an answer");
      await section.locator('input[value="production"]').check();
      assert.equal(await reveal.count(), 0, "Selection alone does not disclose the answer");
      await section.locator('button[type="submit"]').focus();
      await page.keyboard.press("Enter");
      await section.getByRole("status").getByText(lang === "ar" ? /راجع الفرق/ : /Recheck the distinction/).waitFor();
      await section.locator('input[value="ready"]').check();
      assert.equal(await reveal.count(), 0, "Changing the answer clears old feedback");
      await section.locator('button[type="submit"]').focus();
      await page.keyboard.press("Enter");
      await section.getByRole("status").getByText(lang === "ar" ? /صحيح/ : /Correct/).waitFor();
      assert.equal(await solution.isVisible(), false);
      await reveal.focus();
      await page.keyboard.press("Enter");
      await solution.waitFor();
      const rendered = await solution.innerText();
      const formatter = new Intl.NumberFormat(lang === "ar" ? "ar-SA" : "en");
      for (const value of [558_000, 32_500, 525_500, 10_833.33, 21_666.67]) assert.ok(rendered.includes(formatter.format(value)));
      assert.ok(rendered.includes("IAS 23:17, 22; IAS 16:55"));
      assert.ok(rendered.includes("IAS 16:43, 50–51, 55"));
      assert.ok(rendered.includes("IAS 16:48–49; IAS 2:12–13, 34"));
      assert.ok(rendered.includes(lang === "ar" ? "تكلفة المبيعات" : "cost of sales"));
      assert.equal(await section.evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
      await page.keyboard.press("Enter");
      assert.equal(await solution.isVisible(), false);
    }
    await page.goto(new URL("/library/standards/ias-16", origin).href);
    await page.locator("#standard-guide").waitFor();
    assert.equal(await section.count(), 0, "Capstone stays on IAS 23");
    await page.locator('a[href="/library/standards/ias-23#ias16-ias23-capstone"]').click();
    await page.waitForURL("**/library/standards/ias-23#ias16-ias23-capstone");
    await section.waitFor();
    await page.close();
    console.log("Arabic and English joint-capstone browser checks passed at " + width + "px");
  }
} finally {
  await browser.close();
}
