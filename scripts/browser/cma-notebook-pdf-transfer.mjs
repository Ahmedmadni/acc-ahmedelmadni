import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";

const base = new URL(process.env.CMA_SMOKE_URL ?? "http://127.0.0.1:4174");
const outDir = "artifacts/cma-production-transfer";
const { chunks } = JSON.parse(fs.readFileSync(outDir + "/client-bundle-profile.json", "utf8"));
const pdfChunks = chunks.filter(chunk => chunk.modules.some(module =>
  /src\/lib\/study-notebook-pdf\.ts$/.test(module.id) && module.renderedBytes > 0
)).map(chunk => "/" + chunk.fileName);
assert.ok(pdfChunks.length, "Notebook PDF renderer must remain in production");

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: "en-US", acceptDownloads: true });
  await context.addInitScript(() => performance.setResourceTimingBufferSize(10000));
  await context.route("**/*", route => {
    try { if (new URL(route.request().url()).origin === base.origin) return route.continue(); } catch {}
    return route.abort();
  });
  const page = await context.newPage();
  const fetched = () => page.evaluate(paths =>
    [...new Set(performance.getEntriesByType("resource").map(entry => new URL(entry.name).pathname).filter(path => paths.includes(path)))],
  pdfChunks);
  await page.goto(new URL("/library/cma", base).href, { waitUntil: "domcontentloaded" });
  await page.getByText("Autosaved", { exact: true }).waitFor({ state: "attached", timeout: 60000 });
  const dock = page.locator('aside[aria-label="Study Notebook"]');
  assert.equal(await dock.isVisible(), false, "Production must start with the notebook closed");
  await page.getByRole("button", { name: "Open notebook", exact: true }).click();
  await dock.getByRole("textbox", { name: "Notebook typing area", exact: true }).fill("CMA notebook export smoke test");
  await dock.getByRole("button", { name: "Export", exact: true }).click();
  const beforeExport = await fetched();
  assert.deepEqual(beforeExport, [], "Notebook PDF renderer must not load before an export action");
  const downloadPromise = page.waitForEvent("download", { timeout: 60000 });
  await dock.getByRole("button", { name: "Current page PDF", exact: true }).click();
  const download = await downloadPromise;
  const file = await download.path();
  assert.ok(file, "The exported PDF must exist");
  const bytes = fs.readFileSync(file);
  assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
  assert.ok(bytes.length > 1000);
  assert.match(download.suggestedFilename(), /cma-study-notebook-page-1\.pdf$/);
  const afterExport = await fetched();
  assert.ok(afterExport.length, "Export must load the deferred PDF renderer");
  fs.writeFileSync(outDir + "/notebook-pdf-transfer.json", JSON.stringify({ beforeExport, afterExport, pdfBytes: bytes.length }, null, 2));
  console.log("CMA_NOTEBOOK_PDF=" + JSON.stringify({ beforeExport, afterExport, pdfBytes: bytes.length }));
  await context.close();
} finally {
  await browser.close();
}
