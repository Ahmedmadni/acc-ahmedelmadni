import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cache = new Map();
function readDataFile(name) {
  if (name.endsWith(".json")) {
    return { default: JSON.parse(fs.readFileSync(path.resolve(root, "src/data", name), "utf8")) };
  }
  const filepath = path.resolve(root, "src/data", `${name}.ts`);
  if (cache.has(filepath)) return cache.get(filepath).exports;
  const source = fs.readFileSync(filepath, "utf8");
  const code = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    fileName: filepath,
  }).outputText;
  const module = { exports: {} };
  cache.set(filepath, module);
  vm.runInNewContext(
    code,
    {
      module,
      exports: module.exports,
      require: (specifier) => {
        if (!specifier.startsWith("@/data/")) throw new Error(`Unexpected import: ${specifier}`);
        return readDataFile(specifier.slice("@/data/".length));
      },
    },
    { filename: filepath },
  );
  return module.exports;
}

function check(condition, message) {
  if (!condition) throw new Error(message);
}
const { CMA_TOPICS, CMA_DOMAINS } = readDataFile("cma-topics");
const { CMA_TOPIC_GUIDES, CMA_STUDY_UNIT_CASES } = readDataFile("cma-guides");
const { CMA_LOCAL_QUESTIONS } = readDataFile("cma-question-bank");
function readPracticeModule(name) {
  const filename = path.resolve(root, "src/lib", name + ".ts");
  const module = { exports: {} };
  const code = ts.transpileModule(fs.readFileSync(filename, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(code, { module, exports: module.exports, require: (specifier) => {
    if (specifier === "./cma-source-review.shared") return readPracticeModule("cma-source-review.shared");
    if (specifier === "./cma-case-practice.shared") return readPracticeModule("cma-case-practice.shared");
    if (specifier === "./cma-case-session.shared") return readPracticeModule("cma-case-session.shared");
    if (specifier === "./cma-mock-exam.shared") return readPracticeModule("cma-mock-exam.shared");
    throw new Error("Unexpected practice import: " + specifier);
  } }, { filename });
  return module.exports;
}
const { CMA_PRACTICE_CASES } = readDataFile("cma-interactive-cases");
const { parseCaseNumber, gradeCaseTask, gradeCase } = readPracticeModule("cma-case-practice.shared");
const caseExpected = {
  "p1-budget-01": [8000+1100-700, ((8000+1100-700)*3+2600-2000)*4, 0, 1, [(8000+1100-700)*3,2600,2000,(8000+1100-700)*3+2600-2000]],
  "p1-controls-01": [400000*.01+100000*.12, 400000*.01+100000*.12-6000, 500000-(400000*.01+100000*.12), 2],
  "p2-investment-01": [60000*(.9091+.8264), 60000*(.9091+.8264)-100000, Math.round((1+40000/60000)*100)/100, 1],
  "p2-decision-01": [3, (1000-300)/2, (1000-300)/2*30+300*20, (1000-300)/2*30+300*20-9000],
  "p1-performance-01": [9000*(50-30)-120000, 468000-279000-125000, (468000-279000-125000)-(9000*(50-30)-120000), 1],
  "p1-cost-01": [90000/150, 48000/240, 60*(90000/150)+80*(48000/240), 45+(60*(90000/150)+80*(48000/240))/2000],
  "p1-internal-01": [12+8-3, (12+8-3)/200*100, 2, 0, [2,1,0]],
  "p1-tech-01": [10000-120-80, 75/300*100, 300-75, 3],
  "p2-analysis-01": [(40000+90000+120000)/125000, (40000+90000)/125000, 64000/800000*100, 64000/500000*100],
  "p2-finance-01": [8*(1-.25), .4*8*(1-.25)+.6*12, Math.round(40/60*10000)/100, 1, [0,2,3]],
  "p2-risk-01": [.1*400000, .03*400000, (.1-.03)*400000-18000, 2],
  "p2-ethics-01": [0, 1, 2, 3],
};
check(CMA_PRACTICE_CASES.length === 12 && new Set(CMA_PRACTICE_CASES.map(c => c.id)).size === 12, "Expected twelve unique interactive cases");
for (const part of ["part-1", "part-2"]) check(CMA_PRACTICE_CASES.filter(c => c.part === part).length === 6, "Each part must have six cases");
check(CMA_DOMAINS.every(domain => CMA_PRACTICE_CASES.filter(c => c.domain === domain.id && c.part === domain.part).length === 1), "Every exam domain must have a correctly classified case");
check(CMA_PRACTICE_CASES.reduce((sum,c) => sum+c.tasks.length,0) === 51, "Expected 51 tasks");
const correctCaseInput = t => t.kind === "table" ? JSON.stringify(t.rows.map(row => String(row.correct))) : t.kind === "multiple" || t.kind === "match" ? JSON.stringify(t.correct) : String(t.correct);
for (const c of CMA_PRACTICE_CASES) {
  check(c.title.en && c.title.ar && c.scenario.en && c.scenario.ar && c.tasks.length === caseExpected[c.id].length, "Incomplete bilingual case: "+c.id);
  check(new Set(c.tasks.map(t => t.id)).size === c.tasks.length, "Duplicate task IDs: "+c.id);
  for (const [i,t] of c.tasks.entries()) {
    check(t.prompt.en && t.prompt.ar && t.explanation.en && t.explanation.ar, "Missing bilingual case task: "+t.id);
    const expected = caseExpected[c.id][i];
    if (t.kind === "table") {
      check(t.rows.length === expected.length && t.rows.every((row,j) => row.label.en && row.label.ar && row.unit.en && row.unit.ar && row.tolerance >= 0 && Math.abs(row.correct-expected[j]) < 1e-7), "Invalid table answer key");
    } else if (t.kind === "multiple" || t.kind === "match") {
      check(JSON.stringify(t.correct) === JSON.stringify(expected) && new Set(t.correct).size === t.correct.length && t.correct.every(v => Number.isInteger(v) && v >= 0 && v < t.choices.length) && t.choices.every(v => v.en && v.ar), "Invalid structured answer key");
      if (t.kind === "match") check(t.rows.length === t.correct.length && t.rows.every(v => v.en && v.ar), "Invalid matching rows");
    } else {
      check(Math.abs(t.correct-expected) < 1e-7, "Case answer calculation mismatch: "+c.id+"/"+t.id);
      if (t.kind === "choice") check(t.choices.length === 4 && Number.isInteger(t.correct) && t.correct >= 0 && t.correct < t.choices.length && t.choices.every(v => v.en && v.ar), "Invalid case options");
      else check(t.unit.en && t.unit.ar && t.tolerance >= 0, "Invalid numeric task");
    }
    check(gradeCaseTask(t, correctCaseInput(t)) === "correct", "Correct answer must score: "+t.id);
    check(gradeCaseTask(t, "") === "unanswered", "Empty response must remain unanswered");
  }
  const full = gradeCase(c.tasks, Object.fromEntries(c.tasks.map(t => [t.id, correctCaseInput(t)])));
  check(full.correct === c.tasks.length && full.answered === c.tasks.length, "Full case must score all tasks");
}
const structured = kind => CMA_PRACTICE_CASES.flatMap(c => c.tasks).find(t => t.kind === kind);
const multi = structured("multiple"), match = structured("match"), table = structured("table");
check(gradeCaseTask(multi, "[3,0,2]") === "correct", "Selection order must not affect score");
check(gradeCaseTask(multi, "[0,2]") === "incorrect" && gradeCaseTask(multi, "[0,1,2,3]") === "incorrect", "Missing or extra choices must not score");
check(gradeCaseTask(multi, "[0,0,2,3]") === "unanswered" && gradeCaseTask(multi, "[0,99]") === "unanswered", "Reject duplicate or out-of-range choice");
check(gradeCaseTask(match, "[2,1,0]") === "correct" && gradeCaseTask(match, "[0,1,2]") === "incorrect", "Matching order matters");
check(gradeCaseTask(match, "[2,null,0]") === "unanswered" && gradeCaseTask(match, "[2,2,0]") === "unanswered", "Reject partial or duplicate matches");
check(gradeCaseTask(table, '["٢٥٬٢٠٠","2600","2000","25800"]') === "correct", "Worksheet accepts Arabic numeric input");
check(gradeCaseTask(table, '["25200","2600","2000","25801"]') === "incorrect" && gradeCaseTask(table, '["25200","2600","","25800"]') === "unanswered", "Wrong or incomplete worksheet must not score");
for (const task of [multi,match,table]) check(gradeCaseTask(task, '{"not":"array"}') === "unanswered" && gradeCaseTask(task, "[") === "unanswered", "Reject malformed structured input");
check(parseCaseNumber("١٠٣٬٢٠٠") === 103200 && parseCaseNumber("۱٫۶۷") === 1.67 && parseCaseNumber("−1,200.50") === -1200.5, "Arabic and English numeric normalization");
for (const invalid of ["", "1,2", "1e3", "SAR 100", "NaN", "1.2.3", "1 2"]) check(parseCaseNumber(invalid) === null, "Reject malformed input: "+invalid);
check(gradeCase(CMA_PRACTICE_CASES[0].tasks, { production: "0", purchase: "1,2" }).answered === 1, "Invalid input must not count as answered");
console.log("Validated twelve bilingual interactive cases, 51 tasks, numeric and structured grading");
const caseSession = readPracticeModule("cma-case-session.shared");
const draftCase = CMA_PRACTICE_CASES.find(c => c.id === "p1-budget-01");
const draft = { caseId: draftCase.id, revision: caseSession.caseRevision(draftCase), startedAt: 1000, submittedAt: null, answers: {production:"٨٬٤٠٠",purchase:"103,", "budget-table":JSON.stringify(["25200","","","25800"])} };
const draftState = { session: draft, history: [] };
const restoredCase = caseSession.readCaseState(JSON.stringify(draftState), CMA_PRACTICE_CASES);
check(restoredCase.session?.answers.purchase === "103," && restoredCase.session?.answers["budget-table"] === draft.answers["budget-table"], "Incomplete numeric drafts and tables must survive restore");
check(caseSession.readCaseState(JSON.stringify({...draftState, session:{...draft, revision:"old"}}), CMA_PRACTICE_CASES).session === null, "Reject stale case revision");
check(caseSession.readCaseState(JSON.stringify({...draftState, session:{...draft, answers:{unknown:"1"}}}), CMA_PRACTICE_CASES).session === null, "Reject unknown task IDs");
check(caseSession.validCaseDraft(match, "[2,null,0]") && !caseSession.validCaseDraft(match, "[2,2,0]"), "Preserve partial matches, reject duplicates");
check(caseSession.validCaseDraft(multi, "[0,2]") && !caseSession.validCaseDraft(multi, "[0,null]"), "Preserve partial selections, reject malformed selections");
check(!caseSession.validCaseDraft(table, '["25200"]') && !caseSession.validCaseDraft(table, '["25200",1,"2000","25800"]'), "Reject malformed table drafts");
const completedCase = caseSession.finishCaseState(restoredCase, CMA_PRACTICE_CASES, 2000);
check(completedCase.history.length === 1 && completedCase.history[0].correct === 1 && completedCase.history[0].answered === 1 && completedCase.history[0].total === 5, "Snapshot actual case result once");
check(caseSession.finishCaseState(completedCase, CMA_PRACTICE_CASES, 3000) === completedCase, "Repeated submit must not duplicate history");
check(caseSession.readCaseState(JSON.stringify(completedCase), CMA_PRACTICE_CASES).session?.submittedAt === 2000, "Restore submitted case");
const revised = CMA_PRACTICE_CASES.map(c => c.id === draftCase.id ? {...c, title:{...c.title,en:c.title.en+" revised"}} : c);
const historicalCase = caseSession.readCaseState(JSON.stringify(completedCase), revised);
check(historicalCase.session === null && historicalCase.history.length === 1, "Changed content invalidates active session but retains historical score");
check(caseSession.readCaseState(JSON.stringify({...completedCase, history:[{...completedCase.history[0],correct:6}]}), CMA_PRACTICE_CASES).history.length === 0, "Reject invalid history totals");
check(caseSession.finishCaseState({...restoredCase, history:Array(30).fill(completedCase.history[0])}, CMA_PRACTICE_CASES, 2000).history.length === 30, "Limit history to 30");
console.log("Validated case draft restoration, content revision guard, partial structured answers and one-time result history");

const fullExamLogic = readPracticeModule("cma-full-exam.shared");
const fullTopicDomains = new Map(CMA_TOPICS.map(t => [t.id,t.domain]));
const fullMockLogic = readPracticeModule("cma-mock-exam.shared");
for (const part of ["part-1","part-2"]) {
  const now = 10000;
  const exam = fullExamLogic.createFullExam(CMA_LOCAL_QUESTIONS,CMA_PRACTICE_CASES,CMA_DOMAINS,fullTopicDomains,part,now,()=>.5);
  const preview = fullMockLogic.buildMockDeck(CMA_LOCAL_QUESTIONS,fullTopicDomains,CMA_DOMAINS.filter(d=>d.part===part),100,()=>.5);
  if (!preview.questions.length) {
    check(exam === null,"Reject insufficient bank rather than silently changing blueprint");
    continue;
  }
  check(exam && exam.ids.length===100 && new Set(exam.ids).size===100 && exam.caseIds.length===2 && new Set(exam.caseIds).size===2,"Full exam requires 100 unique scored questions and two unique cases");
  const restore = value => fullExamLogic.readFullExam(JSON.stringify(value),CMA_LOCAL_QUESTIONS,CMA_PRACTICE_CASES,CMA_DOMAINS,fullTopicDomains);
  check(restore(exam)?.mcqDeadline===now+fullExamLogic.MCQ_DURATION,"Restore original MCQ deadline");
  check(fullExamLogic.advanceFullExam(exam,exam.mcqDeadline-1)===exam,"Do not advance early");
  check(restore({...exam,mcqDeadline:exam.mcqDeadline+1})===null,"Reject altered MCQ deadline");
  check(restore({...exam,caseAnswers:{[exam.caseIds[0]]:{}}})===null,"Reject case answers before case stage");
  check(restore({...exam,answers:{unknown:0}})===null,"Reject unknown MCQ answer");
  check(restore({...exam,ids:[...exam.ids.slice(1),exam.ids[1]]})===null,"Reject repeated MCQ IDs");
  const q=preview.questions[0];
  const marked={...exam,answers:{[q.id]:q.answerIndex},flags:[q.id],index:3};
  check(restore(marked)?.answers[q.id]===q.answerIndex,"Restore selected answer");
  const early=fullExamLogic.advanceFullExam(marked,now+5000,true);
  check(fullExamLogic.fullExamPhase(early)==="cases" && early.caseDeadline===now+5000+fullExamLogic.CASE_DURATION && early.finishedAt===null,"Early MCQ submit starts fixed 60-minute case stage");
  const chosen=CMA_PRACTICE_CASES.find(c=>c.id===early.caseIds[0]);
  const task=chosen.tasks[0];
  const answered={...early,caseAnswers:{[chosen.id]:{[task.id]:correctCaseInput(task)}}};
  check(restore(answered)?.caseAnswers[chosen.id][task.id]===correctCaseInput(task),"Restore case response");
  const ended=fullExamLogic.advanceFullExam(answered,early.caseDeadline+1000);
  check(ended.finishedAt===early.caseDeadline && fullExamLogic.advanceFullExam(ended,early.caseDeadline+5000,true)===ended,"Expire and lock final result");
  const result=fullExamLogic.summarizeFullExam(ended,CMA_LOCAL_QUESTIONS,CMA_PRACTICE_CASES,fullTopicDomains);
  check(result.mcq.correct===1 && result.mcq.answered===1 && result.mcq.total===100 && result.cases.reduce((sum,c)=>sum+c.correct,0)===1,"Separate raw MCQ and case scores");
  const history=fullExamLogic.recordFullResult([],ended,CMA_LOCAL_QUESTIONS,CMA_PRACTICE_CASES,fullTopicDomains);
  check(history.length===1 && history[0].mcq.correct===1 && history[0].cases.reduce((sum,c)=>sum+c.correct,0)===1,"Snapshot separate full exam scores");
  check(fullExamLogic.recordFullResult(history,ended,CMA_LOCAL_QUESTIONS,CMA_PRACTICE_CASES,fullTopicDomains).length===1,"Repeated completion must not duplicate history");
  check(fullExamLogic.recordFullResult(history,early,CMA_LOCAL_QUESTIONS,CMA_PRACTICE_CASES,fullTopicDomains).length===1,"Unfinished exams must not enter history");
  const restoredStorage=fullExamLogic.readFullExamStorage(JSON.stringify({exam:ended,history}),CMA_LOCAL_QUESTIONS,CMA_PRACTICE_CASES,CMA_DOMAINS,fullTopicDomains);
  check(restoredStorage.exam?.finishedAt===ended.finishedAt && restoredStorage.history.length===1,"Restore completed exam and score snapshot");
  const historyOnly=fullExamLogic.readFullExamStorage(JSON.stringify({exam:null,history}),CMA_LOCAL_QUESTIONS,CMA_PRACTICE_CASES,CMA_DOMAINS,fullTopicDomains);
  check(historyOnly.exam===null && historyOnly.history.length===1,"New practice must preserve past results");
  const legacy=fullExamLogic.readFullExamStorage(JSON.stringify(ended),CMA_LOCAL_QUESTIONS,CMA_PRACTICE_CASES,CMA_DOMAINS,fullTopicDomains);
  check(legacy.exam?.finishedAt===ended.finishedAt && legacy.history.length===0,"Restore legacy direct exam storage");
  const invalidHistory=[{...history[0],mcq:{...history[0].mcq,correct:2}},history[0],history[0]];
  check(fullExamLogic.readFullHistory(invalidHistory,CMA_DOMAINS,CMA_PRACTICE_CASES).length===1,"Reject impossible totals and duplicates");
  const nextHistory={...history[0],startedAt:history[0].startedAt+1,caseStartedAt:history[0].caseStartedAt+1,finishedAt:history[0].finishedAt+1,mcq:{...history[0].mcq,correct:2}};
  const trend=fullExamLogic.summarizeFullHistory([nextHistory,history[0]],part);
  check(trend.attempts===2 && trend.mcqChange===1 && trend.mcqWeighted===1.5,"Chronological MCQ change and weighted accuracy");
  check(fullExamLogic.summarizeFullHistory(history,part==="part-1"?"part-2":"part-1").attempts===0,"Do not mix exam parts");
  check(fullExamLogic.summarizeFullHistory(history,part).mcqChange===null,"Do not invent change from one result");
  const priorities=fullExamLogic.fullReviewPriorities(history,CMA_DOMAINS,CMA_PRACTICE_CASES,part);
  check(priorities.attempts===1 && priorities.rows.length===6,"Review analysis covers all six domains");
  check(priorities.rows.reduce((s,d)=>s+d.total,0)===100 && priorities.rows.reduce((s,d)=>s+d.unanswered,0)===99 && priorities.rows.reduce((s,d)=>s+d.wrong,0)===0,"Distinguish unanswered items from incorrect responses");
  check(priorities.rows.every(d=>d.action==="more-evidence"),"Do not diagnose a knowledge gap from fewer than ten answers");
  check(priorities.rows.every((d,i,rows)=>i===0||rows[i-1].lostPerAttempt>=d.lostPerAttempt),"Rank by actual weighted question losses without double weighting");
  check(priorities.rows.reduce((s,d)=>s+d.caseCorrect,0)===1 && priorities.rows.reduce((s,d)=>s+d.caseTotal,0)===result.cases.reduce((s,c)=>s+c.total,0),"Report case evidence separately under primary domains");
  check(fullExamLogic.fullReviewPriorities(history,CMA_DOMAINS,CMA_PRACTICE_CASES,part==="part-1"?"part-2":"part-1").rows.every(d=>d.action==="no-evidence"&&d.accuracy===null),"Do not mix parts or assign accuracy without evidence");
  const complete={...history[0],mcq:{...history[0].mcq,answered:100,correct:100,domains:history[0].mcq.domains.map(d=>({...d,answered:d.total,correct:d.total}))}};
  const completeHistory=Array.from({length:4},(_,i)=>({...complete,startedAt:complete.startedAt+i,finishedAt:complete.finishedAt+i}));
  const recent=fullExamLogic.fullReviewPriorities(completeHistory,CMA_DOMAINS,CMA_PRACTICE_CASES,part);
  check(recent.attempts===3 && recent.rows.reduce((s,d)=>s+d.total,0)===300 && recent.rows.every(d=>d.action==="maintain"&&d.accuracy===100),"Use at most three recent attempts and preserve complete correct evidence");
  const errorRows=complete.mcq.domains.map((d,i)=>i===0?{...d,correct:d.total-1}:d);
  const incompleteRows=complete.mcq.domains.map((d,i)=>i===0?{...d,answered:d.total-1,correct:d.total-1}:d);
  const target=errorRows[0].id;
  const synth=rows=>Array.from({length:3},(_,i)=>({...complete,startedAt:complete.startedAt+i,finishedAt:complete.finishedAt+i,mcq:{total:100,answered:rows.reduce((s,d)=>s+d.answered,0),correct:rows.reduce((s,d)=>s+d.correct,0),domains:rows}}));
  check(fullExamLogic.fullReviewPriorities(synth(errorRows),CMA_DOMAINS,CMA_PRACTICE_CASES,part).rows.find(d=>d.id===target).action==="review-errors","Sufficient observed errors trigger error review");
  check(fullExamLogic.fullReviewPriorities(synth(incompleteRows),CMA_DOMAINS,CMA_PRACTICE_CASES,part).rows.find(d=>d.id===target).action==="review-completion","Sufficient correct responses with omissions trigger completion review");

  const many=Array.from({length:40},(_,i)=>({...history[0],startedAt:history[0].startedAt+i+1,caseStartedAt:history[0].caseStartedAt+i+1,finishedAt:history[0].finishedAt+i+1}));
  check(fullExamLogic.recordFullResult(many,ended,CMA_LOCAL_QUESTIONS,CMA_PRACTICE_CASES,fullTopicDomains).length===30,"Cap completed history");

  const late=fullExamLogic.advanceFullExam(exam,exam.mcqDeadline+fullExamLogic.CASE_DURATION+1000);
  check(late.caseStartedAt===exam.mcqDeadline && late.finishedAt===exam.mcqDeadline+fullExamLogic.CASE_DURATION,"Closed page must not extend either phase");
  check(restore({...early,caseDeadline:early.caseDeadline+1})===null,"Reject altered case deadline");
  const altered=CMA_PRACTICE_CASES.map(c=>c.id===chosen.id?{...c,title:{...c.title,en:c.title.en+" revision"}}:c);
  check(fullExamLogic.readFullExam(JSON.stringify(early),CMA_LOCAL_QUESTIONS,altered,CMA_DOMAINS,fullTopicDomains)===null,"Reject changed case revision");
}
console.log("Validated comprehensive practice sampling, deadlines, phase expiry, restoration, separate scoring and revision guard");



const practice = readPracticeModule("cma-practice-progress.shared");
const sample = { id: "sample", answerIndex: 1, choices: { en: ["A", "B"], ar: ["أ", "ب"] } };
const held = { ...sample, id: "held", sourceLayoutReview: true };
const untried = { ...sample, id: "untried" };
let practiceRecords = practice.recordPracticeAnswer({}, sample, 0);
practiceRecords = practice.recordPracticeAnswer(practiceRecords, sample, 1);
check(practice.recordPracticeAnswer(practiceRecords, held, 1) === practiceRecords, "Provisional question must not enter practice statistics");
check(practice.recordPracticeAnswer(practiceRecords, sample, 99) === practiceRecords, "Invalid choice must not enter practice statistics");
const restored = practice.readPracticeProgress(JSON.stringify({ ...practiceRecords, held: { first: 1, latest: 1, attempts: 1 }, untried: { first: 0, latest: 1, attempts: 1 }, unknown: { first: 1, latest: 1, attempts: 1 } }), [sample, held, untried]);
const practiceSummary = practice.summarizePracticeProgress([sample, held, untried], restored);
check(Object.keys(restored).length === 1 && restored.sample.attempts === 2, "Reject unknown, held and inconsistent saved records");
check(practiceSummary.eligible === 2 && practiceSummary.answered === 1 && practiceSummary.attempts === 2 && practiceSummary.firstCorrect === 0 && practiceSummary.latestCorrect === 1 && practiceSummary.needsReview === 0, "Retakes must not inflate unique coverage or first accuracy");
check(practice.summarizePracticeProgress([sample], practice.recordPracticeAnswer(restored, sample, 0)).needsReview === 1, "Latest wrong answer must return to review");
const mistakeRecords = practice.recordPracticeAnswer(restored, sample, 0);
check(practice.listPracticeMistakes([sample, held, untried], { ...mistakeRecords, held: { first: 0, latest: 0, attempts: 8 } }).map(q => q.id).join(",") === "sample", "Mistake queue must exclude held and unanswered questions");
check(practice.listPracticeMistakes([sample], restored).length === 0, "Correct retry must remove mistake");
const otherWrong = practice.recordPracticeAnswer(practice.recordPracticeAnswer(practice.recordPracticeAnswer(mistakeRecords, untried, 0), untried, 0), untried, 0);
const rankedMistakes = practice.listPracticeMistakes([sample, untried], practice.recordPracticeAnswer(otherWrong, untried, 0));
check(rankedMistakes.map(q => q.id).join(",") === "untried,sample", "Mistakes must prioritize higher attempt count without duplicating records");
console.log("Validated topic practice first/latest accuracy, retry accounting and source-review exclusion");
const activeSession = { session: { ids: ["sample", "untried"], answers: { sample: 1 }, index: 1, complete: false }, history: [] };
const resumedSession = practice.readPersonalizedState(JSON.stringify(activeSession), [sample, untried, held]);
check(resumedSession.session?.index === 1 && resumedSession.session.answers.sample === 1, "Restore frozen deck and previous answers");
check(practice.readPersonalizedState(JSON.stringify(activeSession), [sample, held]).session === null, "Missing question invalidates saved session");
check(practice.readPersonalizedState(JSON.stringify({ ...activeSession, session: { ...activeSession.session, ids: ["sample", "held"] } }), [sample, held]).session === null, "Held question invalidates saved session");
check(practice.readPersonalizedState(JSON.stringify({ ...activeSession, session: { ...activeSession.session, answers: {} } }), [sample, untried]).session === null, "Reject skipped answers");
check(practice.readPersonalizedState(JSON.stringify({ ...activeSession, session: { ...activeSession.session, answers: { sample: 99 } } }), [sample, untried]).session === null, "Reject invalid answer index");
check(practice.finishPersonalizedSession(resumedSession, [sample, untried], 1000) === resumedSession, "Cannot complete unanswered deck");
const answeredSession = { ...resumedSession, session: { ...resumedSession.session, answers: { sample: 1, untried: 0 } } };
const completedSession = practice.finishPersonalizedSession(answeredSession, [sample, untried], 1000);
check(completedSession.session.complete && completedSession.history.length === 1 && completedSession.history[0].correct === 1 && completedSession.history[0].total === 2, "Save completed result once");
check(practice.finishPersonalizedSession(completedSession, [sample, untried], 2000) === completedSession, "Do not duplicate completed results");
const cappedSession = practice.finishPersonalizedSession({ ...answeredSession, history: Array(30).fill({ finishedAt: 500, total: 2, correct: 1 }) }, [sample, untried], 2000);
check(cappedSession.history.length === 30 && cappedSession.history[0].finishedAt === 2000, "Bound result history to latest 30");
check(practice.readPersonalizedState(JSON.stringify(completedSession), [sample, untried]).session.complete, "Restore completed session");
console.log("Validated personalized session restore, invalid data rejection, completion and bounded history");
const historyStats = practice.summarizePersonalizedHistory([{ finishedAt: 2000, total: 10, correct: 9 }, { finishedAt: 1000, total: 2, correct: 1 }]);
check(historyStats.sessions === 2 && historyStats.total === 12 && historyStats.correct === 10, "History counts must use actual question totals");
check(Math.abs(historyStats.weightedAccuracy - 100 * 10 / 12) < 1e-9 && historyStats.latestChange === 40, "Weighted history accuracy and latest score difference must be distinct");
check(historyStats.points[0].finishedAt === 1000 && historyStats.points[1].finishedAt === 2000, "Trend must run oldest to newest");
check(practice.summarizePersonalizedHistory([]).weightedAccuracy === null && practice.summarizePersonalizedHistory([{ finishedAt: 1, total: 2, correct: 1 }]).latestChange === null, "Do not calculate trends with insufficient history");
console.log("Validated weighted history accuracy and chronological score comparison");



const { CMA_GLEIM_2025_VOL1_QUESTIONS } = readDataFile("cma-questions-gleim-2025-vol1");
const { CMA_GLEIM_2025_VOL2_QUESTIONS } = readDataFile("cma-questions-gleim-2025-vol2");

// Inventory of unresolved source-review records, derived from the actual
// mapped questions (not merely the list of untranslated rows). The queue
// intentionally contains metadata only; no publisher question text or keys.
const reviewQueue = [];
const reviewSummary = [];
for (const [volume, questions] of [[1,CMA_GLEIM_2025_VOL1_QUESTIONS],[2,CMA_GLEIM_2025_VOL2_QUESTIONS]]) {
  let englishOnly=0, gated=0, translatedGated=0, inferred=0, layout=0;
  for (const q of questions) {
    const missingArabic=q.sourceLanguage === "en";
    check(q.sourceArabicStatus === (missingArabic ? undefined : "draft"),
      "Imported Arabic draft review status missing or misleading: "+q.id);
    const inferredAnswer=q.answerStatus === "inferred";
    const reconstructed=q.sourceTextStatus === "reconstructed" || q.sourceTextStatus === "table-reflowed";
    const held=q.sourceLayoutReview === true;
    if (missingArabic) englishOnly++;
    if (inferredAnswer) inferred++;
    if (reconstructed) layout++;
    if (held) gated++;
    if (held && !missingArabic) translatedGated++;
    // This imported bank's outstanding initial-review records are quarantined.
    // A missing translation alone is not a universal scoring rule for other banks.
    check(!(missingArabic || inferredAnswer || reconstructed) || held,
      "Unresolved imported source record escaped review gate: "+q.id);
    if (!held) continue;
    const reasons=[];
    if (missingArabic) reasons.push("arabic-incomplete");
    if (inferredAnswer) reasons.push("inferred-answer");
    if (reconstructed) reasons.push(q.sourceTextStatus);
    reasons.push("source-review-gate");
    check(Number.isInteger(q.sourcePage) && q.sourcePage>0,
      "Source review needs a page locator: "+q.id);
    reviewQueue.push({volume,unit:q.studyUnit,id:q.id,page:q.sourcePage,
      arabicComplete:!missingArabic,answerStatus:q.answerStatus,reasons});
  }
  reviewSummary.push({volume,total:questions.length,englishOnly,gated,translatedGated,inferred,layout});
}
check(new Set(reviewQueue.map(q=>q.id)).size===reviewQueue.length,"Duplicate source-review queue IDs");
reviewQueue.sort((a,b)=>a.volume-b.volume || a.page-b.page || a.id.localeCompare(b.id));
if (process.argv.includes("--source-review-queue")) {
  console.log(JSON.stringify({scope:"Imported Gleim 2025 records; not visual certification",
    summary:reviewSummary,records:reviewQueue},null,2));
  process.exit(0);
}
console.log("Validated source-review gates: "+reviewQueue.length+" imported records, including translated holds");

const { CMA_PART2_QUESTIONS_1_7 } = readDataFile("cma-part2-questions-1-7");
const { CMA_PART2_PRACTICE_1_7 } = readDataFile("cma-part2-practice-1-7");
const { CMA_PART2_DEEP_DIVE_1_7 } = readDataFile("cma-part2-deep-dive-1-7");
const { CMA_PART2_DEEP_DIVE_8_15 } = readDataFile("cma-part2-deep-dive-8-15");
const { CMA_PART2_QUESTIONS_8_15 } = readDataFile("cma-part2-questions-8-15");
const { CMA_PART2_PRACTICE_8_15 } = readDataFile("cma-part2-practice-8-15");
const { CMA_PART2_2019_OUTLINE_ORIGINAL_QUESTIONS } = readDataFile("cma-part2-2019-outline-original");
const { CMA_PART2_2026_INDEPENDENT_QUESTIONS } = readDataFile("cma-part2-2026-independent-practice");
const { CMA_PART2_BEGINNER_NOTES } = readDataFile("cma-part2-beginner-notes");
const { CMA_PART1_BEGINNER_NOTES } = readDataFile("cma-part1-beginner-notes");
const { CMA_PART2_EXTENDED_WORKED } = readDataFile("cma-part2-extended-worked");
const { CMA_PART1_FURTHER_WORKED } = readDataFile("cma-part1-further-worked");
const { CMA_PART1_FINAL_WORKED } = readDataFile("cma-part1-final-worked");
const { CMA_PART2_FINAL_WORKED } = readDataFile("cma-part2-final-worked");
const { CMA_DOMAIN_GLOSSARY, groupCmaGlossaryTerms } = readDataFile("cma-learning-glossary");
const { CMA_DOMAIN_REVISION } = readDataFile("cma-domain-revision");
const { CMA_DOMAIN_FLASHCARDS } = readDataFile("cma-domain-flashcards");
const { CMA_EDITORIAL_CLARIFICATIONS } = readDataFile("cma-editorial-clarifications");
const { CMA_ANSWER_WALKTHROUGHS } = readDataFile("cma-answer-walkthroughs");
const { CMA_PDF_AUDIT_WALKTHROUGHS } = readDataFile("cma-pdf-audit-walkthroughs");
const { CMA_VERIFIED_ICMA_LAYOUTS } = readDataFile("cma-icma-verified-layouts");
const { CMA_ICMA_2024_PART2_QUESTIONS, CMA_ICMA_2024_PART2_RAW } = readDataFile("cma-icma-2024-part2");
const { CMA_PART2_PRACTICE_SOURCES } = readDataFile("cma-part2-practice-sources");

const newOutlineQuestions = [7, 8, 9, 10, 11, 12, 13, 14].flatMap(
  (unit) => readDataFile(`cma-questions-unit-${unit}`)[`CMA_QUESTIONS_UNIT_${unit}`],
).concat(readDataFile("cma-questions-units-15-20").CMA_QUESTIONS_UNITS_15_20);
const ids = new Set(CMA_TOPICS.map((topic) => topic.id));
const domainSet = new Set(CMA_DOMAINS.map((domain) => domain.id));
check(domainSet.size === 12, "Expected 12 unique CMA domains");
check(Object.keys(CMA_DOMAIN_REVISION).length === domainSet.size, "Expected quick reviews for all CMA domains");
for (const domainId of domainSet) {
  const revision = CMA_DOMAIN_REVISION[domainId];
  check(revision && Object.keys(revision).length === 6, "Incomplete domain quick review: "+domainId);
  for (const field of ["principle", "rule", "trap", "prompt", "answer"]) {
    const entry = revision[field];
    check(typeof entry?.ar === "string" && typeof entry?.en === "string" &&
      entry.ar.trim().length >= 20 && entry.en.trim().length >= 20,
      "Missing bilingual quick review "+field+" in "+domainId);
  }
}
for (const domainId of domainSet) {
  const comparison = CMA_DOMAIN_REVISION[domainId].comparison;
  check(comparison?.first && comparison?.second && comparison?.distinction,
    "Missing concept comparison: "+domainId);
  for (const field of [comparison.first.title, comparison.second.title, comparison.first.description, comparison.second.description, comparison.distinction]) {
    check(typeof field?.ar === "string" && typeof field?.en === "string" &&
      field.ar.trim().length >= 4 && field.en.trim().length >= 4,
      "Incomplete bilingual comparison: "+domainId);
  }
  check(comparison.first.title.ar !== comparison.second.title.ar &&
    comparison.first.title.en !== comparison.second.title.en,
    "Identical compared concepts: "+domainId);
}
console.log("Validated 60 bilingual domain quick-review items and 12 concept comparisons");
check(Object.keys(CMA_DOMAIN_FLASHCARDS).length === domainSet.size, "Flashcard domain coverage mismatch");
const flashcardIds = new Set();
for (const domainId of domainSet) {
  const cards = CMA_DOMAIN_FLASHCARDS[domainId];
  check(Array.isArray(cards) && cards.length >= 8, "Missing domain flashcards: "+domainId);
  for (const card of cards) {
    check(typeof card.id === "string" && card.id.startsWith(domainId+"-") && !flashcardIds.has(card.id), "Invalid or duplicate flashcard ID");
    flashcardIds.add(card.id);
    for (const lang of ["ar", "en"]) {
      check(typeof card.front?.[lang] === "string" && card.front[lang].trim().length >= 10 &&
        typeof card.back?.[lang] === "string" && card.back[lang].trim().length >= 20 &&
        card.front[lang].trim() !== card.back[lang].trim(), "Incomplete bilingual flashcard: "+card.id);
    }
  }
}
check(flashcardIds.size >= 96, "Expected at least 96 recall cards");
console.log("Validated "+flashcardIds.size+" bilingual recall cards");

const revisionNumericChecks = [
  ["planning-budgeting", 3000 + 650 - 450, "3,200"],
  ["performance-mgmt", (950 - 500 * 2) * 12, "−600"],
  ["cost-mgmt", 36000 / 180 * 25, "5,000"],
  ["financial-statement-analysis", 45 + 35 - 55, "25"],
  ["corporate-finance", 0.75 * 12 + 0.25 * 4, "10%"],
  ["decision-analysis", 50000 / (70 - 45), "2,000"],
  ["risk-mgmt", 0.05 * 80000, "4,000"],
  ["investment-decisions", Math.round(23100 / 1.1 - 20000), "1,000"],
];
for (const [domain, computed, expected] of revisionNumericChecks) {
  check(computed === Number(expected.replace(/[, %]/g, "").replace("−", "-")),
    "Incorrect quick review calculation: "+domain);
  const answer = CMA_DOMAIN_REVISION[domain].answer;
  check(answer.ar.includes(expected) && answer.en.includes(expected),
    "Missing bilingual quick review result: "+domain);
}


check(Object.keys(CMA_DOMAIN_GLOSSARY).length === domainSet.size,
  "Expected bilingual terminology for all 12 CMA exam domains");
for (const domainId of domainSet) {
  const terms = CMA_DOMAIN_GLOSSARY[domainId];
  const groups = groupCmaGlossaryTerms(terms ?? []);
  check(groups.length >= 8, "Expected at least eight unique key terms for domain "+domainId);
  check(new Set(groups.map(group => group.key)).size === groups.length, "Duplicate glossary group IDs in "+domainId);
  check(new Set(groups.map(group => group.primary.en.trim().toLowerCase())).size === groups.length, "Duplicate canonical English glossary terms in "+domainId);
  check(new Set(groups.map(group => group.primary.ar.trim())).size === groups.length, "Duplicate canonical Arabic glossary terms in "+domainId);
  const arabicOwners = new Map();
  const remaining = new Map();
  for (const term of terms) remaining.set(term, (remaining.get(term) ?? 0) + 1);
  for (const group of groups) {
    check(new Set(group.variants.map(variant => variant.key)).size === group.variants.length, "Duplicate variant IDs for "+group.key);
    for (const term of [group.primary, ...group.variants.map(variant => variant.term)]) {
      check(term.en.trim().toLowerCase() === group.key, "Glossary variant grouped under the wrong term: "+term.en);
      check((remaining.get(term) ?? 0) > 0, "Glossary presentation added or duplicated a source entry: "+term.en);
      remaining.set(term, remaining.get(term) - 1);
      const label = term.ar.trim();
      check(!arabicOwners.has(label) || arabicOwners.get(label) === group.key, "Arabic glossary label spans different terms in "+domainId+": "+label);
      arabicOwners.set(label, group.key);
    }
  }
  check([...remaining.values()].every(count => count === 0), "Glossary presentation omitted a source entry in "+domainId);
  for (const term of terms) {
    check(term.ar.length > 3 && term.en.length > 3 &&
      term.meaningAr.length > 35 && term.meaningEn.length > 35,
    `Unclear bilingual glossary entry in ${domainId}`);
  }
}
const glossaryCount = Object.values(CMA_DOMAIN_GLOSSARY).reduce((sum, terms) => sum + terms.length, 0);
const canonicalGlossaryCount = Object.values(CMA_DOMAIN_GLOSSARY).reduce((sum, terms) => sum + groupCmaGlossaryTerms(terms).length, 0);
check(canonicalGlossaryCount >= 96, "Expected at least 96 unique bilingual CMA glossary terms");
console.log("Validated "+glossaryCount+" bilingual glossary terms across all 12 CMA domains");

let glossaryExamples = 0;
for (const [domainId, terms] of Object.entries(CMA_DOMAIN_GLOSSARY)) {
  check(terms.every(t => t.exampleAr && t.exampleEn), "Missing bilingual applied examples in "+domainId);
  for (const term of terms) {
    if (term.exampleAr === undefined && term.exampleEn === undefined) continue;
    check(typeof term.exampleAr === "string" && typeof term.exampleEn === "string" &&
      term.exampleAr.length > 35 && term.exampleEn.length > 35,
      "Incomplete bilingual applied example: "+term.en);
    glossaryExamples++;
  }
}
check(glossaryExamples === glossaryCount && glossaryExamples >= 96, "Every glossary term must have a bilingual applied example");
console.log("Validated "+glossaryExamples+" bilingual glossary examples");

const glossaryNumericChecks = [
  ["Depreciation", (50000 - 5000) / 5, "9,000"],
  ["Direct materials price variance", 800 * (6 - 5), "800"],
  ["Joint costs", 12000 - 9000, "3,000"],
  ["Cash conversion cycle", 50 + 30 - 40, "40"],
  ["Cost of equity", 4 + 1.2 * 5, "10%"],
  ["Margin of safety", 150000 - 120000, "30,000"],
  ["Margin of safety", (150000 - 120000) / 150000 * 100, "20%"],
  ["Incremental cash flows", 40000 - 25000, "15,000"],
  ["Net realizable value (NRV)", 115 - 10 - 8, "97"],
  ["Net realizable value (NRV)", 100 - (115 - 10 - 8), "3"],
  ["Flexible budget", 6000 + 4 * 2000, "14,000"],
  ["Return on investment (ROI)", 60000 / 300000 * 100, "20%"],
  ["Applied overhead", 12 * 500, "6,000"],
  ["Current ratio", 180000 / 120000, "1.5"],
  ["Weighted average cost of capital (WACC)", 0.6 * 10 + 0.4 * 5, "8%"],
  ["Break-even point", 40000 / (50 - 30), "2,000"],
  ["Expected loss", 0.1 * 50000, "5,000"],
  ["Net present value (NPV)", Math.round(12100 / 1.1 - 10000), "1,000"],
  ["Cash budget", 15000 + 40000 - 48000, "7,000"],
  ["Cash budget", 10000 - (15000 + 40000 - 48000), "3,000"],
  ["Residual income", 90000 - 500000 * 0.12, "30,000"],
  ["Activity-based costing (ABC)", 24000 / 120, "200"],
  ["Activity-based costing (ABC)", 24000 / 120 * 15, "3,000"],
  ["Regression", 2000 + 3 * 1000, "5,000"],
  ["Inventory turnover", 360000 / 60000, "6"],
  ["Operating leverage", 120000 / 40000, "3"],
  ["Operating leverage", 120000 / 40000 * 5, "15%"],
  ["Sensitivity analysis", 20000 - 8000, "12,000"],
  ["Payback period", 60000 / 15000, "4"],
  ["Carrying amount", 80000 - 25000, "55,000"],
  ["Cash collections", 100000 * 0.7, "70,000"],
  ["Cash collections", 100000 * 0.3, "30,000"],
  ["Labor rate variance", 400 * (22 - 20), "800"],
  ["Variable cost", 7 * 1500, "10,500"],
  ["Working capital", 250000 - 170000, "80,000"],
  ["Financial leverage", 90000 - 30000, "60,000"],
  ["Financial leverage", 90000 / (90000 - 30000), "1.5"],
  ["Contribution margin", 80 - 50, "30"],
  ["Contribution margin", (80 - 50) / 80 * 100, "37.5%"],
  ["Profitability index", 25000 / 20000, "1.25"],
  ["Profitability index", 25000 - 20000, "5,000"],
  ["Operating cash flows", 120000 - 85000, "35,000"],
  ["Standard cost", 3 * 8, "24"],
  ["Efficiency variance", (430 - 200 * 2) * 15, "450"],
  ["Fixed cost", 12000 / 2000, "6"],
  ["Fixed cost", 12000 / 3000, "4"],
  ["Profit margin", 45000 / 300000 * 100, "15%"],
  ["Capital structure", 400000 / (400000 + 600000) * 100, "40%"],
  ["Capital structure", 600000 / (400000 + 600000) * 100, "60%"],
  ["Terminal cash flow", (12000 - 8000) * 0.25, "1,000"],
  ["Terminal cash flow", 12000 - (12000 - 8000) * 0.25 + 5000, "16,000"],
  ["Impairment", 90000 - 70000, "20,000"],
  ["Static budget", 1000 * 8 + 4000, "12,000"],
  ["Cost driver", 18000 / 300, "60"],
  ["Cost driver", 18000 / 300 * 20, "1,200"],
  ["Descriptive analytics", (110000 - 100000) / 100000 * 100, "10%"],
  ["Liquidity", 50000 - 30000, "20,000"],
  ["Relevant cost", 28 + 4, "32"],
  ["Relevant cost", 35 - (28 + 4), "3"],
  ["Internal rate of return (IRR)", Math.round((11500 / 10000 - 1) * 100), "15%"],
  ["Internal rate of return (IRR)", Math.round(11500 / 1.15), "10,000"],
  ["Master budget", 5000 + 800 - 600, "5,200"],
  ["Variance", 52000 - 48000, "4,000"],
  ["Solvency", 540000 / 900000 * 100, "60%"],
  ["Yield", 600 / 10000 * 100, "6%"],
  ["Avoidable cost", 50000 - 18000, "32,000"],
  ["Discount rate", Math.round(11000 / 1.1), "10,000"],
  ["Budget", 2500 * 40, "100,000"],
  ["Earnings quality", 100000 - 40000, "60,000"],
  ["Differential cost", 45000 - 38000, "7,000"],
  ["Discounted payback period", Math.round(5500 / 1.1), "5,000"],
  ["Discounted payback period", Math.round(6050 / (1.1 ** 2)), "5,000"],
  ["Discounted payback period", Math.round(5500 / 1.1 + 6050 / (1.1 ** 2)), "10,000"],
];
for (const [name, computed, expected] of glossaryNumericChecks) {
  check(computed === Number(expected.replace(/[, %]/g, "")), "Incorrect example calculation: "+name);
  const term = Object.values(CMA_DOMAIN_GLOSSARY).flat().find(t => t.en === name);
  check(term?.exampleAr?.includes(expected) && term?.exampleEn?.includes(expected),
    "Expected numeric example result missing from either language: "+name);
}



const editorialEntries = Object.entries(CMA_EDITORIAL_CLARIFICATIONS);
check(editorialEntries.length === 18, "Expected 18 targeted editorial clarifications");
check(new Set(editorialEntries.map(([id]) => id)).size === 18, "Duplicate advanced editorial notes");
for (const [id, note] of editorialEntries) {
  check(ids.has(id) && note.topicId === id, `Editorial note has invalid topic ID: ${id}`);
  for (const part of ["title", "explanation", "trap", "check", "answer"]) {
    const ar = note[part]?.ar;
    const en = note[part]?.en;
    const minimum = part === "explanation" ? 180 : part === "title" ? 8 : 40;
    check(typeof ar === "string" && typeof en === "string" &&
      ar.length >= minimum && en.length >= minimum,
      `Incomplete bilingual ${part} in editorial note ${id}`);
  }
}
check(editorialEntries.filter(([id]) => !id.startsWith("p2-")).length === 9 &&
  editorialEntries.filter(([id]) => id.startsWith("p2-")).length === 9,
  "Expected nine editorial notes per CMA exam part");

// Formula fixtures independently verify the numerical logic behind corrected examples.
const near = (actual, expected, tolerance = 0.001) => Math.abs(actual - expected) <= tolerance;
const learningRate = 0.8;
const firstUnitHours = 10;
const averageFirst2 = firstUnitHours * learningRate;
const averageFirst4 = averageFirst2 * learningRate;
const totalFirst2 = 2 * averageFirst2;
const totalFirst4 = 4 * averageFirst4;
check(near(averageFirst2, 8) && near(averageFirst4, 6.4) &&
  near(totalFirst2, 16) && near(totalFirst4, 25.6) &&
  near(totalFirst4 - totalFirst2, 9.6),
  "Cumulative-average learning-curve fixture has wrong mathematics");
const cost = 100, annual = 40;
const yearEndPayback = [annual, annual * 2, annual * 3].findIndex((cash) => cash >= cost) + 1;
const interpolatedPayback = 2 + (cost - annual * 2) / annual;
const discounted3Years = [1, 2, 3].reduce((sum, year) => sum + annual / 1.1 ** year, 0);
check(yearEndPayback === 3 && near(interpolatedPayback, 2.5) &&
  discounted3Years < cost && near(discounted3Years, 99.474, 0.01),
  "Payback timing or discounted-payback assumption is inconsistent");
check(CMA_PART1_BEGINNER_NOTES["su12-learning-curve"]?.example?.scenario?.en?.includes("cumulative-average") &&
  CMA_PART2_BEGINNER_NOTES["p2-su13-payback"]?.example?.steps?.en?.join(" ").includes("3 years"),
  "Clarified beginner lessons must use cumulative-average learning and year-end payback");
console.log("Validated 18 editorial clarifications and deterministic learning/payback fixtures");

const questionIds = new Set();
const questionTexts = new Set();

check(CMA_TOPICS.length === 136 && ids.size === 136, "Expected 80 Part 1 and 56 Part 2 unique sections");
const part1GuideTopics = CMA_TOPICS.filter((topic) => topic.part === "part-1");
check(part1GuideTopics.length === 80, "Expected 80 CMA Part 1 study topics");
check(Object.keys(CMA_PART1_BEGINNER_NOTES).length === 80,
  "All 80 CMA Part 1 topics require original plain-language explanations");
let part1WorkedCount = 0;
for (const topic of part1GuideTopics) {
  const note = CMA_PART1_BEGINNER_NOTES[topic.id];
  check(note?.idea?.ar?.length >= 70 && note?.idea?.en?.length >= 70,
    `Incomplete plain-language Part 1 introduction: ${topic.id}`);
  if (note.example) {
    part1WorkedCount++;
    check(note.example.scenario.ar.length > 35 && note.example.scenario.en.length > 35 &&
      note.example.steps.ar.length >= 3 &&
      note.example.steps.en.length === note.example.steps.ar.length &&
      note.example.steps.ar.every((step) => step.length > 15) &&
      note.example.steps.en.every((step) => step.length > 15) &&
      note.example.takeaway.ar.length > 25 && note.example.takeaway.en.length > 25,
      `Missing Part 1 worked steps: ${topic.id}`);
  }
}
check(part1WorkedCount === 80, "Every one of the 80 Part 1 topics must have a worked example");
const part1FurtherIds = Object.keys(CMA_PART1_FURTHER_WORKED);
const part1FinalIds = Object.keys(CMA_PART1_FINAL_WORKED);
check(part1FurtherIds.length === 33 && part1FinalIds.length === 31,
  "Expected 33 Part 1 supplementary cases and 31 final cases");
for (const [id, example] of [...Object.entries(CMA_PART1_FURTHER_WORKED), ...Object.entries(CMA_PART1_FINAL_WORKED)]) {
  check(part1GuideTopics.some((topic) => topic.id === id), `Unknown Part 1 case topic: ${id}`);
  check(CMA_PART1_BEGINNER_NOTES[id]?.example === example,
    `Part 1 supplementary case was not connected to the correct lesson: ${id}`);
}
check(new Set([...part1FurtherIds, ...part1FinalIds]).size === 64,
  "Part 1 additional worked examples must cover separate topics");
check(Object.keys(CMA_PART2_EXTENDED_WORKED).length === 20,
  "Expected 20 additional topic-specific Part 2 worked examples");
const part2GuideTopics = CMA_TOPICS.filter((topic) => topic.part === "part-2");
check(part2GuideTopics.length === 56, "Expected 56 CMA Part 2 topic sections");
check(Object.keys(CMA_PART2_BEGINNER_NOTES).length === part2GuideTopics.length,
  "All 56 CMA Part 2 topics need a beginner explanation");
for (const topic of part2GuideTopics) {
  const note = CMA_PART2_BEGINNER_NOTES[topic.id];
  check(note?.idea?.ar?.length >= 70 && note?.idea?.en?.length >= 70,
    `Missing plain-language bilingual explanation: ${topic.id}`);
  if (note.example) {
    const example = note.example;
    check(example.scenario.ar.length > 35 && example.scenario.en.length > 35 &&
      example.steps.ar.length >= 3 && example.steps.en.length === example.steps.ar.length &&
      example.steps.ar.every((step) => step.length > 20) &&
      example.steps.en.every((step) => step.length > 20) &&
      example.takeaway.ar.length > 25 && example.takeaway.en.length > 25,
    `Incomplete bilingual worked example: ${topic.id}`);
  }
}
check(Object.values(CMA_PART2_BEGINNER_NOTES).filter((note) => note.example).length === 56,
  "Every one of the 56 Part 2 topics must have a worked example");
check(Object.keys(CMA_PART2_FINAL_WORKED).length === 23,
  "Expected 23 additional Part 2 topics with worked examples");
for (const [id, extra] of Object.entries(CMA_PART2_EXTENDED_WORKED)) {
  check(CMA_TOPICS.some((topic) => topic.part === "part-2" && topic.id === id),
    `Invalid additional worked example topic: ${id}`);
  check(CMA_PART2_BEGINNER_NOTES[id]?.example === extra,
    `Part 2 extra worked example did not appear in lesson: ${id}`);
}
for (const [id, example] of Object.entries(CMA_PART2_FINAL_WORKED)) {
  check(part2GuideTopics.some((topic) => topic.id === id), `Unknown Part 2 worked example topic: ${id}`);
  check(CMA_PART2_BEGINNER_NOTES[id]?.example === example,
    `Part 2 final example was not connected to the correct lesson: ${id}`);
}
check(new Set([...Object.keys(CMA_PART2_EXTENDED_WORKED), ...Object.keys(CMA_PART2_FINAL_WORKED)]).size === 43,
  "Part 2 supplementary examples must cover separate topics");
console.log(`Validated ${part1WorkedCount} CMA Part 1 and 56 Part 2 fully illustrated lessons, one bilingual case per topic`);

// Independently recompute selected site-authored worked examples; check both
// displayed languages, not just the presence of an example on each topic.
const workedCalculationCases = [
  ["su1-income-comprehensive", 80000+10000, 90000],
  ["su3-equity-securities", 54000-50000, 4000],
  ["su3-debt-securities", 100000*0.05, 5000],
  ["su4-contingencies-warranties", 1000*0.04*200, 8000],
  ["su10-erp-outsourcing", 80000-65000-10000, 5000],
  ["su12-learning-curve", 4*10*0.8**2, 25.6],
  ["su14-other-operating-budgets", 400*2*20, 16000],
  ["su15-overhead-variance", 102000-100000, 2000],
  ["su16-cost-revenue-profit", 100000-75000, 25000],
  ["p2-su2-reported-profit", 120000-20000*(1-0.25), 105000],
  ["p2-su4-stock", 500000-350000-100000, 50000],
  ["p2-su4-dividends", 100000+30000-15000, 115000],
  ["p2-su5-portfolio", (0.6*0.1+0.4*0.02)*100, 6.8],
  ["p2-su6-new-capital", 300000/0.6, 500000],
  ["p2-su6-derivatives", Math.max(0,120-100)-6, 14],
  ["p2-su7-working-capital", 350000-220000, 130000],
  ["p2-su7-cash", Math.max(0,20000-(30000+100000-115000)), 5000],
  ["p2-su7-marketable", 100000*0.05*3/12, 1250],
  ["p2-su8-mergers", 2000000+400000-100000, 2300000],
  ["p2-su8-fx-risk", 100000*4.1, 410000],
  ["p2-su8-fx-effects", 20000*(3.8-3.75), 1000],
  ["p2-su13-risk-real-options", 100000*0.6-50000*0.4, 40000],
  ["p2-su13-integrated-decisions", Math.round((-120000+50000/1.1+100000/1.1**2)/100)*100, 8100],
];
for (const [id, computed, expected] of workedCalculationCases) {
  check(Math.abs(computed-expected)<1e-6, "Independent example arithmetic mismatch: "+id);
  const note = id.startsWith("p2-") ? CMA_PART2_BEGINNER_NOTES[id] : CMA_PART1_BEGINNER_NOTES[id];
  const resultToken = expected.toLocaleString("en-US",{maximumFractionDigits:4});
  for (const lang of ["ar","en"]) {
    const numericTokens = note?.example?.steps?.[lang]?.join(" ").match(/\d+(?:,\d{3})*(?:\.\d+)?/g) ?? [];
    check(numericTokens.includes(resultToken), "Worked example result missing in "+lang+": "+id);
  }
}
console.log("Independently recomputed "+workedCalculationCases.length+" bilingual worked-example results");

check(CMA_GLEIM_2025_VOL1_QUESTIONS.length === 1060, "Expected all 1,060 questions from Volume 1");
check(CMA_GLEIM_2025_VOL2_QUESTIONS.length === 1383, "Expected all 1,383 questions from Volume 2");
check(CMA_LOCAL_QUESTIONS.length === 3783, "Expected 872 bilingual originals + 80 Part 2 English independent + 2,443 Part 1 publisher + 369 ICMA 2024 Part 2 publisher + 19 IMA 2020 sample questions");
check(new Set(CMA_LOCAL_QUESTIONS.map((q) => q.id)).size === CMA_LOCAL_QUESTIONS.length, "CMA question IDs must be unique");
check(CMA_PART2_2026_INDEPENDENT_QUESTIONS.length === 36, "Expected 36 independent CMA Part 2 questions");

check(CMA_ICMA_2024_PART2_RAW.length === 369, "Expected 369 extracted ICMA 2024 source questions");
check(CMA_ICMA_2024_PART2_QUESTIONS.length === 369, "Expected 369 topic-mapped official ICMA 2024 questions");
const officialSectionCounts = { A: 91, B: 93, C: 98, D: 6, E: 71, F: 10 };
const officialSectionDomains = {
  A: "financial-statement-analysis", B: "corporate-finance",
  C: "decision-analysis", D: "risk-mgmt",
  E: "investment-decisions", F: "professional-ethics",
};
const officialQuestionIds = new Set();
const officialSourceFingerprints = new Set();
const officialSourceCounts = {};
let officialLayoutReviewCount = 0;
for (const [index, original] of CMA_ICMA_2024_PART2_RAW.entries()) {
  const q = CMA_ICMA_2024_PART2_QUESTIONS[index];
  const topic = CMA_TOPICS.find((t) => t.id === q.topicId);
  check(q.id === original.id && /^IMA2024-P2-[A-F]-\d{3}$/.test(q.id), `Unmatched official question: ${index}`);
  check(topic?.part === "part-2" && topic.domain === officialSectionDomains[original.section],
    `Incorrect ICMA topic/domain mapping for ${q.id}`);
  check(!officialQuestionIds.has(q.id), `Duplicate ICMA source ID: ${q.id}`);
  check(original.questionNumber >= 1 && original.questionNumber <= officialSectionCounts[original.section],
    `ICMA source question number out of range: ${q.id}`);
  check(original.cso.toUpperCase().startsWith(`2${original.section}`) &&
    original.los.toUpperCase().startsWith(`2${original.section}`),
    `ICMA source CSO/LOS mismatch: ${q.id}`);
  check(original.pdfPage >= 185 && original.pdfPage <= 376 &&
    q.sourcePage === original.pdfPage, `ICMA PDF provenance missing: ${q.id}`);
  const hasDuplicateOptions = new Set(original.choices).size !== 4;
  check(original.choices.length === 4 && original.choices.every((v) => v.trim().length > 0) &&
    (!hasDuplicateOptions || original.id === "IMA2024-P2-E-029"),
    `Bad source choices: ${q.id}`);
  check(q.sourceOptionDuplicate === hasDuplicateOptions, `Original source choice duplication was not flagged: ${q.id}`);
  check(Number.isInteger(original.answerIndex) && original.answerIndex >= 0 &&
    original.answerIndex < 4 && q.answerIndex === original.answerIndex,
    `Incorrect original answer index: ${q.id}`);
  check(q.question.en === original.question &&
    q.question.ar === original.question &&
    q.choices.en.join("|") === original.choices.join("|") &&
    q.choices.ar.join("|") === original.choices.join("|") &&
    q.explanation.en === original.explanation &&
    q.explanation.ar === original.explanation,
    `ICMA source content changed during import: ${q.id}`);
  check(q.sourceLanguage === "en" && q.reference.includes("ICMA") &&
    q.reference.includes("2024"), `ICMA credit or original language missing: ${q.id}`);
  const sourceFingerprint = original.question.replace(/\s+/g, " ").trim().toLowerCase();
  check(!officialSourceFingerprints.has(sourceFingerprint), `Duplicate ICMA text: ${q.id}`);
  officialSourceFingerprints.add(sourceFingerprint);
  officialQuestionIds.add(q.id);
  officialSourceCounts[original.section] = (officialSourceCounts[original.section] ?? 0) + 1;
  if (original.layoutCheckRecommended) officialLayoutReviewCount++;
  check(q.sourceLayoutReview === original.layoutCheckRecommended,
    `Lost PDF table-layout warning: ${q.id}`);
}
for (const [section, count] of Object.entries(officialSectionCounts)) {
  check(officialSourceCounts[section] === count, `Wrong ICMA 2024 section count: ${section}`);
}
// Each clearance requires a visually inspected source PDF page, its printed
// question/choice table and the official answer key. A mere text match is insufficient.
check(CMA_VERIFIED_ICMA_LAYOUTS.length === 36,
  "Expected 36 visually reviewed, source-key-verified retired questions");
const auditedIds = new Set();
for (const audit of CMA_VERIFIED_ICMA_LAYOUTS) {
  check(!auditedIds.has(audit.id), `Duplicate source review: ${audit.id}`);
  auditedIds.add(audit.id);
  const raw = CMA_ICMA_2024_PART2_RAW.find((q) => q.id === audit.id);
  const site = CMA_LOCAL_QUESTIONS.find((q) => q.id === audit.id);
  check(raw && site && raw.pdfPage === audit.pdfPage &&
    audit.printedPage === audit.pdfPage - 1 &&
    audit.answerPdfPage > audit.pdfPage &&
    audit.answerIndex === raw.answerIndex &&
    site.answerIndex === raw.answerIndex &&
    audit.method === "source-PDF-visual-question-choices-answer-key" &&
    raw.layoutCheckRecommended === false && site.sourceLayoutReview === false,
    `Source page verification/key does not match: ${audit.id}`);
}
check(CMA_ICMA_2024_PART2_RAW.find((q) => q.id === "IMA2024-P2-B-084")?.question.startsWith("Frame Industries"),
  "Original B-084 stray OCR character should not reappear");
check(CMA_ICMA_2024_PART2_RAW.find((q) => q.id === "IMA2024-P2-B-076")?.question.startsWith("Megatech Inc."),
  "Original B-076 stray OCR character should not reappear");
const secondAudit = CMA_VERIFIED_ICMA_LAYOUTS.filter((a) => a.auditedDate === "2026-11-15");
check(secondAudit.length === 12, "Expected exactly 12 second-batch visual reviews");
check(new Set(secondAudit.map((a) => a.id)).size === 12, "Duplicate new visual reviews");
check(secondAudit.every((a) => a.pdfPage >= 185 && a.answerPdfPage >= 219),
  "PDF source and answer page provenance missing");
check(officialLayoutReviewCount === 35, "Expected 35 outstanding table/layout reviews after 36 verified clearances");
console.log("Validated 369 retired ICMA 2024 Part 2 MCQs: 36 visually verified complex cases, 35 still flagged");

// The independently authored walkthroughs are supplements; original source keys
// and source explanations are verified unchanged above and must stay preserved.
const reviewedWalkthroughs = Object.entries(CMA_ANSWER_WALKTHROUGHS);
check(reviewedWalkthroughs.length === 56, "Expected 56 question-specific teaching walkthroughs");
check(Object.keys(CMA_PDF_AUDIT_WALKTHROUGHS).length === 12, "Expected 12 PDF-audited walkthroughs");
for (const [id, steps] of Object.entries(CMA_PDF_AUDIT_WALKTHROUGHS)) {
  check(CMA_VERIFIED_ICMA_LAYOUTS.some((q) => q.id === id && q.auditedDate === "2026-11-15"),
    `New explanation has no matching verified source page: ${id}`);
  check(CMA_ANSWER_WALKTHROUGHS[id] === steps,
    `New explanation is not included in the learning panel: ${id}`);
}
check(CMA_ANSWER_WALKTHROUGHS["IMA2024-P2-C-006"].steps.en.join(" ").includes("79,939"),
  "Break-even strict whole-person rounding note missing");
check(CMA_ICMA_2024_PART2_RAW.find((q) => q.id === "IMA2024-P2-B-076")?.explanation.includes("78,833") &&
  CMA_ANSWER_WALKTHROUGHS["IMA2024-P2-B-076"].steps.en.join(" ").includes("70,833"),
  "Source September-interest typo must be disclosed without editing the original explanation");
check(CMA_ICMA_2024_PART2_RAW.find(q=>q.id==="IMA2024-P2-C-034")?.explanation.includes("$36 - $3") &&
  CMA_ANSWER_WALKTHROUGHS["IMA2024-P2-C-034"].steps.en.join(" ").includes("3 instead of 30") &&
  CMA_ANSWER_WALKTHROUGHS["IMA2024-P2-C-034"].steps.ar.join(" ").includes("3 بدلًا من 30"),
  "Plan X source typo must remain visible with bilingual clarification");
for (const [id, answerPage, topicId] of [["IMA2024-P2-C-033",315,"p2-su10-relevant-costs"],["IMA2024-P2-C-034",316,"p2-su11-pricing"]]) {
  const raw = CMA_ICMA_2024_PART2_RAW.find(q=>q.id===id);
  const site = CMA_LOCAL_QUESTIONS.find(q=>q.id===id);
  const audit = CMA_VERIFIED_ICMA_LAYOUTS.find(q=>q.id===id);
  check(raw?.layoutCheckRecommended===false && site?.sourceLayoutReview===false &&
    site?.topicId===topicId && raw?.answerIndex===2 && site?.answerIndex===2 &&
    audit?.pdfPage===281 && audit?.answerPdfPage===answerPage && audit?.auditedDate==="2026-12-07",
    "Controlled scoring clearance must retain verified provenance and key: "+id);
}
for (const [id, pdfPage] of [["IMA2024-P2-C-035",282],["IMA2024-P2-C-037",283]]) {
  const raw = CMA_ICMA_2024_PART2_RAW.find(q=>q.id===id);
  const site = CMA_LOCAL_QUESTIONS.find(q=>q.id===id);
  const audit = CMA_VERIFIED_ICMA_LAYOUTS.find(q=>q.id===id);
  check(raw?.layoutCheckRecommended===false && site?.sourceLayoutReview===false &&
    site?.topicId==="p2-su10-relevant-costs" && raw?.answerIndex===1 && site?.answerIndex===1 &&
    audit?.pdfPage===pdfPage && audit?.answerPdfPage===316 && audit?.auditedDate==="2026-12-07",
    "Controlled cost-table clearance must retain verified provenance and key: "+id);
}
for (const [id, pdfPage, key] of [["IMA2024-P2-C-044",286,0],["IMA2024-P2-C-047",287,1],["IMA2024-P2-C-049",288,0]]) {
  const raw = CMA_ICMA_2024_PART2_RAW.find(q=>q.id===id);
  const site = CMA_LOCAL_QUESTIONS.find(q=>q.id===id);
  const audit = CMA_VERIFIED_ICMA_LAYOUTS.find(q=>q.id===id);
  check(raw?.layoutCheckRecommended===false && site?.sourceLayoutReview===false &&
    site?.topicId==="p2-su10-special-orders" && raw?.answerIndex===key && site?.answerIndex===key &&
    audit?.pdfPage===pdfPage && audit?.answerPdfPage===317 && audit?.auditedDate==="2026-12-07",
    "Controlled special-order clearance must retain verified provenance and key: "+id);
}
for (const [id, pdfPage, key, topicId] of [["IMA2024-P2-C-051",289,1,"p2-su10-special-orders"],["IMA2024-P2-C-053",291,2,"p2-su10-make-buy"],["IMA2024-P2-C-054",292,2,"p2-su10-make-buy"]]) {
  const raw = CMA_ICMA_2024_PART2_RAW.find(q=>q.id===id);
  const site = CMA_LOCAL_QUESTIONS.find(q=>q.id===id);
  const audit = CMA_VERIFIED_ICMA_LAYOUTS.find(q=>q.id===id);
  check(raw?.layoutCheckRecommended===false && site?.sourceLayoutReview===false &&
    site?.topicId===topicId && raw?.answerIndex===key && site?.answerIndex===key &&
    audit?.pdfPage===pdfPage && audit?.answerPdfPage===318,
    "Controlled make-buy clearance must retain provenance and key: "+id);
}
check(CMA_ICMA_2024_PART2_RAW.find(q=>q.id==="IMA2024-P2-C-052")?.layoutCheckRecommended===true &&
  CMA_LOCAL_QUESTIONS.find(q=>q.id==="IMA2024-P2-C-052")?.sourceLayoutReview===true &&
  CMA_ANSWER_WALKTHROUGHS["IMA2024-P2-C-052"].steps.en.join(" ").includes("6,000"),
  "Commission omission must remain documented and held");
check(CMA_ICMA_2024_PART2_RAW.find(q=>q.id==="IMA2024-P2-C-051")?.explanation.includes("1m000") &&
  CMA_ANSWER_WALKTHROUGHS["IMA2024-P2-C-051"].steps.en.join(" ").includes("1,000"),
  "Preserve and disclose the source denominator typo");
for (const [id, pdfPage, key] of [["IMA2024-P2-C-057",293,1],["IMA2024-P2-C-058",294,0],["IMA2024-P2-C-059",294,3]]) {
  const raw = CMA_ICMA_2024_PART2_RAW.find(q=>q.id===id);
  const site = CMA_LOCAL_QUESTIONS.find(q=>q.id===id);
  const audit = CMA_VERIFIED_ICMA_LAYOUTS.find(q=>q.id===id);
  check(raw?.layoutCheckRecommended===false && site?.sourceLayoutReview===false &&
    site?.topicId==="p2-su10-make-buy" && raw?.answerIndex===key && site?.answerIndex===key &&
    audit?.pdfPage===pdfPage && audit?.answerPdfPage===319,
    "Controlled make-buy clearance must retain provenance and key: "+id);
}
for (const [id, pdfPage, answerPage, key] of [["IMA2024-P2-C-060",295,319,2],["IMA2024-P2-C-062",296,320,2],["IMA2024-P2-C-063",296,320,1]]) {
  const raw = CMA_ICMA_2024_PART2_RAW.find(q=>q.id===id);
  const site = CMA_LOCAL_QUESTIONS.find(q=>q.id===id);
  const audit = CMA_VERIFIED_ICMA_LAYOUTS.find(q=>q.id===id);
  check(raw?.layoutCheckRecommended===false && site?.sourceLayoutReview===false &&
    site?.topicId==="p2-su10-process-further" && raw?.answerIndex===key && site?.answerIndex===key &&
    audit?.pdfPage===pdfPage && audit?.answerPdfPage===answerPage,
    "Controlled process-further clearance must retain provenance and key: "+id);
}
for (const [id, note] of reviewedWalkthroughs) {
  check(officialQuestionIds.has(id), `Answer walkthrough must link to an existing ICMA question: ${id}`);
  const original = CMA_ICMA_2024_PART2_RAW.find((item) => item.id === id);
  const question = CMA_LOCAL_QUESTIONS.find((item) => item.id === id);
  check(original && question && original.answerIndex === note.expectedAnswerIndex &&
    question.answerIndex === note.expectedAnswerIndex,
    `Walkthrough uses a different answer than the original published key: ${id}`);
  check(note.steps.ar.length === 3 && note.steps.en.length === 3 &&
    note.steps.ar.every((step) => step.length >= 40) &&
    note.steps.en.every((step) => step.length >= 40),
    `Incomplete bilingual 3-step walkthrough: ${id}`);
}
// Independently recalculated fixtures for the reviewed numeric answers.
const answerFixtures = [
  ["IMA2024-P2-C-060", Math.max(10-8,12-9,18-14,20-17), 4],
  ["IMA2024-P2-C-062", 70000*(12.5-10.25)-140000, 17500],
  ["IMA2024-P2-C-062", 20000*(8-5.5)-60000, -10000],
  ["IMA2024-P2-C-063", 60000*(18-15)-115000, 65000],
  ["IMA2024-P2-C-063", 40000*(10-7)-125000, -5000],
  ["IMA2024-P2-C-057", 1000000-50000, 950000],
  ["IMA2024-P2-C-058", 4500000-300000-(17+16+4.5+6*.7)*100000, 30000],
  ["IMA2024-P2-C-059", 21*30000-((8+4+3)*30000+45000+54000), 81000],
  ["IMA2024-P2-C-051", 750*62/1000+27+12+6+5, 96.5],
  ["IMA2024-P2-C-052", 280000-66000-120000-48000-12000-28000, 6000],
  ["IMA2024-P2-C-053", 5000*6+4500*8, 66000],
  ["IMA2024-P2-C-053", 2000*6+6000*8, 60000],
  ["IMA2024-P2-C-054", (7+12+5+6)*20000, 600000],
  ["IMA2024-P2-C-054", 28*20000-80000*.4, 528000],
  ["IMA2024-P2-C-044", 40+30+24+6+20000/1000, 120],
  ["IMA2024-P2-C-047", 500+20*12+2*12+8, 772],
  ["IMA2024-P2-C-049", 50000/5000, 10],
  ["IMA2024-P2-C-035", (2000+550)/3, 850],
  ["IMA2024-P2-C-037", (2000+1250)-(2000+1040), 210],
  ["IMA2024-P2-C-033", (7+12+5+6)*20000, 600000],
  ["IMA2024-P2-C-034", (36-30-36*.1)*10000, 24000],
  ["IMA2024-P2-C-034", (38-30-38*.1)*12000-30000, 20400],
  ["IMA2024-P2-C-034", (32-30)*14000, 28000],
  ["IMA2024-P2-A-002", (120000 / 600000) * 100, 20],
  ["IMA2024-P2-A-006", (531000 + 439000 + 200000) / 500000, 2.34],
  ["IMA2024-P2-A-074", ((135 * 1.25 / (450 + 50)) / (135 / 450) - 1) * 100, 12.5],
  ["IMA2024-P2-A-078", (20 / ((200 + 182.5) / 2)) * (1 - (5 * 0.5) / 20) * 100, 9.15032679738562],
  ["IMA2024-P2-B-032", (0.5 * 12) + (0.3 * 10) + (0.2 * 5 * (1 - 0.3)), 9.7],
  ["IMA2024-P2-C-043", 64 + 3, 67],
  ["IMA2024-P2-C-065", 6 - 9, -3],
  ["IMA2024-P2-E-020", 500 - (500 - 400) * 0.35, 465],
  ["IMA2024-P2-E-070", 2 + (50 - 15 - 18) / 25, 2.68],
  ["IMA2024-P2-E-071", 550 + 500 - 450 - 350 - 250, 0],
  ["IMA2024-P2-A-003", Math.round(((40 / 35) - 1) * 100), 14],
  ["IMA2024-P2-A-010", Math.round(((62 + 35 + 47) / (84 + 11)) * 100) / 100, 1.52],
  ["IMA2024-P2-B-084", 10000000 * 0.08 * 3 / 12 + 20000000 * 0.08 * 6 / 12 + 5000000 * 0.08 * 3 / 12 + (10000000 + 15000000) * 0.005 * 3 / 12, 1131250],
  ["IMA2024-P2-C-080", 30000 * (75-30) + 14000 * (125-48) + 6000 * (125-60), 2818000],
  ["IMA2024-P2-E-012", 95000 - 3000 + 2000 - 400 - (5000-3000) * 0.4, 92800],
  ["IMA2024-P2-E-013", (90000 + 4000 + 6000) - (25000 - (25000 - (50000 - 7 * 5000)) * 0.4), 79000],
  ["IMA2024-P2-E-034", -550 -500 * .877 + 450 * .769 + 350 * .675 + 350 * .592 + 380 * .519, -1.78],
  ["IMA2024-P2-A-007", (10000+20000+8000+42000)-(15000+25000), 40000],
  ["IMA2024-P2-A-036", 365/(220000/((24000+20000)/2)), 36.5],
  ["IMA2024-P2-B-023", .30*11*(1-.4)+.24*12+.46*16, 12.22],
  ["IMA2024-P2-B-046", 5240-170*25, 990],
  ["IMA2024-P2-B-046", 6500-4000*2, -1500],
  ["IMA2024-P2-B-046", 22000-1000000*.02, 2000],
  ["IMA2024-P2-B-046", 14000-700*18, 1400],
  ["IMA2024-P2-B-061", Math.round((185000/150000)*1000)/1000, 1.233],
  ["IMA2024-P2-B-076", Math.round(10000000*.085/12), 70833],
  ["IMA2024-P2-B-076", Math.round(8000000*.08/12 +12000000*.08/12 +10000000*.085/12 -190000), 14167],
  ["IMA2024-P2-C-006", Math.round(1295000/16.2), 79938],
  ["IMA2024-P2-C-006", Math.ceil(1295000/16.2), 79939],
  ["IMA2024-P2-C-010", Math.ceil(74720/(45-129900/6000-45*.20)), 5207],
  ["IMA2024-P2-E-014", 1040000+(700000-80000)+(800000+80000)+(200000-80000-48000), 2612000],
  ["IMA2024-P2-E-056", Math.round((18 + 2*77/(77+26))*10)/10, 19.5],
  ["IMA2024-P2-E-056", Math.round((24 + 2*30/(30+11))*10)/10, 25.5],
];
for (const [id, actual, expected] of answerFixtures) {
  check(Math.abs(actual - expected) < 0.0001,
    `CMA supplemental answer mathematics disagrees for ${id}`);
  check(CMA_ANSWER_WALKTHROUGHS[id],
    `Numeric audit fixture without an explanatory walkthrough: ${id}`);
}
console.log("Validated 56 independent bilingual answer walkthroughs and 56 numerical fixtures");


check(CMA_PART2_2019_OUTLINE_ORIGINAL_QUESTIONS.length === 44, "Expected 44 original questions from the 11 study-unit concepts");
check(newOutlineQuestions.length === 216, "Expected 216 original SU 7–20 example questions");
check(CMA_PART2_QUESTIONS_1_7.length === 104, "Expected four original Part 2 questions in each of 26 sections");
check(CMA_PART2_PRACTICE_1_7.length === 52, "Expected two advanced questions in each Part 2 section");
check(CMA_PART2_QUESTIONS_8_15.length === 120, "Expected four original questions in each of 30 new sections");
check(CMA_PART2_PRACTICE_8_15.length === 60, "Expected two further questions in each of 30 new sections");
check(Object.keys(CMA_PART2_DEEP_DIVE_1_7).length === 26, "Expected one deep dive for every Part 2 section");
const original2019Ids = new Set();
const original2019Stems = new Set();
const original2019Units = new Set();
for (const q of CMA_PART2_2019_OUTLINE_ORIGINAL_QUESTIONS) {
  const correspondingTopic = CMA_TOPICS.find((topic) => topic.id === q.topicId);
  check(correspondingTopic?.part === "part-2", `Original 2019 concept is not mapped to Part 2: ${q.id}`);
  check(q.studyUnit === correspondingTopic.studyUnit, `Original 2019 topic/unit mismatch: ${q.id}`);
  check(q.sourceLanguage === "en" && q.question.en === q.question.ar, `Not English-first: ${q.id}`);
  check(q.choices.en.length === 4 && q.choices.ar.join("|") === q.choices.en.join("|"), `Original choices incorrectly translated: ${q.id}`);
  check(q.explanation.ar === q.explanation.en && q.explanation.en.length > 20, `Not source-first English explanation: ${q.id}`);
  check(q.answerIndex >= 0 && q.answerIndex <= 3, `Invalid answer for ${q.id}`);
  check(q.reference.includes("not a Gleim question"), `Original practice attribution missing: ${q.id}`);
  check(!original2019Ids.has(q.id), `Duplicate original question id: ${q.id}`);
  const fingerprint = q.question.en.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  check(!original2019Stems.has(fingerprint), `Duplicate original question stem: ${q.id}`);
  original2019Ids.add(q.id);
  original2019Stems.add(fingerprint);
  original2019Units.add(q.reference.match(/SU (\d+)/)?.[1]);
}
check(original2019Units.size === 11, "Expected coverage of all 11 concepts in PDF outline");

const normalizedStem = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const existingStemFingerprints = new Set(
  CMA_LOCAL_QUESTIONS
    .filter((q) => !q.id.startsWith("cma-p2-2019-concept-"))
    .map((q) => normalizedStem(q.question.en)),
);
const answerPositions = [0, 0, 0, 0];
for (const q of CMA_PART2_2019_OUTLINE_ORIGINAL_QUESTIONS) {
  check(q.question.en.length >= 35 && q.explanation.en.length >= 40, `Original question needs a meaningful explanation: ${q.id}`);
  check(new Set(q.choices.en).size === 4, `Repeated choice in original question: ${q.id}`);
  check(!existingStemFingerprints.has(normalizedStem(q.question.en)), `Original question duplicates existing bank: ${q.id}`);
  answerPositions[q.answerIndex]++;
}
check(answerPositions.every((count) => count === 11), "Original question answer positions must be balanced");

const independentlyVerifiedOriginalAnswers = [
  ["q007", "24,000"], ["q013", "50.00"], ["q014", "2"], ["q015", "10.8%"],
  ["q017", "50 days"], ["q018", "5,000"], ["q020", "1,265 units"],
  ["q021", "35 million"], ["q022", "24,000"],
  ["q023", "Receipts are SAR 20,000 higher before transaction costs"],
  ["q024", "SAR 1,500 loss"], ["q025", "40%"], ["q027", "36%"],
  ["q029", "10 times"], ["q031", "24.8%"], ["q033", "105,000"],
  ["q035", "Positive 6,777"], ["q036", "2.5 years"], ["q037", "4,000"],
  ["q038", "2,000 units"], ["q039", "5,000"], ["q040", "1,500 bundles"],
  ["q042", "5,500"], ["q043", "9"], ["q044", "1.11"],
];
for (const [suffix, expected] of independentlyVerifiedOriginalAnswers) {
  const question = CMA_PART2_2019_OUTLINE_ORIGINAL_QUESTIONS.find((q) => q.id.endsWith(suffix));
  check(question?.choices.en[question.answerIndex] === expected, `Recheck original MCQ calculation/answer: ${suffix}`);
}
console.log(`Validated 44 original English-first Part 2 questions from 11 outline units, with 25 reviewed quantitative keys and balanced answers`);

const original2026Ids = new Set();
const priorEnglish = new Set(
  CMA_LOCAL_QUESTIONS.filter((q) => !q.id.startsWith("cma-p2-2026-independent-"))
    .map((q) => q.question.en.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()),
);
const domainWeights = new Map(CMA_DOMAINS.filter((d) => d.part === "part-2").map((d) => [d.id, d.weight]));
const domainCounts = new Map();
const answerCounts = [0, 0, 0, 0];
for (const q of CMA_PART2_2026_INDEPENDENT_QUESTIONS) {
  const topic = CMA_TOPICS.find((t) => t.id === q.topicId);
  check(topic?.part === "part-2", `Unmapped independent Part 2 question: ${q.id}`);
  check(q.studyUnit === topic.studyUnit && topic.domain, `Invalid Part 2 category: ${q.id}`);
  check(q.sourceLanguage === "en" && q.question.ar === q.question.en, `Not English-first: ${q.id}`);
  check(q.choices.en.length === 4 && new Set(q.choices.en).size === 4 &&
    q.choices.en.join("|") === q.choices.ar.join("|"), `Invalid original answers: ${q.id}`);
  check(q.explanation.ar === q.explanation.en &&
    q.explanation.en.length >= 25, `Missing original English explanation: ${q.id}`);
  check(!original2026Ids.has(q.id), `Duplicate original ID: ${q.id}`);
  const fingerprint = q.question.en.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  check(!priorEnglish.has(fingerprint), `Duplicate original stem: ${q.id}`);
  priorEnglish.add(fingerprint);
  original2026Ids.add(q.id);
  answerCounts[q.answerIndex]++;
  domainCounts.set(topic.domain, (domainCounts.get(topic.domain) ?? 0) + 1);
}
check(answerCounts.every((count) => count === 9), "2026 original answer positions must be balanced (9 per choice)");
const expectedCounts = {
  "financial-statement-analysis": 7, "corporate-finance": 7, "decision-analysis": 9,
  "risk-mgmt": 4, "investment-decisions": 4, "professional-ethics": 5,
};
for (const [domain, expected] of Object.entries(expectedCounts)) {
  check(domainWeights.has(domain), `Missing IMA Part 2 domain: ${domain}`);
  check(domainCounts.get(domain) === expected, `Unbalanced original question coverage in ${domain}`);
}
const numericallyReviewedAnswers = [
  "14%", "2.00", "6 times", "1.33", "32.0%", "3.00", "6 times",
  "11.2%", "1.15", "10.66%", "50.00", "1,000", "103,000", "1 million",
  "5,000", "6,000", "3,000", null, "6,000", "9", "Increases it by 15,000",
  "Decrease by 40,000", "175", "80,000", null, null, "7,000",
  "Positive 1,488", "2.5 years", "155,000", null, null, null, null, null, null,
];
check(numericallyReviewedAnswers.length === 36, "Numerical answer-audit length");
for (const [index, expected] of numericallyReviewedAnswers.entries()) {
  if (expected === null) continue;
  const q = CMA_PART2_2026_INDEPENDENT_QUESTIONS[index];
  check(q.choices.en[q.answerIndex] === expected,
    `Original CMA calculation key did not match independent review: ${q.id}`);
}
check(CMA_PART2_PRACTICE_SOURCES.length === 4, "Expected four curated external practice resources");
for (const resource of CMA_PART2_PRACTICE_SOURCES) {
  const url = new URL(resource.url);
  check(url.protocol === "https:" && resource.rightsAr && resource.rightsEn,
    `Invalid or unlicensed source link metadata: ${resource.id}`);
}
console.log("Verified 36 English-first original Part 2 MCQs, six weighted domains, non-duplicate stems, 9/9/9/9 answers, 4 link-only sources");



const bookCounts = [
  [10, 29, 33, 46, 69, 30],
  [20, 18, 37, 32],
  [7, 19, 27, 50, 22],
  [30, 21, 12, 23],
  [21, 33, 21],
  [18, 20, 9, 14],
  [30, 30, 9, 62],
  [21, 11, 38, 14],
  [45, 35, 35],
  [26, 21, 12],
];
const sourceRecords = new Map();
for (const [unitIndex, sectionCounts] of bookCounts.entries()) {
  const unitRecords = readDataFile(`cma-gleim-2025-vol1-unit-${unitIndex + 1}.json`).default;
  for (const record of unitRecords) {
    const key = `${record.unit}.${record.section}.${record.number}`;
    check(!sourceRecords.has(key), `Duplicate source record: ${key}`);
    sourceRecords.set(key, record);
    check(
      record.stem.length >= 10 &&
        record.choices.length === 4 &&
        record.choices.every(Boolean) &&
        record.explanation.length >= 10 &&
        !record.choices.some((choice) => /Answer \([A-D]\) is correct/.test(choice)),
      `Incomplete source transcription: ${key}`,
    );
  }
  for (const [sectionIndex, expected] of sectionCounts.entries()) {
    const unit = unitIndex + 1;
    const section = sectionIndex + 1;
    const prefix = `cma-gleim-2025-vol1-su${unit}-s${section}-q`;
    const source = CMA_GLEIM_2025_VOL1_QUESTIONS.filter((question) =>
      question.id.startsWith(prefix),
    );
    check(
      source.length === expected,
      `SU ${unit}.${section}: expected ${expected} source questions`,
    );
    for (let n = 1; n <= expected; n++) {
      check(
        source.some((question) => question.id === `${prefix}${String(n).padStart(3, "0")}`),
        `Missing SU ${unit}.${section} question ${n}`,
      );
    }
  }
}
check(sourceRecords.size === 1060, "Source records must cover each book question exactly once");
const vol2Counts = [
  [26, 32],
  [28, 34, 51, 28, 14],
  [44, 14, 34, 31],
  [8, 43, 19, 40, 34, 31],
  [16, 39, 46, 35, 12, 67, 18, 31],
  [53, 12, 55, 12, 34],
  [28, 65],
  [89, 39, 21],
  [46, 39, 25],
  [31, 59],
];
const vol2Records = new Map();
for (const [index, sectionCounts] of vol2Counts.entries()) {
  const unit = index + 11;
  const records = readDataFile(`cma-gleim-2025-vol2-unit-${unit}.json`).default;
  for (const record of records) {
    const key = `${unit}.${record.section}.${record.number}`;
    check(!vol2Records.has(key), `Duplicate Volume 2 record: ${key}`);
    vol2Records.set(key, record);
    check(
      record.stem.length >= 10 &&
        record.choices.length === 4 &&
        record.choices.every(Boolean) &&
        record.explanation.length >= 10 &&
        !record.choices.some((choice) => /Answer \([A-D]\) is correct/.test(choice)),
      `Incomplete Volume 2 record: ${key}`,
    );
  }
  for (const [sectionIndex, expected] of sectionCounts.entries()) {
    const section = sectionIndex + 1;
    const prefix = `cma-gleim-2025-vol2-su${unit}-s${section}-q`;
    const source = CMA_GLEIM_2025_VOL2_QUESTIONS.filter((q) => q.id.startsWith(prefix));
    check(source.length === expected, `SU ${unit}.${section}: expected ${expected} questions`);
    for (let n = 1; n <= expected; n++)
      check(
        source.some((q) => q.id === `${prefix}${String(n).padStart(3, "0")}`),
        `Missing SU ${unit}.${section} question ${n}`,
      );
  }
}
check(vol2Records.size === 1383, "Volume 2 records must cover each question exactly once");

/** Every newly localized source record needs a complete four-option translation.
 * Published Arabic copy may not alter the source answer index or imply the
 * remaining English-only questions are already translated.
 */
const staticArabicVol2 = new Set([
  ...Array.from({length:26},(_,i)=>"11.1."+(i+1)),
  ...Array.from({length:32},(_,i)=>"11.2."+(i+1)),
  ...[1,2,3,4,5,6,7,10,11,12,15,16,17,18,19,20,21,22,23,24,25,26,27]
    .map(n=>"12.1."+n),
  ...[1,2,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,24,25,26,27,28,29,30,31,32,33,34].map(n=>"12.2."+n),
  ...[1,2,3,4,5,6,7,9,11,12,13,14,15,16,17,18,19,20,21,22,25,26,30,31,33,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51].map(n=>"12.3."+n),
  ...Array.from({length:28},(_,i)=>"12.4."+(i+1)),
  ...Array.from({length:14},(_,i)=>"12.5."+(i+1)),
  ...Array.from({length:33},(_,i)=>"13.1."+(i+1)),
  ...Array.from({length:10},(_,i)=>"13.1."+(i+35)),
  ...Array.from({length:14},(_,i)=>"13.2."+(i+1)),
  ...Array.from({length:22},(_,i)=>"13.3."+(i+1)),
  ...Array.from({length:11},(_,i)=>"13.3."+(i+24)),
  ...Array.from({length:31},(_,i)=>"13.4."+(i+1)),
  ...[1,2,3,7,8].map(n=>"14.1."+n),
  ...[1,2,3,4,5,6,7,8,9,10,11,12,13,15,16,17,18,19,20,21,22,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43].map(n=>"14.2."+n),
  ...[1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18,19].map(n=>"14.3."+n),
  ...[1,3,4,7,8,9,10,11,12,13,14,16,17,18,19,20,21,22,23,24,25,26,27,28,29,33,34,35,36,37,38,39,40].map(n=>"14.4."+n),
  ...[2,31,32].map(n=>"14.4."+n),
  ...[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34].map(n=>"14.5."+n),
  ...[1,2,8,9,11,13,14,15,16,17,18,19,20,22,23,24,25,26,27,28,29,30].map(n=>"14.6."+n),
  ...[5,6,7,12].map(n=>"14.6."+n),
  ...Array.from({length:16},(_,i)=>"15.1."+(i+1)),
  ...Array.from({length:24},(_,i)=>"15.2."+(i+1)),
  ...Array.from({length:6},(_,i)=>"15.2."+(i+26)),
  ...Array.from({length:7},(_,i)=>"15.2."+(i+33)),
  ...Array.from({length:26},(_,i)=>"15.3."+(i+1)),
  ...[27,28,29,30,31,33,34,35,36,40,41,42,43,44,45,46].map(n=>"15.3."+n),
  ...[3,4,5,6,7,8,11,13,14,15,16,17,18,20,21,22,23,25,26,27,28,29,30,31,33,34,35].map(n=>"15.4."+n),
  ...[1,4,8,9,10,11,12].map(n=>"15.5."+n),
  ...Array.from({length:67},(_,i)=>i+1).filter(n=>![28,53,58,61].includes(n)).map(n=>"15.6."+n),
  ...[14,15,16,17,18].map(n=>"15.7."+n),
  ...[1,3,4,5,12,13,14,15,16,17,18,19,20,21,22,24,25,27,28,29].map(n=>"15.8."+n),
  ...Array.from({length:53},(_,i)=>i+1).filter(n=>![4,19,42,46].includes(n)).map(n=>"16.1."+n),
  ...Array.from({length:12},(_,i)=>i+1).filter(n=>n!==10).map(n=>"16.2."+n),
  ...Array.from({length:55},(_,i)=>i+1).filter(n=>![9,10,11,26,30,43,53].includes(n)).map(n=>"16.3."+n),
  ...Array.from({length:12},(_,i)=>i+1).filter(n=>n!==9).map(n=>"16.4."+n),
  ...Array.from({length:34},(_,i)=>i+1).filter(n=>![1,2,3,13,21,22,25,28,33,34].includes(n)).map(n=>"16.5."+n),
  ...[7,8,9,13,15,16,17,19,21,23,24,25,27,28].map(n=>"17.1."+n),
  ...Array.from({length:16},(_,i)=>i+1).filter(n=>![2,15].includes(n)).map(n=>"17.2."+n),
  ...Array.from({length:14},(_,i)=>i+17).filter(n=>![21,25].includes(n)).map(n=>"17.2."+n),
  ...Array.from({length:16},(_,i)=>i+31).filter(n=>![37,43,46].includes(n)).map(n=>"17.2."+n),
  ...Array.from({length:19},(_,i)=>i+47).filter(n=>n!==55).map(n=>"17.2."+n),
  ...Array.from({length:14},(_,i)=>i+1).filter(n=>![1,10].includes(n)).map(n=>"18.1."+n),
  ...Array.from({length:15},(_,i)=>i+15).filter(n=>![17,21,24].includes(n)).map(n=>"18.1."+n),
  ...Array.from({length:15},(_,i)=>i+30).filter(n=>![35,43,44].includes(n)).map(n=>"18.1."+n),
  ...Array.from({length:15},(_,i)=>i+45).filter(n=>![46,55].includes(n)).map(n=>"18.1."+n),
  ...Array.from({length:15},(_,i)=>i+60).filter(n=>![63,64,65,68,72,74].includes(n)).map(n=>"18.1."+n),
  ...Array.from({length:15},(_,i)=>i+75).filter(n=>![82,83].includes(n)).map(n=>"18.1."+n),
  ...Array.from({length:15},(_,i)=>i+1).filter(n=>![4,10,15].includes(n)).map(n=>"18.2."+n),
  ...Array.from({length:13},(_,i)=>i+16).filter(n=>![25,26,28].includes(n)).map(n=>"18.2."+n),
  ...Array.from({length:11},(_,i)=>i+29).filter(n=>![33,35,36].includes(n)).map(n=>"18.2."+n),
  ...Array.from({length:21},(_,i)=>i+1).filter(n=>![5,8,11,12,14,17,21].includes(n)).map(n=>"18.3."+n),
  ...Array.from({length:12},(_,i)=>i+1).filter(n=>![3,6,7,9].includes(n)).map(n=>"19.1."+n),
  ...Array.from({length:15},(_,i)=>i+13).filter(n=>![26,27].includes(n)).map(n=>"19.1."+n),
  ...Array.from({length:19},(_,i)=>i+28).filter(n=>![28,29,32,35,40].includes(n)).map(n=>"19.1."+n),
  ...Array.from({length:15},(_,i)=>i+1).filter(n=>![6,7,11,12,13].includes(n)).map(n=>"19.2."+n),
  ...Array.from({length:13},(_,i)=>i+16).filter(n=>![19,25,27,28].includes(n)).map(n=>"19.2."+n),
  ...Array.from({length:11},(_,i)=>i+29).filter(n=>![33,36,37,38,39].includes(n)).map(n=>"19.2."+n),
  ...Array.from({length:13},(_,i)=>i+1).filter(n=>![1,5,7,8].includes(n)).map(n=>"19.3."+n),
  ...Array.from({length:12},(_,i)=>i+14).filter(n=>![21,22,25].includes(n)).map(n=>"19.3."+n),
  ...Array.from({length:13},(_,i)=>i+1).filter(n=>![1,3,13].includes(n)).map(n=>"20.1."+n),
  ...Array.from({length:18},(_,i)=>i+14).filter(n=>![16,18,19,23,25,27,30,31].includes(n)).map(n=>"20.1."+n),
  ...Array.from({length:15},(_,i)=>i+1).filter(n=>![4,8,12,13,14].includes(n)).map(n=>"20.2."+n),
  ...Array.from({length:15},(_,i)=>i+16).filter(n=>![16,18,19,21,25,26,29,30].includes(n)).map(n=>"20.2."+n),
  ...Array.from({length:15},(_,i)=>i+31).filter(n=>![31,32,34,38,40,42,44].includes(n)).map(n=>"20.2."+n),
  ...Array.from({length:14},(_,i)=>i+46).filter(n=>![46,53,55,56,58].includes(n)).map(n=>"20.2."+n),
]);
const vol2QuestionById = new Map(CMA_GLEIM_2025_VOL2_QUESTIONS.map(q=>[q.id,q]));
for (const [key, original] of vol2Records) {
  const [unit,section,number] = key.split(".");
  const id = "cma-gleim-2025-vol2-su"+unit+"-s"+section+"-q"+String(number).padStart(3,"0");
  const displayed = vol2QuestionById.get(id);
  check(!!displayed, "Volume 2 record missing in question library: "+key);
  const anyAr = original.stemAr !== undefined ||
    original.choicesAr !== undefined || original.explanationAr !== undefined;
  const allAr = typeof original.stemAr === "string" && original.stemAr.trim() !== "" &&
    typeof original.explanationAr === "string" && original.explanationAr.trim() !== "" &&
    Array.isArray(original.choicesAr) && original.choicesAr.length === original.choices.length &&
    original.choicesAr.every(text=>typeof text==="string"&&text.trim()!=="");
  check(!anyAr || allAr,"Partial Arabic translation in Volume 2: "+key);
  check(anyAr === staticArabicVol2.has(key),"Unexpected source-translation coverage change: "+key);
  check(displayed.question.en === original.stem &&
    displayed.explanation.en === original.explanation &&
    displayed.choices.en.join("|") === original.choices.join("|") &&
    displayed.answerIndex === original.answerIndex,
    "English source or original answer changed: "+key);
  if (allAr) {
    check(displayed.question.ar === original.stemAr &&
      displayed.explanation.ar === original.explanationAr &&
      displayed.choices.ar.join("|") === original.choicesAr.join("|") &&
      displayed.sourceLanguage !== "en" &&
      displayed.sourceArabicStatus === "draft",
      "Arabic source question missing or misleading review status: "+key);
  } else {
    check(displayed.sourceLanguage === "en" &&
      displayed.question.ar === original.stem &&
      displayed.explanation.ar === original.explanation,
      "Untranslated source improperly marked as Arabic: "+key);
  }
}
console.log("Verified all 58 Unit 11 questions have built-in Arabic, with the remaining Volume 2 items marked as English-first.");
console.log("Verified Unit 12 Arabic source drafts: 23/28 §1, 31/34 §2, 40/51 §3, 28/28 §4, 14/14 §5; 19 review-blocked source layouts remain English-first.");
// Review-needed MCQs are excluded from scored CMA practice until their
// original printed pages can be visually inspected. Keep page locators stable.
const pendingOriginalSourcePages = new Map([
  ["12.1.8",63],["12.1.9",64],["12.1.13",68],
  ["12.1.14",69],["12.1.28",82],
  ["12.2.3",87],["12.2.4",88],["12.2.23",110],
  ["12.3.8",127],["12.3.10",130],["12.3.23",143],
  ["12.3.24",144],["12.3.27",151],["12.3.28",153],
  ["12.3.29",156],["12.3.32",161],["12.3.34",167],
  ["12.3.35",167],["12.3.36",168],
]);
check(pendingOriginalSourcePages.size === 19, "Unit 12 source-layout review must track exactly 19 questions");
for (const [key, expectedPage] of pendingOriginalSourcePages) {
  const [unit,section,number] = key.split(".");
  const record = vol2Records.get(key);
  const mapped = vol2QuestionById.get("cma-gleim-2025-vol2-su"+unit+"-s"+section+"-q"+String(number).padStart(3,"0"));
  check(!!record && record.page === expectedPage &&
    mapped?.sourcePage === expectedPage && mapped?.sourceLayoutReview === true &&
    mapped?.sourceLanguage === "en" && mapped?.sourceArabicStatus === undefined &&
    !record.stemAr && !record.choicesAr && !record.explanationAr,
    "Do not certify or translate incomplete source-table layout: "+key);
}
console.log("Review gate: 19 unverified Unit 12 questions retain PDF page locators and English-only labels.");
console.log("Verified Unit 13 Arabic educational drafts: 43/44 §1, 14/14 §2, 33/34 §3, 31/31 §4 (121/123 total); source-flagged §1 Q34 and §3 Q23 remain English-first.");
console.log("Unit 14 source Arabic drafts: §1 5/8, §2 41/43, §3 18/19, §4 36/40, §5 34/34, §6 26/31; 160/175 Arabic educational drafts. Ten review-held drafts and 15 English-first records remain outside scored practice.");
console.log("Unit 15 Arabic source drafts: §1 16/16, §2 37/39, §3 42/46, §4 27/35, §5 7/12, §6 63/67, §7 5/18, §8 20/31; 217/264 (82.2%) complete Arabic educational drafts. Remaining 47 English-first, all source review holds (39 explicit and 8 existing source-status holds).");
for (const [key,page,needle] of [
  ["15.2.25",596,"$1.360 U"],
  ["15.2.32",607,"Budgete\n"],
]) {
  const original=vol2Records.get(key);
  const [unit,section,number]=key.split(".");
  const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su"+unit+"-s"+section+"-q"+String(number).padStart(3,"0"));
  check(original?.page===page && original.stem.includes(needle) &&
    !original.stemAr && !original.choicesAr && !original.explanationAr &&
    mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
    mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
    "Unit 15 broken PDF table must stay English-first and unscored: "+key);
}
console.log("Unit 15 source review gate: §2 Q25 (p596) and §2 Q32 (p607) require authorized original-page inspection.");
// Quarantine newly discovered Unit 15 §3 extraction and variance-classification
// anomalies. They must remain English-first and never count as scored source items.
for (const [key, expectedPage, anomaly] of [
  ["15.3.32",645,"Material Price Variance"],
  ["15.3.37",652,"Standard Price"],
  ["15.3.38",652,"Standard Price"],
  ["15.3.39",654,"Sta"],
]) {
  const original=vol2Records.get(key);
  const [unit,section,number]=key.split(".");
  const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su"+unit+"-s"+section+"-q"+String(number).padStart(3,"0"));
  check(!!original && original.page===expectedPage && original.stem.includes(anomaly) &&
    !original.stemAr && !original.choicesAr && !original.explanationAr &&
    mapped?.sourcePage===expectedPage &&
    mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
    mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
    "Unit 15 §3 ambiguous material variance source must remain English-only and unscored: "+key);
}
console.log("Unit 15 §3 source review gate: Q32, Q37, Q38, Q39 require original licensed 2025 page comparison and are unscored.");
// §4 PDF table and variance-algebra quarantine. Source notes and answer keys
// are preserved; the shared sourceLayoutReview property blocks graded use.
for (const [number,page] of [[1,663],[2,663],[9,671],[10,671],
                             [12,673],[19,680],[24,685],[32,693]]) {
  const key="15.4."+number;
  const original=vol2Records.get(key);
  const mapped=vol2QuestionById.get(
    "cma-gleim-2025-vol2-su15-s4-q"+String(number).padStart(3,"0"));
  check(!!original && original.page===page &&
    !original.stemAr && !original.choicesAr && !original.explanationAr &&
    mapped?.sourcePage===page && mapped?.sourceLayoutReview===true &&
    mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined &&
    mapped?.answerIndex===original.answerIndex,
    "Unit 15 labor source layout/variance algebra must remain unscored: "+key);
}
console.log("Unit 15 §4 review holds: Q1 Q2 Q9 Q10 Q12 Q19 Q24 Q32; requires original source page inspection.");
// Preserve §5 original publisher table integrity: side-by-side source
// inputs on Mack Fuels Q2/Q3 and multi-DRG hospital Q5/Q6/Q7 are mangled.
// Do not issue scored exams from these records pending original page review.
for(const [n,page] of [[2,700],[3,702],[5,706],[6,707],[7,709]]) {
  const key="15.5."+n;
  const original=vol2Records.get(key);
  const mapped=vol2QuestionById.get(
    "cma-gleim-2025-vol2-su15-s5-q"+String(n).padStart(3,"0"));
  check(!!original && original.page===page &&
    original.stemAr===undefined && original.choicesAr===undefined &&
    original.explanationAr===undefined &&
    mapped?.sourcePage===page && mapped?.sourceLayoutReview===true &&
    mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined &&
    mapped?.answerIndex===original.answerIndex,
    "Unit 15 §5 source PDF table must remain English-only and unscored: "+key);
}
console.log("Unit 15 §5 source review holds: Q2 Q3 Q5 Q6 Q7; require original publisher input-table inspection.");


// Q58 lacks a management-by-exception investigation criterion; Q61 does not specify that flexible costs are actual variable costs.
for(const [n,page,index] of [[58,776,0],[61,780,0]]) {
 const original=vol2Records.get("15.6."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su15-s6-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index &&
  original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===index,
  "Unit 15 §6 ambiguous question must remain unscored: "+n);
}


// Section 7/8 source review inventory: newly identified interleaved tables plus existing source-status holds.
for(const [section,n,page,status] of [
 [7,1,788],[7,2,789],[7,3,789],[7,4,790],[7,5,792],[7,6,793],[7,7,793],[7,8,794],[7,9,794],
 [7,10,799,"table-reflowed"],[7,11,800,"table-reflowed"],[7,12,801,"table-reflowed"],[7,13,802,"table-reflowed"],
 [8,2,810],[8,6,814],[8,7,815],[8,8,815],
 [8,9,817,"table-reflowed"],[8,10,817,"table-reflowed"],[8,11,822,"table-reflowed"],[8,23,835,"reconstructed"],[8,26,839],[8,30,844],[8,31,844],
]) {
 const original=vol2Records.get("15."+section+"."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su15-s"+section+"-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.sourceTextStatus===status &&
  original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
  "Unit 15 §7/8 source table hold must stay English-first and unscored: "+section+"."+n);
}
// Unit 16 responsibility accounting: broken option, inferred answer, ambiguous rationale and truncated solution remain unscored.
for(const [n,page,status] of [[4,849,"source"],[19,862,"inferred"],[42,880,"source"],[46,884,"source"]]){
 const original=vol2Records.get("16.1."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su16-s1-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerStatus===status &&
  original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
  "Unit 16 source hold must remain unscored: "+n);
}
{
 const original=vol2Records.get("16.2.10");
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su16-s2-q010");
 check(original?.page===899 && original.answerIndex===3 && original.stemAr===undefined &&
  original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
  "Unit 16 §2 Q10 corrupted customer table must remain unscored.");
}
for(const [n,page,index] of [[9,913,3],[10,914,3],[11,915,3]]){
 const original=vol2Records.get("16.3."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su16-s3-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.stemAr===undefined &&
  original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
  "Unit 16 §3 ROI assumption hold must remain unscored: "+n);
}
for(const [n,page,index] of [[26,928,1],[30,932,1]]){
 const original=vol2Records.get("16.3."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su16-s3-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.stemAr===undefined &&
  original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
  "Unit 16 §3 inventory-financing or table hold must remain unscored: "+n);
}
{
 const original=vol2Records.get("16.3.43");
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su16-s3-q043");
 check(original?.page===949 && original.answerIndex===0 && original.stemAr===undefined &&
  original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
  "Unit 16 §3 Q43 corporate ROI assumption hold must remain unscored.");
}
{
 const original=vol2Records.get("16.3.53");
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su16-s3-q053");
 check(original?.page===960 && original.answerIndex===0 && original.stemAr===undefined &&
  original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
  "Unit 16 §3 Q53 inflation assumption hold must remain unscored.");
}
{
 const original=vol2Records.get("16.4.9");
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su16-s4-q009");
 check(original?.page===969 && original.answerIndex===0 && original.stemAr===undefined &&
  original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
  "Unit 16 §4 Q9 overlapping customer/process metrics must remain unscored.");
}
for(const [n,page,index] of [[1,974,2],[2,975,3],[3,976,1],[13,984,1],[21,993,2],[22,994,3],[25,996,0],[28,999,0],[33,1003,1],[34,1005,2]]){
 const original=vol2Records.get("16.5."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su16-s5-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.stemAr===undefined &&
  original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
  "Unit 16 §5 source layout/compliance hold must remain unscored: "+n);
}
console.log("Unit 16 Wave 11: 143/166 Arabic drafts (86.1%), §1 49/53, §2 11/12, §3 48/55, §4 11/12, §5 24/34, 23 held and zero unreviewed.");
for(const [n,page,index] of [[1,1008,0],[2,1009,0],[3,1010,3],[4,1010,3],[5,1012,3],[6,1012,2],[10,1016,0],[11,1017,3],[12,1018,3],[14,1020,2],[18,1023,0],[20,1024,3],[22,1027,3],[26,1031,1]]){
 const original=vol2Records.get("17.1."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su17-s1-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.stemAr===undefined &&
  original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
  "Unit 17 jurisdiction/scope review hold must remain unscored: "+n);
}
for(const [n,page,index] of [[2,1034,0],[15,1045,3],[21,1051,0],[25,1055,1],[37,1065,2],[43,1070,0],[46,1073,3],[55,1079,1]]){
 const original=vol2Records.get("17.2."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su17-s2-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.stemAr===undefined &&
  original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
  "Unit 17 risk/control reference or source hold must remain unscored: "+n);
}
console.log("Unit 17 Wave 6: 71/93 Arabic drafts; governance 14/28, risk/control 57/65; 22 held, zero unreviewed.");
for(const [n,page,index] of [[1,1088,0],[10,1096,3],[17,1101,0],[21,1105,3],[24,1108,1],[35,1116,0],[43,1124,3],[44,1125,3],[46,1127,0],[55,1135,2],[63,1141,1],[64,1142,2],[65,1143,1],[68,1145,3],[72,1148,0],[74,1150,3],[82,1155,1],[83,1156,0]]){
 const original=vol2Records.get("18.1."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su18-s1-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined && mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,"Unit 18 control classification/accrual review hold: "+n);
}
for(const [n,page,index,status] of [[4,1164,2,"inferred"],[10,1169,1,"source"],[15,1172,3,"source"],[25,1181,3,"source"],[26,1182,2,"source"],[28,1183,0,"source"],[33,1187,2,"source"],[35,1189,2,"source"],[36,1189,3,"source"]]){
 const original=vol2Records.get("18.2."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su18-s2-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.answerStatus===status && original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined && mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,"Unit 18 systems security hold: "+n);
}
for(const [n,page,index,status] of [[5,1195,3,"inferred"],[8,1197,1,"source"],[11,1200,3,"source"],[12,1201,2,"source"],[14,1202,3,"source"],[17,1205,1,"source"],[21,1207,3,"source"]]){
 const original=vol2Records.get("18.3."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su18-s3-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.answerStatus===status && original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined && mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,"Unit 18 continuity hold: "+n);
}
console.log("Unit 18 Wave 10: 115/149 Arabic drafts; control procedures 71/89; systems security 30/39; continuity 14/21; 34 reviewed holds, zero unreviewed.");
for(const [n,page,index] of [[3,1211,1],[6,1213,3],[7,1214,3],[9,1215,3],[26,1228,0],[27,1229,1],[28,1230,0],[29,1231,1],[32,1233,3],[35,1236,2],[40,1240,1]]){
 const original=vol2Records.get("19.1."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su19-s1-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.answerStatus==="source" && original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined && mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,"Unit 19 accounting systems hold: "+n);
}
for(const [n,page,index,status,layout] of [[6,1249,1,"source",null],[7,1250,2,"source",null],[11,1253,0,"source",null],[12,1254,0,"source","reconstructed"],[13,1255,2,"source",null],[19,1258,1,"source",null],[25,1262,0,"source",null],[27,1263,2,"source",null],[28,1264,3,"inferred",null],[33,1267,1,"source",null],[36,1269,3,"source",null],[37,1269,0,"source",null],[38,1270,1,"source",null],[39,1271,0,"source",null]]){
 const original=vol2Records.get("19.2."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su19-s2-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.answerStatus===status && (original.sourceTextStatus??null)===layout && original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined && mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,"Unit 19 data governance hold: "+n);
}
for(const [n,page,index,status,layout] of [[1,1273,0,"source",null],[5,1276,1,"source",null],[7,1278,3,"source",null],[8,1279,3,"source",null],[21,1289,3,"source",null],[22,1290,1,"source",null],[25,1292,2,"source",null]]){
 const original=vol2Records.get("19.3."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su19-s3-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.answerStatus===status && (original.sourceTextStatus??null)===layout && original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined && mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,"Unit 19 COSO hold: "+n);
}
console.log("Unit 19 Wave 8: 78/110 Arabic drafts; accounting systems 35/46; data governance 25/39; COSO and data 18/25; 32 reviewed holds, zero unreviewed.");
for(const [n,page,index] of [[1,1294,3],[3,1296,1],[13,1304,1],[16,1306,3],[18,1308,1],[19,1309,2],[23,1312,1],[25,1314,3],[27,1316,0],[30,1318,1],[31,1319,3]]){
 const original=vol2Records.get("20.1."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su20-s1-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.answerStatus==="source" && original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined && mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,"Unit 20 finance transformation hold: "+n);
}
for(const [n,page,index] of [[4,1323,1],[8,1327,3],[12,1330,2],[13,1331,2],[14,1331,3]]){
 const original=vol2Records.get("20.2."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su20-s2-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.answerStatus==="source" && original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined && mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,"Unit 20 data analytics hold: "+n);
}
for(const [n,page,index,status] of [[18,1334,0,"source"],[25,1339,2,"source"],[26,1340,3,"inferred"],[29,1343,3,"source"],[30,1344,1,"source"],[16,1333,0,"source"],[19,1335,2,"source"],[21,1337,0,"source"]]){
 const original=vol2Records.get("20.2."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su20-s2-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.answerStatus===status && original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined && mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,"Unit 20 data analytics Wave 4 hold: "+n);
}
for(const [n,page,index] of [[31,1345,2],[32,1346,3],[34,1348,1],[38,1351,2],[40,1352,3],[42,1354,2],[44,1356,0]]){
 const original=vol2Records.get("20.2."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su20-s2-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.answerStatus==="source" && original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined && mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,"Unit 20 Wave 5 hold: "+n);
}
for(const [n,page,index] of [[46,1357,0],[53,1363,1],[55,1365,3],[56,1365,3],[58,1368,0]]){
 const original=vol2Records.get("20.2."+n);
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su20-s2-q"+String(n).padStart(3,"0"));
 check(original?.page===page && original.answerIndex===index && original.answerStatus==="source" && original.stemAr===undefined && original.choicesAr===undefined && original.explanationAr===undefined && mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" && mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,"Unit 20 Wave 6 hold: "+n);
}
console.log("Unit 20 Wave 6: 54/90 Arabic drafts; finance transformation 20/31; data analytics 34/59; 36 reviewed holds, zero unreviewed.");
const unit15ReviewRows=[...vol2Records.entries()].filter(([id])=>id.startsWith("15.")).filter(([id])=>{
 const [,section,n]=id.split(".");
 return vol2QuestionById.get("cma-gleim-2025-vol2-su15-s"+section+"-q"+String(n).padStart(3,"0"))?.sourceLayoutReview===true;
});
check(unit15ReviewRows.length===47,"Unit 15 complete source review inventory must include all 47 holds.");
check([...vol2Records.entries()].filter(([id,r])=>id.startsWith("15.")&&!r.stemAr).every(([id])=>unit15ReviewRows.some(([held])=>held===id)),"Every untranslated Unit 15 record must be explicitly held after the full review.");

// Q53 Valyn's planned and actual tables are interleaved, including split monetary amounts.
{
 const original=vol2Records.get("15.6.53");
 const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su15-s6-q053");
 check(original?.page===771 && original.stem.includes("$1,680,00") &&
  original.answerIndex===0 && original.stemAr===undefined &&
  original.choicesAr===undefined && original.explanationAr===undefined &&
  mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
  mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
  "Unit 15 §6 Q53 corrupt table must remain unscored.");
}

// Q28 volume variance determines standard allowed hours, not actual machine hours.
{
  const original=vol2Records.get("15.6.28");
  const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su15-s6-q028");
  check(original?.page===743 && original.stem.includes("actual") &&
    original.answerIndex===3 && original.stemAr===undefined &&
    original.choicesAr===undefined && original.explanationAr===undefined &&
    mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
    mapped?.sourceArabicStatus===undefined && mapped?.answerIndex===original.answerIndex,
    "Unit 15 §6 Q28 cannot infer actual hours from volume variance; keep unscored.");
}




// Original page layouts remain unverified: some explanations or stems contain
// visibly broken PDF-extraction fragments. Keep records unchanged and unscored.
for(const [id,page,field,needle] of [
  ["14.1.4",328,"explanation","Total $2,577\n,750"],
  ["14.1.5",330,"explanation","Total $2,563\n,500"],
  ["14.1.6",333,"explanation","Total   $3,01\n0,500"],
  ["14.3.9",410,"explanation","$390,00\ne"],
  ["14.2.14",356,"explanation","42,00\nrequirements"],
  ["14.4.5",428,"stem","The forecast for both"],
  ["14.4.6",429,"stem","The forecast for both"],
  ["14.4.15",443,"stem","$ 52,00"],
  ["14.4.30",464,"explanation","Tota     Cred"],
  ["14.6.3",529,"stem","$ 52,0"],
  ["14.6.4",530,"stem","$ 52,0"],
  ["14.6.10",539,"explanation","($46,000,000 + = .15"],
]){
  const source=vol2Records.get(id);
  const [unit,section,number]=id.split(".");
  const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su"+unit+"-s"+section+"-q"+String(number).padStart(3,"0"));
  check(source?.page===page && source[field].includes(needle) &&
    mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en" &&
    mapped?.sourceArabicStatus===undefined &&
    !source.stemAr && !source.choicesAr && !source.explanationAr,
    "Do not score visibly garbled Unit 14 original source before page audit: "+id);
}
for(const [id,source] of vol2Records){
  if(!id.startsWith("14.") || source.stemAr)continue;
  const [unit,section,number]=id.split(".");
  const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su"+unit+"-s"+section+"-q"+String(number).padStart(3,"0"));
  check(mapped?.sourceLayoutReview===true && mapped?.sourceLanguage==="en",
    "Every remaining Unit 14 English-first source must be held from scoring: "+id);
}
for(const id of ["14.4.2","14.4.31","14.4.32","14.5.3","14.5.4","14.6.5","14.6.6","14.6.7","14.6.12"]){
  const [unit,section,number]=id.split(".");
  const source=vol2Records.get(id);
  const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su"+unit+"-s"+section+"-q"+String(number).padStart(3,"0"));
  check(!!source?.stemAr && !!source?.explanationAr && source.choicesAr?.length===4 &&
    mapped?.sourceLayoutReview===true && mapped?.sourceArabicStatus==="draft",
    "A source-reflowed Arabic educational draft must remain unscored: "+id);
}
// Source §5 Q10 has a dependent, isolated stem and relies on the prior
// Montero case (§5 Q9): the March/April sales and May expense data do not
// appear in the isolated question, so prevent it being scored standalone.
const dependentCase=vol2Records.get("14.5.10");
const dependentCaseMapped=vol2QuestionById.get("cma-gleim-2025-vol2-su14-s5-q010");
check(dependentCase?.page===492 && dependentCase.answerIndex===2 &&
  dependentCase.stem.includes("What was Montero") &&
  dependentCase.stem.length<150 &&
  dependentCase.choices[2]==="$(3,260)" &&
  dependentCaseMapped?.sourceLayoutReview===true &&
  dependentCaseMapped?.sourceArabicStatus==="draft" &&
  !!dependentCase.stemAr && dependentCase.choicesAr?.length===4 && !!dependentCase.explanationAr &&
  vol2Records.get("14.5.9")?.stemAr?.includes("مونتيرو"),
  "Unit 14 §5 Q10 must display prior Montero data and remain unscored.");
// Source question §6 Q21 asks for EBIT rounded to the nearest thousand,
// yet the original answer options select the unrounded $461,800 rather than
// the solution's $462,000. Preserve the source and exclude from scored use.
const roundedEbitRecord=vol2Records.get("14.6.21");
const roundedEbitMapped=vol2QuestionById.get("cma-gleim-2025-vol2-su14-s6-q021");
check(roundedEbitRecord?.page===551 && roundedEbitRecord.answerIndex===1 &&
  roundedEbitRecord.choices[1]==="$461,800" &&
  roundedEbitRecord.explanation.includes("$462,000") &&
  Math.round((2163000-1285200-416000)/1000)*1000===462000 &&
  roundedEbitMapped?.sourceLayoutReview===true &&
  roundedEbitMapped?.sourceLanguage==="en" &&
  !roundedEbitRecord.stemAr && !roundedEbitRecord.choicesAr && !roundedEbitRecord.explanationAr,
  "Unit 14 §6 Q21 must not enter scored practice before source rounding review.");
// The OCR/PDF-flattened §6 Q31 options contain text fragments from
// neighboring answers. This is an extraction/layout defect and remains
// English-first and unscored until original page 561 is visually checked.
const brokenUnit14Options = vol2Records.get("14.6.31");
const brokenUnit14Mapped = vol2QuestionById.get("cma-gleim-2025-vol2-su14-s6-q031");
check(brokenUnit14Options?.page===561 &&
  brokenUnit14Options.choices[1].includes("Cash Either") &&
  brokenUnit14Options.choices[2].startsWith("budget payments") &&
  brokenUnit14Options.choices[3].startsWith("cash ") &&
  brokenUnit14Mapped?.sourceLayoutReview === true &&
  brokenUnit14Mapped?.sourceLanguage === "en" &&
  !brokenUnit14Options.stemAr && !brokenUnit14Options.choicesAr && !brokenUnit14Options.explanationAr,
  "Do not score Unit 14 §6 Q31 before source option boundary repair.");
// A source-supplied nearest-integer answer is not necessarily sufficient when
// defective production must yield a minimum count of whole good units.
// Until the publisher/rounding convention is confirmed, block scored use.
const unit14Rounding=vol2Records.get("14.2.23");
const unit14RoundingMapped=vol2QuestionById.get("cma-gleim-2025-vol2-su14-s2-q023");
check(unit14Rounding?.page===369 && unit14Rounding.answerIndex===2 &&
  unit14Rounding.choices[2]==="7,133" && !unit14Rounding.stemAr &&
  unit14RoundingMapped?.sourceLayoutReview===true &&
  unit14RoundingMapped?.sourceLanguage==="en" &&
  unit14RoundingMapped?.sourceArabicStatus===undefined &&
  Math.ceil((6300+590-470)/0.9)===7134 && 7133*0.9<6420,
  "Do not score Unit 14 §2 Q23 before checking whole-unit defect rounding.");
for (const key of ["11.2.12", "11.2.13"]) {
  const item=vol2Records.get(key);
  const [unit,section,number]=key.split(".");
  const mapped=vol2QuestionById.get("cma-gleim-2025-vol2-su"+unit+"-s"+section+"-q"+String(number).padStart(3,"0"));
  check(item?.sourceTextStatus === "table-reflowed" && mapped?.sourceLayoutReview === true,
    "The reflowed original cost-of-quality table must require source-PDF review: "+key);
}


const inferredVol2 = new Set(["16.1.19", "18.2.4", "18.3.5", "19.2.28", "20.2.26"]);
const reconstructedVol2 = new Set(["14.4.2", "15.8.23", "17.2.15", "17.2.25", "19.2.12"]);
const reflowedVol2 = new Set([
  "11.2.12",
  "11.2.13",
  "12.5.13",
  "13.1.34",
  "13.3.23",
  "14.4.31",
  "14.4.32",
  "14.5.3",
  "14.5.4",
  "14.6.5",
  "14.6.6",
  "14.6.7",
  "14.6.12",
  "15.7.10",
  "15.7.11",
  "15.7.12",
  "15.7.13",
  "15.8.9",
  "15.8.10",
  "15.8.11",
]);
for (const [key, item] of vol2Records) {
  check(
    item.answerStatus === (inferredVol2.has(key) ? "inferred" : "source"),
    `Volume 2 inferred answer status mismatch: ${key}`,
  );
  check(
    item.sourceTextStatus ===
      (reconstructedVol2.has(key)
        ? "reconstructed"
        : reflowedVol2.has(key)
          ? "table-reflowed"
          : undefined),
    `Volume 2 source text status mismatch: ${key}`,
  );
}
check(
  [...sourceRecords.values()].filter((record) => record.answerStatus === "inferred").length === 1 &&
    sourceRecords.get("9.3.1")?.answerStatus === "inferred",
  "The single missing printed answer must be marked as inferred",
);
check(
  [...sourceRecords.values()].filter((record) => record.sourceTextStatus === "reconstructed")
    .length === 1 && sourceRecords.get("7.2.20")?.sourceTextStatus === "reconstructed",
  "The clipped answer table must be marked as reconstructed",
);
const reflowedTables = new Set(["1.5.65", "3.3.15", "4.1.20", "5.1.12", "6.1.8"]);
const reflowedQuestionIds = new Set([
  "cma-gleim-2025-vol1-su1-s5-q065",
  "cma-gleim-2025-vol1-su3-s3-q015",
  "cma-gleim-2025-vol1-su4-s1-q020",
  "cma-gleim-2025-vol1-su5-s1-q012",
  "cma-gleim-2025-vol1-su6-s1-q008",
]);
check(
  [...sourceRecords]
    .filter(([, record]) => record.sourceTextStatus === "table-reflowed")
    .every(([key]) => reflowedTables.has(key)) &&
    [...reflowedTables].every(
      (key) => sourceRecords.get(key)?.sourceTextStatus === "table-reflowed",
    ),
  "PDF table choices must be marked when manually reflowed",
);
for (const [key, fact] of [
  ["2.3.19", "During January, Metro Co."],
  ["5.2.12", "Data pertaining to Pell Co."],
  ["5.2.19", "On January 1, Year 1, Big Co."],
  ["5.2.22", "On January 1, Year 1, Big Co."],
  ["5.2.30", "Data pertaining to Catus Co."],
  ["7.4.37", "Consider the following situation for Weisman"],
  ["9.3.30", "Logo, Inc., has two service departments"],
]) {
  check(sourceRecords.get(key)?.stem.includes(fact), `Missing shared fact pattern: ${key}`);
}
for (const [key, unrelated] of [
  ["4.4.5", "Evangel Company"],
  ["7.4.40", "Weisman Corporation"],
  ["7.4.53", "Huron Industries"],
  ["9.2.25", "Madtack Company"],
]) {
  check(!sourceRecords.get(key)?.stem.includes(unrelated), `Leaked fact pattern: ${key}`);
}
check(
  Object.keys(CMA_TOPIC_GUIDES).length === 136,
  "Expected 80 Part 1 and 56 Part 2 guides",
);
for (const [unit, expected] of [
  [1, 6],
  [2, 4],
  [3, 5],
  [4, 4],
  [5, 3],
  [6, 4],
  [7, 4],
  [8, 4],
  [9, 3],
  [10, 3],
  ...vol2Counts.map((counts, index) => [index + 11, counts.length]),
]) {
  check(
    CMA_TOPICS.filter((topic) => topic.studyUnit === unit).length === expected,
    `Study Unit ${unit} has missing sections`,
  );
}
for (const topic of CMA_TOPICS) {
  const guide = CMA_TOPIC_GUIDES[topic.id];
  check(
    guide?.topicId === topic.id,
    `Unexpected guide state for ${topic.id}`,
  );
  check(
    topic.titleAr &&
      topic.titleEn &&
      topic.summaryAr &&
      topic.summaryEn &&
      topic.sourcePages &&
      topic.losRef,
    `Incomplete topic: ${topic.id}`,
  );
  if (guide) {
    check(
      guide.scope.ar &&
        guide.scope.en &&
        guide.concepts.ar &&
        guide.concepts.en &&
        guide.workflow.ar &&
        guide.workflow.en &&
        guide.pitfalls.ar &&
        guide.pitfalls.en &&
        guide.practicalCase.solutionAr &&
        guide.practicalCase.solutionEn,
      `Incomplete guide: ${topic.id}`,
    );
  }
  if (topic.studyUnit >= 7) {
    check(topic.guidePages, `Missing supplied outline page range: ${topic.id}`);
    check(guide.lessonSections?.length >= 2, `Missing detailed lessons: ${topic.id}`);
    check(
      guide.lessonSections.every(
        (lesson) =>
          lesson.heading.ar &&
          lesson.heading.en &&
          lesson.body.ar &&
          lesson.body.en &&
          lesson.body.ar !== lesson.body.en,
      ),
      `Incomplete bilingual lesson: ${topic.id}`,
    );
    const headings = guide.lessonSections.map((lesson) => lesson.heading.en);
    check(new Set(headings).size === headings.length, `Duplicate lesson heading: ${topic.id}`);
    check(
      newOutlineQuestions.filter((question) => question.topicId === topic.id).length === 4,
      `Expected four new bilingual application questions: ${topic.id}`,
    );
  }
  check(
    CMA_LOCAL_QUESTIONS.filter((question) => question.topicId === topic.id).length >=
      (topic.part === "part-2" ? 6 : topic.studyUnit >= 5 && topic.studyUnit <= 6 ? 12 : 6),
    `Too few questions: ${topic.id}`,
  );
}
for (const [unit, expected] of [4, 3, 2, 3, 5, 4, 5].entries()) {
  const topics = CMA_TOPICS.filter((topic) => topic.part === "part-2" && topic.studyUnit === `p2-${unit + 1}`);
  check(topics.length === expected, `Part 2 Unit ${unit + 1} section count`);
  for (const topic of topics) {
    const guide = CMA_TOPIC_GUIDES[topic.id];
    check(topic.guidePages && guide.lessonSections?.length >= 3, `Part 2 guide incomplete: ${topic.id}`);
    check(guide.lessonSections.every((lesson) => lesson.body.ar && lesson.body.en), `Part 2 bilingual lesson incomplete: ${topic.id}`);
    check(CMA_PART2_QUESTIONS_1_7.filter((q) => q.topicId === topic.id).length === 4, `Part 2 questions missing: ${topic.id}`);
    check(CMA_PART2_PRACTICE_1_7.filter((q) => q.topicId === topic.id).length === 2, `Part 2 advanced questions missing: ${topic.id}`);
    check(CMA_PART2_DEEP_DIVE_1_7[topic.id]?.length === 1, `Part 2 deep dive missing: ${topic.id}`);
  }
}
check(Object.keys(CMA_PART2_DEEP_DIVE_8_15).length === 30, "Expected one deep dive for every Part 2 Unit 8–15 section");
for (const [offset, expected] of [5, 3, 6, 3, 2, 6, 3, 2].entries()) {
  const unit = offset + 8;
  const topics = CMA_TOPICS.filter((topic) => topic.studyUnit === `p2-${unit}`);
  check(topics.length === expected, `Part 2 Unit ${unit}: missing sections`);
  for (const topic of topics) {
    const guide = CMA_TOPIC_GUIDES[topic.id];
    const deepDive = CMA_PART2_DEEP_DIVE_8_15[topic.id];
    check(deepDive?.length === 1, `Part 2 deep dive missing: ${topic.id}`);
    check(topic.guidePages && guide?.lessonSections?.length === 4 && guide.lessonSections[3] === deepDive[0], `Expected three core lessons and the mapped deep dive: ${topic.id}`);
    check(guide.lessonSections.every((lesson) => lesson.heading.ar && lesson.heading.en && lesson.body.ar && lesson.body.en), `Incomplete lessons: ${topic.id}`);
    check(guide.practicalCase.scenarioAr && guide.practicalCase.scenarioEn && guide.practicalCase.solutionAr && guide.practicalCase.solutionEn, `Incomplete example: ${topic.id}`);
    check(CMA_PART2_QUESTIONS_8_15.filter((question) => question.topicId === topic.id).length === 4, `Missing questions: ${topic.id}`);
    check(CMA_PART2_PRACTICE_8_15.filter((question) => question.topicId === topic.id).length === 2, `Missing advanced practice: ${topic.id}`);
  }
}
for (const q of CMA_LOCAL_QUESTIONS) {
  check(ids.has(q.topicId), `Unknown question topic: ${q.id}`);
  check(
    CMA_TOPICS.find((topic) => topic.id === q.topicId).studyUnit === q.studyUnit,
    `Question/unit mismatch: ${q.id}`,
  );
  check(!questionIds.has(q.id), `Duplicate question ID: ${q.id}`);
  // A publisher can repeat a short lead-in such as "Flexible budgets"
  // across distinct questions. Deduplicate by the complete English stem
  // AND all four original ordered choices, not by stem alone.
  const englishQuestionSignature = JSON.stringify([q.question.en, q.choices.en]);
  if (q.sourceLanguage !== "en")
    check(!questionTexts.has(englishQuestionSignature), `Duplicate English question with identical options: ${q.id}`);
  questionIds.add(q.id);
  if (q.sourceLanguage !== "en") questionTexts.add(englishQuestionSignature);
  check(
    q.track === "CMA" &&
      q.choices.ar.length === 4 &&
      q.choices.en.length === 4 &&
      Number.isInteger(q.answerIndex) &&
      q.answerIndex >= 0 &&
      q.answerIndex < 4,
    `Invalid choices: ${q.id}`,
  );
  check(
    q.question.ar && q.question.en && q.explanation.ar && q.explanation.en && q.reference,
    `Incomplete question: ${q.id}`,
  );
  // Publisher-transcription page/status requirements do not apply to independently
  // authored English-first questions with concept references rather than source question pages.
  if (q.sourceLanguage === "en" && q.id.startsWith("cma-gleim-2025-")) {
    check(
      q.sourcePage >= 5 && (q.id.includes("-vol2-") ? q.sourcePage <= 1370 : q.sourcePage <= 1087),
      `Missing source page: ${q.id}`,
    );
    check(
      q.question.ar === q.question.en && q.explanation.ar === q.explanation.en,
      `Unreviewed source translation must be explicitly marked: ${q.id}`,
    );
    check(
      q.sourceTextStatus ===
        (q.id.includes("-vol2-")
          ? vol2Records.get(
              q.id
                .match(/su(\d+)-s(\d+)-q0*(\d+)/)
                ?.slice(1)
                .join("."),
            )?.sourceTextStatus
          : q.id === "cma-gleim-2025-vol1-su7-s2-q020"
            ? "reconstructed"
            : reflowedQuestionIds.has(q.id)
              ? "table-reflowed"
              : undefined),
      `Source transcription status was lost: ${q.id}`,
    );
  }
  check(q.choices.ar.every(Boolean) && q.choices.en.every(Boolean), `Empty choice: ${q.id}`);
}
for (const q of newOutlineQuestions) {
  check(CMA_LOCAL_QUESTIONS.includes(q), `Unregistered SU 7–20 question: ${q.id}`);
  check(q.question.ar !== q.question.en, `Untranslated SU 7–20 question: ${q.id}`);
  check(q.explanation.ar !== q.explanation.en, `Untranslated SU 7–20 solution: ${q.id}`);
}
// Recompute numerical answers from the scenario inputs, independently of answerIndex.
// This catches a wrong keyed option and arithmetic drift in the new static question data.
const calculatedAnswers = [
  [10, "jit-net-benefit", [60000 * 0.12 - 4500]],
  [10, "lean-takt", [420 / 140]],
  [10, "mrp-net-requirement", [120 * 2 + 20 - 70 - 30]],
  [10, "mrp-timing", [8 - 2]],
  [10, "outsourcing-opportunity", [18 + 4 + 3 - 24]],
  [10, "practical-capacity-unused", [(1000 - 800) * (120000 / 1000)]],
  [10, "denominator-rate", [80000 / 1000, 80000 / 800]],
  [10, "bottleneck-choice", [40 / 4]],
  [11, "target-costing", [120 * (1 - 0.25), 95 - 120 * (1 - 0.25)]],
  [11, "life-cycle-cost", [40000 + 12 * 10000 + 20000 - (55000 + 10 * 10000 + 10000)]],
  [11, "process-efficiency", [(12 / 48) * 100]],
  [11, "quality-costs", [9000 + 11000]],
  [11, "warranty-expected", [5000 * 0.02 * 100]],
  [12, "regression-prediction", [8000 + 12 * 750]],
  [12, "negative-correlation", [(-0.8) ** 2 * 100]],
  [12, "multiple-regression", [5000 + 6 * 1000 + 200 * 8]],
  [12, "learning-eight-total", [8 * 100 * 0.8 ** 3]],
  [12, "learning-incremental-block", [8 * 100 * 0.8 ** 3 - 4 * 100 * 0.8 ** 2]],
  [12, "learning-rate", [(136 / 2 / 80) * 100]],
  [12, "ev-with-salvage", [0.6 * (100 * 10 - 100 * 6) + 0.4 * (60 * 10 + 40 * 2 - 100 * 6)]],
  [
    12,
    "ev-perfect-information",
    [0.4 * 80000 + 0.6 * 35000 - Math.max(0.4 * 80000 + 0.6 * 20000, 0.4 * 55000 + 0.6 * 35000)],
  ],
  [12, "joint-probability", [0.3 * 0.2 * 100]],
  [12, "sensitivity-threshold", [((35000 - 20000) / (80000 - 20000 - (55000 - 35000))) * 100]],
  [13, "standard-material-allowed", [1200 * 2.5, 1200 * 2.5 * 8]],
  [13, "standard-yield", [4 / (1 - 0.2)]],
  [13, "standard-labor-cost", [800 * 1.5 * 20]],
  [13, "production-link", [4000 + 700 - 500]],
  [13, "activity-budget", [30 * 400 + 80 * 50]],
  [13, "rolling-horizon", [12 - 1 + 1]],
  [13, "flex-budget-spending", [29000 - (18000 + 4 * 2500)]],
  [14, "sales-mix", [800 * 50 + 300 * 80]],
  [14, "price-volume-growth", [(1.2 * 0.95 - 1) * 100]],
  [14, "quarter-sales", [1000 * 40 + 1200 * 40 + 1500 * 38]],
  [14, "credit-sales-budget", [100000]],
  [14, "next-month-inventory", [1000 + 1300 * 0.2 - 150]],
  [14, "material-purchase-budget", [(1110 * 3 + 600 - 400) * 9]],
  [14, "raw-target-next-use", [2000 * 3 * 0.1]],
  [14, "efficiency-and-price", [1800 * (3 * 12 + 2 * 8)]],
  [14, "labor-with-benefits", [2000 * 1.5 * 20 * 1.15]],
  [14, "overhead-budget", [3000 * 4 + 30000, 3000 * 4 + 30000 - 6000]],
  [14, "cogs-bridge", [25000 + 140000 - 35000, 220000 - (25000 + 140000 - 35000)]],
  [14, "contribution-and-sga", [200000 - 90000 - 10000, 200000 - 90000 - 10000 - 40000 - 20000]],
  [14, "three-cohort-collections", [60000 * 0.1 + 90000 * 0.7 + 120000 * 0.2]],
  [14, "collections-discount", [50000 * 0.4 * 0.98]],
  [14, "capital-payment-timing", [120000 * 0.25, 120000 * 0.75]],
  [14, "ending-receivables", [80000 * 0.7]],
  [14, "supplier-payments", [40000 * 0.4 + 50000 * 0.6]],
  [14, "minimum-cash-borrowing", [Math.max(0, 12000 - (10000 + 43000 - 47000))]],
  [14, "repayment-with-interest", [25000 - 1000 - 12000]],
  [14, "noncash-depreciation", [30000 - 5000]],
  [14, "percentage-sales-income", [200000 * 1.2 * (1 - 0.6 - 0.1) - 30000]],
  [14, "gross-margin-change", [500000 * 0.34 - 80000]],
  [14, "retained-earnings-roll", [90000 + 40000 - 10000]],
  [14, "cash-flow-projection", [30000 + 120000 - 90000 - 20000 + 15000 - 5000]],
  [15, "cost-gap", [13000 - 12000]],
  [15, "flex-cost", [6 * 800 + 5000]],
  [15, "volume-income", [(1000 - 900) * 20]],
  [15, "material-price-used", [1080 * (6 - 5.5)]],
  [15, "material-usage", [(1080 - 500 * 2) * 6]],
  [15, "material-cost-bridge", [1000 * 6 - 1080 * 5.5]],
  [15, "labor-rate", [13230 - 630 * 20]],
  [15, "labor-efficiency", [(630 - 400 * 1.5) * 20]],
  [15, "labor-total", [630 * 21 - 600 * 20]],
  [15, "sms-price", [0.6 * 10 + 0.4 * 5]],
  [15, "actual-mix-standard-price", [50 * 10 + 50 * 5]],
  [15, "mix-component", [100 * (8 - 7.5)]],
  [15, "yield-component", [(100 - 90) * 8]],
  [15, "voh-spending", [13200 - 2200 * 5]],
  [15, "voh-efficiency", [(2200 - 2000) * 5]],
  [15, "foh-spending", [24000 - 23500]],
  [15, "foh-volume", [24000 - (24000 / 3000) * 2800]],
  [15, "complete-total", [480 + 1230 + 350 + 500]],
  [15, "complete-allowed", [45560 - 2560]],
  [15, "sales-price", [1100 * (30 - 29)]],
  [15, "sales-volume", [(1100 - 1000) * 12]],
  [15, "sales-mix", [(520 * 0.6 - 260) * 3]],
  [15, "market-size", [0.2 * (1100 - 1000) * 10]],
  [16, "contribution", [180000 - 100000]],
  [16, "segment-margin", [180000 - 100000 - 25000]],
  [16, "reported-after-common", [55000 - 15000]],
  [16, "roi-basic", [90000 / 600000 * 100]],
  [16, "roi-dupont", [100000 / 1000000 * 100, 1000000 / 500000, 100000 / 500000 * 100]],
  [16, "residual-income", [90000 - 600000 * 0.1]],
  [16, "ri-new-project", [12000 - 100000 * 0.1]],
  [16, "transfer-full-min", [12 + 25 - 12]],
  [16, "transfer-range", [12, 20]],
  [16, "transfer-corporate", [20 - 12]],
  [18, "batch-reject", [80000 - 78000]],
  [19, "warehouse-gap", [1000 - 990, 500000 - 496000]],
  [20, "rpa-hours", [6000 * (4 - 1) / 60]],
  [20, "rpa-net", [300 * 30 - 5000]],
  [20, "pareto-70", [(40 + 30) / (40 + 30 + 20 + 10) * 100]],
  [20, "simple-rsquared", [(-0.6) ** 2 * 100]],
];
for (const [unit, slug, expected] of calculatedAnswers) {
  const id = `cma-su${unit}-${slug}`;
  const q = CMA_LOCAL_QUESTIONS.find((question) => question.id === id);
  check(q, `Missing numerical exercise: ${id}`);
  for (const lang of ["ar", "en"]) {
    const values = [...q.choices[lang][q.answerIndex].matchAll(/\d+(?:,\d{3})*(?:\.\d+)?/g)].map(
      ([value]) => Number(value.replaceAll(",", "")),
    );
    check(
      values.length === expected.length &&
        values.every((value, index) => Math.abs(value - expected[index]) < 0.000001),
      `Incorrect numerical answer in ${lang}: ${id}`,
    );
  }
}
console.log(`Recomputed ${calculatedAnswers.length} numerical exercises in Arabic and English`);
const part2Numeric = [
  ["p2-su1-common-size", [35]], ["p2-su1-liquidity", [1.33]],
  ["p2-su1-solvency", [120000 / 30000]], ["p2-su1-leverage", [300000 / 150000 * 150000 / 100000]],
  ["p2-su2-profitability", [80000 / 200000 * 100]], ["p2-su2-reported-profit", [105000 - 20000 * 0.75]],
  ["p2-su2-per-share", [(220000 - 20000) / 100000]], ["p2-su3-activity", [73_000 / 730_000 * 365]],
  ["p2-su3-earnings-quality", [120000 / 200000]], ["p2-su4-bonds", [6.67]],
  ["p2-su4-stock", [(500000 - 100000) / 20000]], ["p2-su4-dividends", [70]],
  ["p2-su5-markets", [1000000 - 40000]], ["p2-su5-risk-return", [0.6 * 10 + 0.4 * 20]],
  ["p2-su5-portfolio", [0.4 * 8 + 0.6 * 13]], ["p2-su5-short-financing", [10000 * 0.98]],
  ["p2-su5-long-financing", [300000 / 500000 * 100]], ["p2-su6-stock-value", [3 / (0.12 - 0.04)]],
  ["p2-su6-current-capital", [0.4 * 8 * 0.75 + 0.6 * 14]], ["p2-su6-new-capital", [120000 / 0.6]],
  ["p2-su6-derivatives", [60 - 50 - 4]], ["p2-su7-working-capital", [260000 - 190000]],
  ["p2-su7-cash", [15000 - (20000 + 90000 - 102000)]], ["p2-su7-marketable", [1000 / 50000 * 100]],
  ["p2-su7-receivables", [30000 - 4000 - 5000]], ["p2-su7-inventory", [707]],
];
for (const [topicId, expected] of part2Numeric) {
  const question = CMA_PART2_QUESTIONS_1_7.find((q) => q.topicId === topicId && q.id.endsWith("-q1"));
  check(question, `Missing numerical Part 2 question: ${topicId}`);
  for (const lang of ["ar", "en"]) {
    const numbers = [...question.choices[lang][question.answerIndex].matchAll(/\d+(?:,\d{3})*(?:\.\d+)?/g)]
      .map(([number]) => Number(number.replaceAll(",", "")));
    check(numbers.length === expected.length && numbers.every((number, i) => Math.abs(number - expected[i]) < 0.005),
      `Incorrect Part 2 answer (${lang}): ${topicId}`);
  }
}
console.log(`Recomputed ${part2Numeric.length} Part 2 numerical answers in Arabic and English`);
const advancedExpected = [125, 2.25, 60, 8, 24, 120000, 2, 60, 60, 964.33, 15, 70, 1880000, 11.2, 9.6, 24.83, 150, 30, 10.8, 200000, 7, 60000, 90000, 1.01, 30000, 1414];
for (const [index, expected] of advancedExpected.entries()) {
  const question = CMA_PART2_PRACTICE_1_7[index * 2];
  check(question?.id.endsWith("-q5"), `Missing advanced calculation ${index + 1}`);
  for (const lang of ["ar", "en"]) {
    const answer = question.choices[lang][question.answerIndex];
    const actual = Number(answer.match(/\d+(?:,\d{3})*(?:\.\d+)?/)?.[0].replaceAll(",", ""));
    check(Math.abs(actual - expected) < 0.005, `Incorrect advanced answer (${lang}): ${question.id}`);
  }
}
console.log(`Recomputed ${advancedExpected.length} advanced numerical answers in Arabic and English`);
const newPart2Expected = [
  "930,000", "95,500", "4.125", "210,000", "SAR 1,000 gain",
  "2,000", "3,000", "1,000", "Increase 15", "12,000",
  "Increase 20,000", "3,000", "Increase 7,000", "Profit falls 30,000",
  "1.8", "25", "120", "10,000", "30,000",
  "47,000", "52,000", "10", "2.5 years", "B: 50", "35",
  "Conflict of interest", "Credibility", "Opportunity", "15,000", "2,000",
];
for (const [index, expected] of newPart2Expected.entries()) {
  const question = CMA_PART2_QUESTIONS_8_15[index * 4];
  check(question?.id.endsWith("-q1"), `Missing Part 2 worked question ${index + 1}`);
  check(question.choices.en[question.answerIndex] === expected, `Incorrect new Part 2 answer: ${question.id}`);
  check(question.choices.ar[question.answerIndex], `Missing Arabic answer: ${question.id}`);
}
console.log(`Checked ${newPart2Expected.length} new Part 2 worked-question keys`);
const independentlyRecomputed = [
  800000 + 180000 - 50000, 100000 - 1500 - 3000, 1.1 * 3.75,
  50000 * 4.2, 10000 * (3.8 - 3.7), 80000 / (100 - 60),
  (80000 + 30000 / .75) / 40, 110000 / (2 * 30 + 50),
  75 - 60, 12000, 1000 * (75 - 50) - 5000,
  28000 + 5000 - 30000, 85000 - 60000 - 18000, 80000 - 50000,
  (50 / 125) / (2 / 9), 25, 150 - 30,
  .05 * 200000, 100000 - 70000, 50000 - .3 * (50000 - 40000),
  .6 * 100000 - .4 * 20000, 121 / 1.1 ** 2 - 90,
  2 + (100 - 2 * 40) / 40, 50, (100 - 60) * .75 + 20 * .25,
  null, null, null, 15000, 2000,
];
for (const [index, expected] of independentlyRecomputed.entries()) {
  if (expected === null) continue;
  const question = CMA_PART2_QUESTIONS_8_15[index * 4];
  for (const lang of ["ar", "en"]) {
    const label = question.choices[lang][question.answerIndex];
    const number = Number(label.match(/\d+(?:,\d{3})*(?:\.\d+)?/)?.[0].replaceAll(",", ""));
    check(Math.abs(number - expected) < .01, `Incorrect recalculated Part 2 answer (${lang}): ${question.id}`);
  }
}
const part2Answers = [...CMA_PART2_QUESTIONS_8_15, ...CMA_PART2_PRACTICE_8_15]
  .reduce((totals, question) => {
    totals[question.answerIndex]++;
    return totals;
  }, [0, 0, 0, 0]);
check(part2Answers.every((count) => count > 20), "New Part 2 correct answers must use every option position");
console.log(`Recalculated ${independentlyRecomputed.filter((value) => value !== null).length} new numerical answer pairs; choice positions ${part2Answers.join("/")}`);
const extraKeys = [
  "30,000", "2,000", "1.00", "SAR 4,000", "SAR 500 gain",
  "2.5", "200,000", "1,000", "−20", "15,000", "Increase 1,000",
  "3", "5,000", "Profit decrease 23,000", "1.22", "Monopolistic competition",
  "150", "2,000", "Impact or severity", "32,500", "5,000", "4.13",
  "2.4 years", "1.30", "7.27", "Conflict of interest", "Credibility",
  "Test documentation, timing and authorization without presuming guilt",
  "20,000", "10%",
];
for (const [index, expected] of extraKeys.entries()) {
  const question = CMA_PART2_PRACTICE_8_15[index * 2];
  check(question?.id.endsWith("-q5") && question.choices.en[question.answerIndex] === expected,
    `Incorrect extra Part 2 key: ${question?.id ?? index}`);
}
console.log(`Checked ${extraKeys.length} advanced Part 2 answer keys`);
const { studyRecommendation } = readPracticeModule("cma-study-priority.shared");
const noEvidence = studyRecommendation(20, { eligible: 100, answered: 0, firstCorrect: 0, latestCorrect: 0, needsReview: 0 });
check(noEvidence.action === "collect-evidence" && noEvidence.firstAccuracy === null && noEvidence.sampleTarget === 10, "Unanswered domains must not be treated as weak");
check(studyRecommendation(20, { eligible: 100, answered: 3, firstCorrect: 0, latestCorrect: 0, needsReview: 3 }).action === "collect-evidence", "Small samples require more evidence");
check(studyRecommendation(20, { eligible: 100, answered: 10, firstCorrect: 6, latestCorrect: 8, needsReview: 2 }).action === "review-mistakes", "Current mistakes need targeted review");
check(studyRecommendation(20, { eligible: 100, answered: 10, firstCorrect: 3, latestCorrect: 10, needsReview: 0 }).action === "consolidate", "Corrected answers must not erase first-attempt evidence");
check(studyRecommendation(20, { eligible: 3, answered: 3, firstCorrect: 3, latestCorrect: 3, needsReview: 0 }).action === "maintain", "Small complete bank uses actual available sample");
check(studyRecommendation(20, { eligible: 0, answered: 0, firstCorrect: 0, latestCorrect: 0, needsReview: 0 }).action === "no-bank", "No scored bank must not imply failure");
check(studyRecommendation(25, { eligible: 100, answered: 0, firstCorrect: 0, latestCorrect: 0, needsReview: 0 }).priority > noEvidence.priority, "Higher exam weight increases priority for equal evidence");
console.log("Validated study priority evidence thresholds, current errors, coverage and exam weight");
const { createDailyStudyPlan, DAILY_STUDY_MINUTES } = readPracticeModule("cma-study-priority.shared");
const dailyTasks = [
  { id: "a", weight: 25, priority: 20, action: "review-mistakes" },
  { id: "b", weight: 20, priority: 10, action: "collect-evidence" },
  { id: "c", weight: 15, priority: 5, action: "consolidate" },
  { id: "d", weight: 10, priority: 0, action: "maintain" },
];
for (const minutes of DAILY_STUDY_MINUTES) {
  const plan = createDailyStudyPlan(dailyTasks, minutes);
  check(plan.reduce((sum, row) => sum + row.minutes, 0) === minutes, "Daily plan must allocate exact budget");
  check(plan.length <= 3 && plan.every(row => row.minutes >= 15 && row.minutes % 5 === 0), "Daily plan must respect time blocks");
  check(plan[0].id === "a" && plan.every(row => row.id !== "d"), "Prioritize active study needs");
}
check(createDailyStudyPlan(dailyTasks, 17).length === 0 && createDailyStudyPlan([], 60).length === 0, "Reject unsupported budget or empty domains");
check(createDailyStudyPlan(dailyTasks.map(row => ({ ...row, priority: 0 })), 60).reduce((sum, row) => sum + row.minutes, 0) === 60, "Maintenance plan uses exam weight if no active priorities");
console.log("Validated daily study allocation across all six time budgets");
const { createWeeklyStudyPlan, localStudyWeek, readWeeklyStudyPlan } = readPracticeModule("cma-study-priority.shared");
const weekDates = localStudyWeek(new Date(2026, 10, 29, 12));
check(weekDates.join(",") === "2026-11-29,2026-11-30,2026-12-01,2026-12-02,2026-12-03,2026-12-04,2026-12-05", "Local week must cross month boundaries correctly");
const weekBudgets = [15, 30, 45, 60, 90, 0, 120];
const weekly = createWeeklyStudyPlan(dailyTasks, weekDates, weekBudgets);
check(weekly.length === 7 && weekly.every((day, index) => day.tasks.reduce((sum, task) => sum + task.minutes, 0) === weekBudgets[index]), "Weekly plan must respect every daily budget and rest day");
check(new Set(weekly.flatMap(day => day.tasks.map(task => task.id))).size === 4, "Weekly rotation should include lower-priority domains when sufficient time is available");
weekly[0].tasks[0].done = true;
check(readWeeklyStudyPlan(JSON.stringify(weekly), weekDates, dailyTasks.map(task => task.id))?.[0].tasks[0].done === true, "Restore manual completion");
check(readWeeklyStudyPlan(JSON.stringify(weekly), weekDates, ["b"]) === null, "Reject unknown domain");
check(readWeeklyStudyPlan(JSON.stringify(weekly), localStudyWeek(new Date(2026, 11, 6, 12)), dailyTasks.map(task => task.id)) === null, "Reject wrong week");
console.log("Validated weekly planning, local week boundaries, rotation and saved task validation");
const { createExamReviewTasks } = readPracticeModule("cma-study-priority.shared");
const examRows=[
  {id:"a",weight:20,total:40,answered:30,wrong:6,unanswered:10,lostPerAttempt:8,caseTotal:5,caseAnswered:5,caseCorrect:1},
  {id:"b",weight:30,total:60,answered:8,wrong:2,unanswered:52,lostPerAttempt:27,caseTotal:0,caseAnswered:0,caseCorrect:0},
  {id:"c",weight:10,total:20,answered:18,wrong:0,unanswered:2,lostPerAttempt:1,caseTotal:0,caseAnswered:0,caseCorrect:0},
];
check(createExamReviewTasks(examRows,0).length===0,"No exam plan without completed evidence");
const examTasks=createExamReviewTasks(examRows,2);
check(examTasks[0].priority===8 && examTasks[0].action==="review-exam-errors" && examTasks[1].priority===27 && examTasks[1].action==="collect-exam-evidence" && examTasks[2].action==="review-exam-completion","Distinguish knowledge errors, small samples and omissions; use losses without double weighting");
const caseOnly=createExamReviewTasks(examRows.map(r=>({...r,answered:r.total,wrong:0,unanswered:0,lostPerAttempt:0})),2);
check(caseOnly[0].priority===2 && caseOnly[0].action==="practice-case-tasks" && caseOnly[1].priority===0,"Use case losses separately only if no MCQ loss");
for(const minutes of DAILY_STUDY_MINUTES){
  const plan=createDailyStudyPlan(examTasks,minutes);
  check(plan.reduce((s,t)=>s+t.minutes,0)===minutes&&plan[0].id==="b","Exam-driven daily plan respects budget and priority");
}
const examWeek=createWeeklyStudyPlan(examTasks,weekDates,weekBudgets);
check(readWeeklyStudyPlan(JSON.stringify(examWeek),weekDates,examTasks.map(t=>t.id))!==null,"Persist new remediation actions in weekly plan");
check(examWeek.every((day,i)=>day.tasks.reduce((s,t)=>s+t.minutes,0)===weekBudgets[i]),"Exam-driven week respects rest days and budgets");
console.log("Validated exam-driven remediation plan, separate scoring scales, and weekly action persistence");
const {summarizeWeeklyCompletion,summarizeFlashcards}=readPracticeModule("cma-central-progress.shared");
check(summarizeWeeklyCompletion(null)===null,"Missing schedule is not a zero-percent schedule");
const emptyWeek=summarizeWeeklyCompletion([{date:"2026-11-29",tasks:[]}]);
check(emptyWeek.planned===0&&emptyWeek.percent===null,"Rest-only schedule has no completion denominator");
const overviewWeek=summarizeWeeklyCompletion([{date:"2026-11-29",tasks:[{id:"a",minutes:15,done:true},{id:"b",minutes:45,done:false}]}]);
check(overviewWeek.completed===15&&overviewWeek.planned===60&&overviewWeek.percent===25&&overviewWeek.tasks===2&&overviewWeek.done===1,"Use completed planned minutes, not task count or recorded timer time");
const overviewFlash=summarizeFlashcards(JSON.stringify({reviewed:["a","a","unknown"],difficult:["b","unknown"],due:{a:2000,b:1000,c:500,unknown:2000}}),["a","b","c"],1000);
check(overviewFlash.total===3&&overviewFlash.reviewed===1&&overviewFlash.difficult===1&&overviewFlash.due===2,"Count known unique cards and treat exact deadline as due");
check(summarizeFlashcards(null,["a","b"],1000).due===2,"New cards are due, not reviewed");
console.log("Validated independent overview metrics, rest-day denominators and flashcard counts");


const timerLogic = readPracticeModule("cma-study-timer.shared");
const sampleTimer = { domain: "a", elapsedMs: 60000, startedAt: 1000 };
check(timerLogic.studyElapsed(sampleTimer, 31000) === 90000, "Running timer uses elapsed timestamps");
check(timerLogic.studyElapsed({ ...sampleTimer, startedAt: null }, 50000) === 60000, "Paused timer does not accumulate time");
check(timerLogic.studyElapsed(sampleTimer, 0) === 60000, "Backward clock must not subtract saved time");
check(timerLogic.studyElapsed(sampleTimer, 999999999) === timerLogic.MAX_STUDY_MS, "Cap unattended timer duration");
const savedTimer = timerLogic.finishStudyTimer({ timer: sampleTimer, log: [] }, 31000);
check(savedTimer.timer === null && savedTimer.log.length === 1 && savedTimer.log[0].durationMs === 90000, "Save timer once and clear active session");
check(timerLogic.finishStudyTimer(savedTimer, 32000) === savedTimer, "Do not save a cleared timer again");
check(timerLogic.readStudyTimer(JSON.stringify(savedTimer), ["a"]).log.length === 1, "Restore saved study log");
check(timerLogic.readStudyTimer(JSON.stringify(savedTimer), ["b"]).log.length === 0, "Reject unknown study domains");
check(timerLogic.sumStudyLog(savedTimer.log, [savedTimer.log[0].date], ["a"]) === 90000 && timerLogic.sumStudyLog(savedTimer.log, ["9999-01-01"], ["a"]) === 0, "Aggregate logged time by local date and domain");
console.log("Validated study timer elapsed calculation, cap, save, restore and weekly aggregation");



check(CMA_STUDY_UNIT_CASES.length === 37, "Expected 20 Part 1 and 15 Part 2 linked cases + 2 IMA 2020 sample essays");
check(
  new Set(CMA_STUDY_UNIT_CASES.map((item) => item.studyUnit)).size === 35,
  "Expected a linked case for every guided unit",
);
for (const item of CMA_STUDY_UNIT_CASES) {
  check(
    item.title.ar &&
      item.title.en &&
      item.scenario.ar &&
      item.scenario.en &&
      item.tasks.length >= 3,
    `Incomplete Unit ${item.studyUnit} case`,
  );
  check(
    item.tasks.every(
      (task) => task.prompt.ar && task.prompt.en && task.solution.ar && task.solution.en,
    ),
    `Missing case solution for Unit ${item.studyUnit}`,
  );
}
console.log(
  `CMA content valid: ${CMA_TOPICS.length} sections, ${Object.keys(CMA_TOPIC_GUIDES).length} guides, ${CMA_LOCAL_QUESTIONS.length} MCQs (872 bilingual originals + 80 English original Part 2 + 369 ICMA 2024 Part 2 + 2,443 English Part 1 source + 19 IMA 2020 samples), ${CMA_STUDY_UNIT_CASES.length} linked cases`,
);
