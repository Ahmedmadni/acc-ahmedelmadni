// Exercise the actual library routes against an isolated local app.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const base = new URL(process.env.CMA_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(base.hostname));
const output = "artifacts/cma-browser";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
const evidence = [];
const labels = {
  en: { open: "Open notebook", close: "Close notebook", editor: "Notebook typing area", aside: "Study Notebook" },
  ar: { open: "فتح الدفتر", close: "إغلاق الدفتر", editor: "كتابة الملاحظات", aside: "دفتر المذاكرة" },
};
try {
  for (const width of [360, 390, 900, 1440]) {
    for (const lang of ["en", "ar"]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, locale: lang });
      try {
        await context.route("**/*", route => new URL(route.request().url()).origin === base.origin ? route.continue() : route.abort());
        await context.addInitScript(language => {
          localStorage.setItem("accounting-library-cma-language-v1", language);
          localStorage.setItem("accounting-library-ifrs-language-v1", language);
        }, lang);
        const page = await context.newPage();
        const { open, close, editor, aside } = labels[lang];
        const dock = page.locator(`aside[aria-label="${aside}"]`);
        const launch = page.getByRole("button", { name: open, exact: true });
        const main = page.locator("[data-study-main]");
        const split = page.locator("[data-study-split]");
        const closed = async () => {
          await dock.locator("xpath=self::*[@data-notebook-hydrated='true']").waitFor({ state: "attached" });
          await launch.waitFor({ state: "visible" });
          await dock.waitFor({ state: "hidden" });
          assert.equal(await launch.getAttribute("aria-expanded"), "false");
          const [mainBox, splitBox] = await Promise.all([main.boundingBox(), split.boundingBox()]);
          assert.ok(mainBox && splitBox && Math.abs(mainBox.width - splitBox.width) < 2, "Closed notebook must not reserve a second column");
          await page.waitForFunction(() => document.body.style.overflow !== "hidden");
        };
        const opened = async () => {
          await launch.click();
          await dock.waitFor({ state: "visible" });
          await dock.getByRole("textbox", { name: editor, exact: true }).waitFor();
          // On desktop the lesson and notebook remain adjacent; on mobile it is a drawer.
          assert.equal(await dock.getAttribute("role"), width >= 900 ? "complementary" : "dialog");
          if (width >= 900) {
            const [mainBox, splitBox] = await Promise.all([main.boundingBox(), split.boundingBox()]);
            assert.ok(mainBox.width < splitBox.width - 250, "Desktop split opens only after the button");
          } else {
            await page.waitForFunction(() => document.body.style.overflow === "hidden");
          }
        };
        for (const path of ["/library/cma", "/library/standards/ias-16"]) {
          assert.ok((await page.goto(new URL(path, base).href, { waitUntil: "domcontentloaded" }))?.ok());
          // Wait for the notebook's real hydration and local storage effect.
          await page.waitForFunction(() => !!localStorage.getItem("study-notebook-pages-v1"));
          await closed();
          const name = path.includes("cma") ? "cma" : "ias16";
          await page.screenshot({ path: `${output}/notebook-closed-${name}-${lang}-${width}.png` });
          await opened();
          const input = dock.getByRole("textbox", { name: editor, exact: true });
          const note = `Review ${name} ${lang} ${width} — ملاحظة تجريبية`;
          await input.fill(note);
          await page.waitForFunction(text => localStorage.getItem("study-notebook-pages-v1")?.includes(text), note);
          await page.screenshot({ path: `${output}/notebook-open-${name}-${lang}-${width}.png` });
          await dock.getByRole("button", { name: close, exact: true }).click();
          await closed();
          await opened();
          assert.equal(await input.inputValue(), note, "Closing must preserve the note");
          // Reload with the notebook still open, not after closing it.
          await page.reload({ waitUntil: "domcontentloaded" });
          await closed();
          await opened();
          assert.equal(await input.inputValue(), note, "Reload starts closed but preserves the note");
          if (width < 900) await page.keyboard.press("Escape");
          else await dock.getByRole("button", { name: close, exact: true }).click();
          await closed();
          evidence.push({ width, lang, path, initialClosed: true, explicitOpen: true, fullWidthWhenClosed: true, reloadClosed: true, notePreserved: true });
        }

        // A client-side transition within the still-mounted library must not reopen it.
        await opened();
        // On narrow screens the overlay intentionally covers navigation, so exercise
        // the transition from an opened desktop dock after a breakpoint change.
        if (width < 900) {
          await page.setViewportSize({ width: 1440, height: 900 });
          await page.waitForFunction(() => document.body.style.overflow !== "hidden");
        }
        await page.locator('a[href="/library/certifications"]').first().click();
        await page.waitForURL("**/library/certifications");
        await page.locator('aside[aria-label="Study Notebook"], aside[aria-label="دفتر المذاكرة"]').waitFor({ state: "detached" });
        await page.locator('[data-certification-cma-link]').click();
        await page.waitForURL("**/library/cma");
        await closed();
        if (width < 900) {
          await page.setViewportSize({ width, height: 900 });
          await closed();
        }
      } finally {
        await context.close();
      }
    }
  }
  await writeFile(output + "/study-notebook-visibility.json", JSON.stringify(evidence, null, 2));
  console.log(`STUDY_NOTEBOOK_VISIBILITY=${JSON.stringify(evidence)}`);
} finally {
  await browser.close();
}
