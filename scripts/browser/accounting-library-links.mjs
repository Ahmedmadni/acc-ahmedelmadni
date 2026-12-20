import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use local preview");
const routes = ["/library", "/library/certifications", "/library/standards",
  "/library/standards/ias-16", "/library/standards/ias-23", "/library/glossary",
  "/library/cma", "/library/books", "/library/courses", "/library/templates", "/library/articles"];
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [360, 390]) {
    for (const lang of ["ar", "en"]) {
      const page = await browser.newPage({ viewport: { width, height: 800 } });
      await page.addInitScript(lang => {
        localStorage.setItem("global-lang", lang);
        localStorage.setItem("accounting-library-ifrs-language-v1", lang);
        localStorage.setItem("accounting-library-cma-language-v1", lang);
      }, lang);
      for (const path of routes) {
        await page.goto(new URL(path, origin).href, { waitUntil: "networkidle" });
        const scope = page.locator(".accounting-library-no-underlines");
        const dir = lang === "ar" ? "rtl" : "ltr";
        await scope.and(page.locator('[dir="' + dir + '"]')).waitFor();
        assert.equal(await scope.getAttribute("dir"), dir);
        const underlines = await scope.locator("a, u, ins, [class*='underline']").evaluateAll(nodes =>
          nodes.filter(el => getComputedStyle(el).textDecorationLine.includes("underline")).map(el => el.textContent?.trim()));
        assert.deepEqual(underlines, [], "No resting underlines at " + path);
        const link = scope.locator("[data-library-tabs] a[href='/library/certifications']").first();
        await link.hover();
        assert.ok(!(await link.evaluate(el => getComputedStyle(el).textDecorationLine)).includes("underline"));
        await page.keyboard.press("Tab");
        await link.focus();
        const keyboard = await link.evaluate(el => {
          const style = getComputedStyle(el);
          return { visible: el.matches(":focus-visible"), outline: style.outlineStyle, width: parseFloat(style.outlineWidth),
            decoration: style.textDecorationLine };
        });
        assert.ok(keyboard.visible && keyboard.outline !== "none" && keyboard.width >= 2, `Keyboard focus remains visible (${width}px, ${lang}, ${path}): ${JSON.stringify(keyboard)}`);
        assert.ok(!keyboard.decoration.includes("underline"));
      }
      await page.close();
    }
  }
} finally {
  await browser.close();
}
