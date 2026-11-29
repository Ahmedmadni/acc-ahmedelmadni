import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("Fingerprint audit is read-only, reports counts and does not expose question text", async () => {
  const source = await readFile("scripts/audit-exam-duplicate-hashes.sql", "utf8");
  const sql = source.replace(/^--.*$/gm, "").trim();
  assert.match(sql, /^BEGIN TRANSACTION READ ONLY;/);
  assert.match(sql, /ROLLBACK;$/);
  assert.doesNotMatch(sql, /\b(INSERT|UPDATE|DELETE|ALTER|DROP|TRUNCATE|CREATE|COMMIT)\b/i);
  assert.match(sql, /count\(DISTINCT answer_key\)/);
  assert.match(sql, /GROUP BY track, lang, stem_key, options_key/);
  assert.match(sql, /legacy_32bit/);
  assert.match(sql, /legacy_md5/);
  const report = sql.slice(sql.lastIndexOf("\nSELECT\n"));
  assert.doesNotMatch(report, /question_en|question_ar|choices_en|choices_ar/);
});
