import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import ts from "typescript";

const source = await readFile("src/lib/library-study-language.ts", "utf8");
const transformed = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const module = { exports: {} };
vm.runInNewContext(transformed, {
  module,
  exports: module.exports,
  require: (name) => {
    if (name === "react") return {};
    throw Error("Unexpected import " + name);
  },
});
const { studySectionForPath, studyLanguageStorageKey, readStudyLanguage, isDipIfrExamWorkspace, resolveLibraryLanguage } = module.exports;

test("CMA and IFRS both resolve within their nested study routes; other pages retain site language", () => {
  assert.equal(studySectionForPath("/library/cma"), "cma");
  assert.equal(studySectionForPath("/library/cma/"), "cma");
  assert.equal(studySectionForPath("/library/standards"), "standards");
  assert.equal(studySectionForPath("/library/glossary"), "standards");
  assert.equal(studySectionForPath("/library/glossary/"), "standards");
  assert.equal(studySectionForPath("/library/glossary-old"), null);
  assert.equal(studySectionForPath("/library/standards/ifrs-17"), "standards");
  assert.equal(studySectionForPath("/library/standards/ias-2"), "standards");
  assert.equal(studySectionForPath("/library/books"), null);
  assert.equal(studySectionForPath("/library/dipifr-exams"), null, "Exam remains independent of study notebooks and language preference");
  assert.equal(studySectionForPath("/library/standards-old"), null);
  assert.equal(studySectionForPath("/"), null);
});

test("IFRS/IAS defaults to Arabic and CMA to English independently of portfolio language", () => {
  for (const section of ["cma", "standards"]) {
    const key = studyLanguageStorageKey(section);
    const defaultLang = section === "standards" ? "ar" : "en";
    assert.notEqual(key, "global-lang");
    assert.equal(readStudyLanguage(section, () => null), defaultLang);
    assert.equal(readStudyLanguage(section, (query) => query === "global-lang" ? "en" : null), defaultLang);
    assert.equal(readStudyLanguage(section, () => "fr"), defaultLang);
    assert.equal(readStudyLanguage(section, () => { throw Error("blocked"); }), defaultLang);
    assert.equal(readStudyLanguage(section, () => "ar"), "ar");
    assert.equal(readStudyLanguage(section, () => "en"), "en");
  }
  assert.notEqual(studyLanguageStorageKey("cma"), studyLanguageStorageKey("standards"));
});

test("Explicit saved choices remain independent and override the curriculum defaults", () => {
  const preferences = new Map([[studyLanguageStorageKey("cma"), "ar"]]);
  const read = (key) => preferences.get(key) ?? null;
  assert.equal(readStudyLanguage("cma", read), "ar");
  assert.equal(readStudyLanguage("standards", read), "ar");
  preferences.set(studyLanguageStorageKey("standards"), "en");
  assert.equal(readStudyLanguage("standards", read), "en");
  assert.equal(readStudyLanguage("cma", read), "ar");
});

test("The exact mock-exam workspace remains independent of selected study languages", () => {
  const examPaths = ["/library/dipifr-exams", "/library/dipifr-exams/", "/library/dipifr-exams/model-01"];
  const nonExamPaths = ["/library/dipifr-exams-old", "/library/cma", "/library/standards", "/library/glossary", "/library/certifications", "/library/books", "/"];
  for (const path of examPaths) assert.equal(isDipIfrExamWorkspace(path), true);
  for (const path of nonExamPaths) assert.equal(isDipIfrExamWorkspace(path), false);

  for (const siteLang of ["ar", "en"]) {
    for (const cma of ["ar", "en"]) {
      for (const standards of ["ar", "en"]) {
        const studyLanguages = Object.freeze({ cma, standards });
        for (const path of examPaths) assert.equal(resolveLibraryLanguage(path, siteLang, studyLanguages), "ar");
        assert.equal(resolveLibraryLanguage("/library/cma", siteLang, studyLanguages), cma);
        assert.equal(resolveLibraryLanguage("/library/cma/", siteLang, studyLanguages), cma);
        for (const path of ["/library/standards", "/library/standards/ias-16", "/library/glossary"]) {
          assert.equal(resolveLibraryLanguage(path, siteLang, studyLanguages), standards);
        }
        for (const path of ["/library/dipifr-exams-old", "/library/certifications", "/library/books", "/"]) {
          assert.equal(resolveLibraryLanguage(path, siteLang, studyLanguages), siteLang);
        }
        assert.deepEqual(studyLanguages, { cma, standards }, "Displaying an exam never mutates saved preferences");
      }
    }
  }
});

test("Study routes consume library language context rather than global language directly", async () => {
  const [layout,cma,standards,standard,quiz] = await Promise.all([
    readFile("src/routes/library.tsx", "utf8"),
    readFile("src/routes/library.cma.tsx", "utf8"),
    readFile("src/routes/library.standards.tsx", "utf8"),
    readFile("src/routes/library.standards_.$standardSlug.tsx", "utf8"),
    readFile("src/components/library/IfrsQuestionBank.tsx", "utf8"),
  ]);
  for (const [name,content] of [["CMA",cma],["IFRS index",standards],["IFRS article",standard]]) {
    assert.match(content,/const lang = useLibLang\(\);/,name);
    assert.doesNotMatch(content,/useSiteLang/,"Global site language must not override "+name);
  }
  assert.match(layout,/const examWorkspace = isDipIfrExamWorkspace\(path\);/);
  assert.match(layout,/const lang = resolveLibraryLanguage\(path, siteLang, studyLanguages\);/);
  assert.match(layout,/function toggleLibraryLanguage\(\) \{[\s\S]*?if \(examWorkspace\) return;/,
    "Exam language must not overwrite the global or curriculum choice");
  assert.match(layout,/\{!focus && !examWorkspace && \(\s*<header/,
    "Global language toggle remains absent from the exam workspace");
  assert.match(layout,/setStudyLanguage\(studySection, lang === "en" \? "ar" : "en"\)/);
  assert.match(layout,/LibLangCtx\.Provider value=\{lang\}/);
  assert.match(layout,/document\.documentElement\.dir = isRTL \? "rtl" : "ltr"/);
  assert.match(layout,/focus && studySection/,"Arabic toggle must also work in focus mode");
  assert.match(cma,/setStudyUnit\(value\);\s*setDomain\("all"\);\s*setQuery\(""/,
    "CMA unit changes must not keep stale search/domain filters");
  assert.match(quiz,/currentQuestion\.question\[lang\]/,
    "Exam question and its bilingual explanations must follow the chosen language");
});

test("CMA and Arabic-first IFRS metadata accompany accessible bilingual switching", async () => {
  const [cma,ifrs,detail] = await Promise.all([
    readFile("src/routes/library.cma.tsx", "utf8"),
    readFile("src/routes/library.standards.tsx", "utf8"),
    readFile("src/routes/library.standards_.$standardSlug.tsx", "utf8"),
  ]);
  assert.match(cma,/CMA Exam Study — Parts 1 & 2/);
  assert.match(ifrs,/IFRS & IAS Standards — Arabic-first Study Library/);
  assert.match(detail,/standard\.summaryEn/);
});
