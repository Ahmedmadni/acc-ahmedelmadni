// Run against a local development server; never publish or modify real user data.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const base = new URL(process.env.CMA_SMOKE_URL || "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(base.hostname), "Local server required");
const output = "artifacts/cma-browser";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const evidence = [];
try {
  for (const width of [360, 768, 900, 1024, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, locale: "en-US" });
    let page;
    const browserErrors = [];
    try {
      // Isolate the smoke run from real accounts, external APIs and analytics.
      await context.route("**/*", route => {
        const url = new URL(route.request().url());
        return url.origin === base.origin ? route.continue() : route.abort();
      });
      page = await context.newPage();
      page.on("pageerror", error => browserErrors.push(error.message));
      const started = Date.now();
      const response = await page.goto(new URL("/library/cma", base).href, { waitUntil: "domcontentloaded" });
      assert.ok(response?.ok(), "CMA route must return HTTP success");
      const main = page.locator("[data-study-main]");
      await main.waitFor({ state: "visible" });
      const english = page.getByRole("button", { name: "التبديل إلى العربية", exact: true });
      await english.waitFor({ state: "visible" });
      // SSR controls can be visible before React attaches event handlers.
      await page.getByText("Autosaved", { exact: true }).waitFor({ state: "attached", timeout: 60000 });
      const dock = page.locator('aside[aria-label="Study Notebook"]');
      if (width < 900) {
        await page.getByRole("button", { name: "Open notebook", exact: true }).click();
      }
      const editor = dock.getByRole("textbox", { name: "Notebook typing area", exact: true });
      await editor.waitFor({ state: "visible" });
      const note = "CMA browser smoke " + width;
      await editor.fill(note);
      // Wait for the observable storage write rather than an arbitrary sleep.
      await page.waitForFunction(text => Object.values(localStorage).some(v => v.includes(text)), note);
      await dock.getByRole("button", { name: "Close notebook", exact: true }).click();
      await page.getByRole("button", { name: "Open guide and questions", exact: true }).first().click();
      const quickReview = page.getByText("Domain quick review and common mistakes", { exact: true });
      await quickReview.click();
      const flashcards = page.locator("[data-cma-flashcards]");
      await flashcards.waitFor({ state: "visible" });
      const front = flashcards.locator("[data-flashcard-front]");
      const back = flashcards.locator("[data-flashcard-back]");
      const firstFront = await front.innerText();
      assert.equal(await back.count(), 0, "Answer starts hidden");
      assert.equal(await flashcards.getByRole("button", { name: "Mark reviewed", exact: true }).isDisabled(), true);
      await flashcards.getByRole("button", { name: "Show answer", exact: true }).click();
      await back.waitFor({ state: "visible" });
      await flashcards.getByRole("button", { name: "Mark reviewed", exact: true }).click();
      await flashcards.getByText("Card 1 / 8 · Reviewed 1 / 8", { exact: true }).waitFor();
      await flashcards.getByRole("button", { name: "Next", exact: true }).click();
      await flashcards.getByText("Card 2 / 8 · Reviewed 1 / 8", { exact: true }).waitFor();
      assert.notEqual(await front.innerText(), firstFront);
      assert.equal(await back.count(), 0, "Navigation hides answer");
      await flashcards.getByRole("button", { name: "Previous", exact: true }).click();
      assert.equal(await front.innerText(), firstFront);
      await flashcards.getByRole("button", { name: "Needs practice", exact: true }).click();
      await flashcards.getByText("Difficult cards: 1", { exact: true }).waitFor();
      await flashcards.getByRole("button", { name: "Next", exact: true }).click();
      await flashcards.getByRole("button", { name: "Review difficult card", exact: true }).click();
      await flashcards.getByText("Card 1 / 8 · Reviewed 1 / 8", { exact: true }).waitFor();
      assert.equal(await front.innerText(), firstFront);
      assert.equal(await back.count(), 0, "Revisiting hides the solution");
      await flashcards.getByText("Due for review: 8", { exact: true }).waitFor();
      assert.equal(await flashcards.getByRole("button", { name: "Hard · 1 day", exact: true }).isDisabled(), true);
      await flashcards.getByRole("button", { name: "Show answer", exact: true }).click();
      await flashcards.getByRole("button", { name: "Hard · 1 day", exact: true }).click();
      await flashcards.getByText("Due for review: 7", { exact: true }).waitFor();
      await flashcards.getByRole("button", { name: "Review due card", exact: true }).click();
      await flashcards.getByText("Card 2 / 8 · Reviewed 1 / 8", { exact: true }).waitFor();
      assert.equal(await back.count(), 0, "Due-card navigation hides solution");

      await page.reload({ waitUntil: "domcontentloaded" });
      await main.waitFor({ state: "visible" });
      await page.getByText("Autosaved", { exact: true }).waitFor({ state: "attached", timeout: 60000 });
      await page.getByRole("button", { name: "Open guide and questions", exact: true }).first().click();
      await quickReview.click();
      await flashcards.getByText("Card 1 / 8 · Reviewed 1 / 8", { exact: true }).waitFor();
      await flashcards.getByText("Difficult cards: 1", { exact: true }).waitFor();
      assert.equal(await back.count(), 0, "Reload restores progress, not revealed answer");
      await flashcards.getByText("Due for review: 7", { exact: true }).waitFor();
      await flashcards.getByRole("button", { name: "Restart review", exact: true }).click();
      await flashcards.getByText("Difficult cards: 0", { exact: true }).waitFor();
      await flashcards.getByText("Due for review: 8", { exact: true }).waitFor();
      await flashcards.getByText("Card 1 / 8 · Reviewed 0 / 8", { exact: true }).waitFor();
      await page.screenshot({ path: output + "/flashcards-en-" + width + ".png" });
      await english.click();
      await page.getByRole("button", { name: "Switch to English", exact: true }).waitFor({ state: "visible" });
      const arReview = page.getByText("مراجعة سريعة للمجال والأخطاء الشائعة", { exact: true });
      // The language switch can remount the lesson route and reset its selected topic.
      // Open the Arabic guide if needed before asserting the localized controls.
      if (!(await arReview.isVisible())) {
        await page.getByRole("button", { name: "افتح الدليل والأسئلة", exact: true }).first().click();
      }
      await arReview.waitFor({ state: "visible" });
      if (!(await flashcards.isVisible())) await arReview.click();
      await flashcards.getByRole("button", { name: "إظهار الإجابة", exact: true }).click();
      await back.waitFor({ state: "visible" });
      assert.equal(await flashcards.getAttribute("dir"), "rtl");
      await page.screenshot({ path: output + "/flashcards-ar-" + width + ".png" });

      await page.screenshot({ path: output + "/arabic-" + width + ".png" });
      await page.getByRole("button", { name: "Switch to English", exact: true }).click();
      await page.reload({ waitUntil: "domcontentloaded" });
      await main.waitFor({ state: "visible" });
      await page.getByText("Autosaved", { exact: true }).waitFor({ state: "attached", timeout: 60000 });
      if (width < 900) await page.getByRole("button", { name: "Open notebook", exact: true }).click();
      await editor.waitFor({ state: "visible" });
      assert.equal(await editor.inputValue(), note, "Notebook must restore the saved text");
      await page.screenshot({ path: output + "/notebook-" + width + ".png" });
      evidence.push({ width, height: 900, locale: "en-US", noteRestored: true, languageSwitch: true, flashcards: true, smokeElapsedMs: Date.now() - started });
    } catch (error) {
      if (page) {
        await page.screenshot({ path: output + "/failure-" + width + ".png" }).catch(() => {});
        const dockState = await page.locator("aside").evaluateAll(nodes => nodes.map(node => ({ label: node.getAttribute("aria-label"), role: node.getAttribute("role"), display: getComputedStyle(node).display, textareas: node.querySelectorAll("textarea").length }))).catch(() => []);
        await writeFile(output + "/failure-" + width + ".json", JSON.stringify({ width, message: String(error), browserErrors, dockState }, null, 2));
        console.error(JSON.stringify({ width, browserErrors, dockState }));
      }
      throw error;
    } finally { await context.close(); }
  }
} finally {
  await browser.close();
  await writeFile(output + "/results.json", JSON.stringify(evidence, null, 2));
}
