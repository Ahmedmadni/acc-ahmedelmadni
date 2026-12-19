import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [360, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.goto(new URL("/library/standards/ias-16", origin).href, { waitUntil: "networkidle" });
    const section = page.locator("#ias16-initial-cost-practice");
    await section.waitFor();
    for (const lang of ["en", "ar"]) {
      if (await section.getAttribute("lang") !== lang) {
        await page.getByRole("button", { name: lang === "ar" ? "التبديل إلى العربية" : "Switch to English", exact: true }).click();
      }
      await page.locator(`#ias16-initial-cost-practice[lang="${lang}"]`).waitFor();
      await section.locator("form select").first().waitFor();
      assert.equal(await section.getAttribute("lang"), lang);
      assert.equal(await section.getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
      const decisionFlow = section.locator("details").first();
      await decisionFlow.locator("summary").click();
      const flowText = await decisionFlow.innerText();
      for (const required of lang === "ar"
        ? ["تأجيره للغير", "رسوم الاستيراد", "غير القابلة للاسترداد", "IAS 37", "IAS 2", "IFRIC 1"]
        : ["rent to others", "import duties", "non-refundable purchase taxes", "IAS 37", "IAS 2", "IFRIC 1"]) {
        assert.ok(flowText.includes(required), "Missing decision rule: " + required);
      }
      const solve = section.locator('button[type=submit]');
      const result = section.locator("[data-ias16-solution]");
      assert.equal(await result.count(), 0);
      await solve.focus();
      await page.keyboard.press("Enter");
      await section.getByRole("status").getByText(lang === "ar" ? "اختر معالجة لكل البنود أولًا." : "Classify every item first.").waitFor();
      const choice = section.locator("select");
      assert.equal(await choice.count(), 7);
      for (const [index, value] of ["asset","asset","asset","asset","expense","inventory","proceeds"].entries()) {
        await choice.nth(index).selectOption(value);
      }
      await solve.focus();
      await page.keyboard.press("Enter");
      await result.waitFor();
      const locale = lang === "ar" ? "ar-SA" : "en-GB";
      const formatted = new Intl.NumberFormat(locale).format(104000);
      assert.ok((await result.innerText()).includes(formatted));
      assert.equal(await result.locator("article").count(), 4);
      assert.equal(await section.evaluate(el => el.scrollWidth <= el.clientWidth + 1), true, "No section overflow");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, "No viewport overflow");
      await choice.first().selectOption("expense");
      assert.equal(await result.count(), 0, "Changing an answer hides the old solution");
      // Full reload resets the attempt; application language selection persists.
      await page.reload({ waitUntil: "networkidle" });
      await section.waitFor();
    }
    await page.goto(new URL("/library/standards/ias-23", origin).href);
    await page.locator("#standard-guide").waitFor();
    assert.equal(await section.count(), 0, "IAS 16-only exercise must not appear on IAS 23");
    await page.close();
    console.log("IAS 16 browser checks passed on both languages at " + width + "px");
  }
} finally {
  await browser.close();
}
