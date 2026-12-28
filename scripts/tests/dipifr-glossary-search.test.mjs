import assert from "node:assert/strict";
import test from "node:test";
import {
  matchesDipIfrGlossaryQuery,
  normalizeDipIfrSearch,
  parseDipIfrGlossarySearch,
} from "../../src/lib/dipifr-glossary-search.ts";

test("normalises Arabic marks, alef forms, extending marks and standard digits", () => {
  for (const variant of ["إِهْلَاك", "اهلاك", "إهـلاك", "أهلاك"]) {
    assert.equal(normalizeDipIfrSearch(variant), "اهلاك");
  }
  assert.equal(normalizeDipIfrSearch("IAS ١٦"), "ias 16");
  assert.equal(normalizeDipIfrSearch("IAS ۲۳"), "ias 23");
});

test("matches bilingual terms and capitalization spelling without dropping query words", () => {
  assert.equal(matchesDipIfrGlossaryQuery("اِهلاك depreciation", ["الإهلاك", "Depreciation"]), true);
  assert.equal(matchesDipIfrGlossaryQuery("capitalization", ["Capitalisation rate"]), true);
  assert.equal(matchesDipIfrGlossaryQuery("تكلفه", ["تكلفة"]), true);
  assert.equal(matchesDipIfrGlossaryQuery("capitalization revenue", ["Capitalisation rate"]), false);
  assert.equal(matchesDipIfrGlossaryQuery("depreciation", ["Borrowing costs"]), false);
});

test("only accepts supported standard codes and bounded text query", () => {
  assert.deepEqual(parseDipIfrGlossarySearch({ q: "اِهلاك", standard: "ias-16" }), {
    q: "اِهلاك", standard: "ias-16",
  });
  assert.deepEqual(parseDipIfrGlossarySearch({ q: 123, standard: "cma" }), {
    q: undefined, standard: undefined,
  });
  assert.deepEqual(parseDipIfrGlossarySearch({ q: "revenue", standard: "ifrs-15" }), { q: "revenue", standard: "ifrs-15" });
  assert.deepEqual(parseDipIfrGlossarySearch({ q: "lease", standard: "ifrs-16" }), { q: "lease", standard: "ifrs-16" });
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-3"}).standard, "ifrs-3");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-10"}).standard, "ifrs-10");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-9"}).standard, "ifrs-9");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-32"}).standard, "ias-32");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-12"}).standard, "ias-12");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-36"}).standard, "ias-36");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-38"}).standard, "ias-38");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-2"}).standard, "ias-2");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-28"}).standard, "ias-28");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-11"}).standard, "ifrs-11");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-27"}).standard, "ias-27");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-12"}).standard, "ifrs-12");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-13"}).standard, "ifrs-13");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-37"}).standard, "ias-37");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-40"}).standard, "ias-40");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-19"}).standard, "ias-19");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-2"}).standard, "ifrs-2");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-21"}).standard, "ias-21");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-20"}).standard, "ias-20");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-18"}).standard, "ifrs-18");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-8"}).standard, "ias-8");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-33"}).standard, "ias-33");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-5"}).standard, "ifrs-5");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-10"}).standard, "ias-10");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-24"}).standard, "ias-24");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-8"}).standard, "ifrs-8");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-19"}).standard, "ifrs-19");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-41"}).standard, "ias-41");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-6"}).standard, "ifrs-6");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-7"}).standard, "ifrs-7");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-7"}).standard, "ias-7");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-1"}).standard, "ias-1");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-1"}).standard, "ifrs-1");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-26"}).standard, "ias-26");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-29"}).standard, "ias-29");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-14"}).standard, "ifrs-14");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-17"}).standard, "ifrs-17");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-20"}).standard, "ifrs-20");
  assert.equal(parseDipIfrGlossarySearch({standard: "ias-34"}).standard, "ias-34");
  assert.equal(parseDipIfrGlossarySearch({standard: "ifrs-99"}).standard, undefined);
  assert.equal(parseDipIfrGlossarySearch({ q: "x".repeat(200) }).q.length, 160);
});
