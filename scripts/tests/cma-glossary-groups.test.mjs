import assert from "node:assert/strict";
import test from "node:test";
import { CMA_DOMAIN_GLOSSARY, groupCmaGlossaryTerms } from "../../src/data/cma-learning-glossary.ts";

test("groups the 120 original study notes into 106 unique, lossless domain terms", () => {
  let groups = 0;
  let originals = 0;
  for (const terms of Object.values(CMA_DOMAIN_GLOSSARY)) {
    const view = groupCmaGlossaryTerms(terms);
    assert.equal(new Set(view.map(group => group.key)).size, view.length);
    assert.equal(new Set(view.map(group => group.primary.ar.trim())).size, view.length);
    assert.ok(view.length >= 8);
    const presented = view.flatMap(group => [
      group.primary,
      ...group.variants.map(variant => variant.term),
    ]);
    assert.equal(presented.length, terms.length);
    assert.deepEqual(new Set(presented), new Set(terms));
    groups += view.length;
    originals += presented.length;
  }
  assert.equal(originals, 120);
  assert.equal(groups, 106);
});

test("matches normalized English without discarding alternate Arabic labels or examples", () => {
  const [first] = CMA_DOMAIN_GLOSSARY["external-reporting"];
  const second = { ...first, en: "  ACCRUAL  ", ar: "مقابل بديل", exampleEn: "Example" };
  const [group] = groupCmaGlossaryTerms([first, second, second]);
  assert.equal(group.key, "accrual");
  assert.equal(group.primary, first);
  assert.deepEqual(group.variants.map(({term}) => term), [second, second]);
  assert.equal(new Set(group.variants.map(({key}) => key)).size, 2);
});
