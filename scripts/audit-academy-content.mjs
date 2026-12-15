import { createServer } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

const server = await createServer({
  configFile: false,
  plugins: [tsconfigPaths()],
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});
const load = (name) => server.ssrLoadModule("/src/" + name + ".ts");
const bilingual = (v) => ["ar", "en"].every((lang) => typeof v?.[lang] === "string" && v[lang].trim().length > 0);
const completeQuestion = (q) => bilingual(q.question) && bilingual(q.explanation) &&
  ["ar", "en"].every((lang) => Array.isArray(q.choices?.[lang]) && q.choices[lang].length >= 2 && q.choices[lang].every((v) => typeof v === "string" && v.trim())) &&
  q.choices.ar.length === q.choices.en.length && Number.isInteger(q.answerIndex) &&
  q.answerIndex >= 0 && q.answerIndex < q.choices.en.length;
const duplicates = (rows) => {
  const seen = new Set();
  const repeated = new Set();
  for (const row of rows) {
    if (seen.has(row.id)) repeated.add(row.id);
    seen.add(row.id);
  }
  return [...repeated].sort();
};
try {
  const { CMA_TOPICS: topics } = await load("data/cma-topics");
  const { CMA_TOPIC_GUIDES: guides } = await load("data/cma-guides");
  const { CMA_LOCAL_QUESTIONS: questions } = await load("data/cma-question-bank");
  const { IFRS_STANDARDS: standards } = await load("data/ifrs-standards");
  const { IFRS_STANDARD_STUDY_EXPANSIONS: expansions } = await load("data/ifrs-standard-study-expansions");
  const { IFRS_LOCAL_QUESTIONS: fullBank, detectIfrsStandardCode } = await load("data/ifrs-question-bank");
  const { IFRS_REVIEWED_EXTRACT_QUESTIONS: extracts } = await load("data/ifrs-quiz-reviewed-extracts");
  const { IFRS_REVIEWED_EXTENSION_QUESTIONS: extensions } = await load("data/ifrs-quiz-reviewed-extensions");
  const reviewed = [...extracts, ...extensions];
  const standardOf = (q) => (q.topic + " " + q.reference).match(/\b(?:IFRS|IAS) \d+\b/)?.[0];
  const topicIds = new Set(topics.map((t) => t.id));
  const standardIds = new Set(standards.map((s) => s.code));
  const cma = topics.map((t) => {
    const g = guides[t.id];
    const qs = questions.filter((q) => q.topicId === t.id);
    return {
      id: t.id, part: t.part, domain: t.domain, studyUnit: t.studyUnit, losRef: t.losRef,
      guide: Boolean(g), detailedSections: g?.lessonSections?.length ?? 0,
      practicalCase: Boolean(g?.practicalCase),
      questions: qs.length, incompleteBilingualQuestions: qs.filter((q) => !completeQuestion(q)).length,
      draftArabicQuestions: qs.filter((q) => q.sourceArabicStatus === "draft").length,
    };
  });
  const ifrs = standards.map((s) => {
    const e = expansions[s.code];
    const qs = reviewed.filter((q) => standardOf(q) === s.code);
    const all = fullBank.filter((q) => detectIfrsStandardCode(q) === s.code);
    return {
      code: s.code, sections: e?.sections?.length ?? 0,
      workedExamples: e?.workedExamples?.length ?? 0,
      questions: all.length,
      incompleteQuestions: all.filter((q) => !completeQuestion(q)).length,
      reviewedExtractQuestions: qs.length,
      incompleteReviewedQuestions: qs.filter((q) => !completeQuestion(q)).length,
    };
  });
  console.log(JSON.stringify({
    scope: "CMA and IFRS local banks; remote account-specific questions excluded. Structural audit, not scientific certification.",
    cma: { topics: cma, totalLocalQuestions: questions.length, duplicateQuestionIds: duplicates(questions),
      duplicateTopicIds: duplicates(topics), unmappedQuestionIds: questions.filter((q) => !topicIds.has(q.topicId)).map((q) => q.id) },
    ifrs: { standards: ifrs, totalLocalQuestions: fullBank.length, duplicateQuestionIds: duplicates(fullBank), unmappedQuestionIds: fullBank.filter((q) => !standardIds.has(detectIfrsStandardCode(q))).map((q) => q.id), totalReviewedQuestions: reviewed.length, duplicateReviewedIds: duplicates(reviewed),
      unmappedReviewedIds: reviewed.filter((q) => !standardIds.has(standardOf(q))).map((q) => q.id) },
  }, null, 2));
} finally {
  await server.close();
}
