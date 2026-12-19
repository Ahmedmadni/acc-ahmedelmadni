import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [360, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.goto(new URL("/library/standards/ias-23", origin).href, { waitUntil: "networkidle" });
    const section = page.locator("#ias23-capitalisation-practice");
    await section.waitFor();
    for (const lang of ["ar", "en"]) {
      if ((await section.getAttribute("lang")) !== lang) {
        await page.getByRole("button", { name: lang === "ar" ? "التبديل إلى العربية" : "Switch to English", exact: true }).click();
      }
      await page.locator(`#ias23-capitalisation-practice[lang="${lang}"]`).waitFor();
      assert.equal(await section.getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
      const solution = section.locator("details ol");
      const reveal = section.locator(":scope > details > summary");
      assert.equal(await solution.isVisible(), false);
      await reveal.focus();
      await page.keyboard.press("Enter");
      await solution.waitFor();
      const rendered = await solution.innerText();
      const formatter = new Intl.NumberFormat(lang === "ar" ? "ar-SA" : "en");
      for (const value of [52_000, 17_500, 69_500, 306_000]) assert.ok(rendered.includes(formatter.format(value)));
      assert.ok(rendered.includes("IAS 23:12–13"));
      assert.ok(rendered.includes("IAS 23:24–26"));
      assert.equal(await section.evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
      await page.keyboard.press("Enter");
      assert.equal(await solution.isVisible(), false);
    }
    await page.goto(new URL("/library/standards/ias-16", origin).href);
    await page.locator("#standard-guide").waitFor();
    assert.equal(await section.count(), 0, "IAS 23 practice remains scoped to its own standard");
    await page.close();
    console.log("Arabic and English IAS 23 browser checks passed at " + width + "px");
  }
} finally {
  await browser.close();
}
