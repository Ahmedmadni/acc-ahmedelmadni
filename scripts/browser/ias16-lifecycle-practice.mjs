import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [360, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    for (const lang of ["en", "ar"]) {
      await page.goto(new URL("/library/standards/ias-16", origin).href, { waitUntil: "networkidle" });
      const section = page.locator("#ias16-lifecycle-practice");
      await section.waitFor();
      if (await section.getAttribute("lang") !== lang) {
        await page.getByRole("button", { name: lang === "ar" ? "التبديل إلى العربية" : "Switch to English", exact: true }).click();
      }
      await page.locator(`#ias16-lifecycle-practice[lang="${lang}"]`).waitFor();
      assert.equal(await section.getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
      const figures = section.getByRole("textbox");
      assert.equal(await figures.count(), 4);
      const details = section.locator("details").first();
      assert.equal(await details.getAttribute("open"), null);
      const button = section.locator("button[type=submit]");
      await button.focus();
      await page.keyboard.press("Enter");
      const status = section.getByRole("status");
      await status.getByText(lang === "ar" ? /أدخل أربعة/ : /Enter all four/).waitFor();
      const correct = lang === "ar" ? ["١٠٬٠٠٠", "١٤٠٠٠", "٧٢٬٠٠٠", "٦٠٠٠"] : ["10,000", "14000", "72,000", "6000"];
      for (const [index, value] of correct.entries()) {
        await figures.nth(index).fill(index === 1 ? "12000" : value);
      }
      await button.focus();
      await page.keyboard.press("Enter");
      await status.getByText(lang === "ar" ? /راجع البنود/ : /Recheck/).waitFor();
      assert.equal(await details.getAttribute("open"), null, "Feedback does not reveal the solution");
      assert.equal(await section.locator("#ias16-lifecycle-feedback-1").innerText(), lang === "ar" ? "أعد الحساب" : "Recalculate");
      await figures.nth(1).fill(correct[1]);
      assert.equal(await status.innerText(), "");
      await button.focus();
      await page.keyboard.press("Enter");
      await status.getByText(lang === "ar" ? /الأرقام الأربعة متطابقة/ : /All four figures match/).waitFor();
      const reveal = details.locator("summary");
      await reveal.focus();
      await page.keyboard.press("Enter");
      await details.getByText(/126,000/).waitFor();
      assert.equal(await section.evaluate(el => el.scrollWidth <= el.clientWidth + 1), true, "No section overflow");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, "No viewport overflow");
    }
    await page.goto(new URL("/library/standards/ias-23", origin).href);
    await page.locator("#standard-guide").waitFor();
    assert.equal(await page.locator("#ias16-lifecycle-practice").count(), 0);
    await page.close();
    console.log("IAS 16 lifecycle checks passed in both languages at " + width + "px");
  }
} finally {
  await browser.close();
}
