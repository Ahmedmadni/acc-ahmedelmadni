import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import ts from "typescript";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../src/lib");
const cache=new Map();
function load(name){
  if(cache.has(name))return cache.get(name).exports;
  const module={exports:{}};
  cache.set(name,module);
  const file=path.join(root,name+".ts");
  const code=ts.transpileModule(fs.readFileSync(file,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  vm.runInNewContext(code,{module,exports:module.exports,require:specifier=>{
    if(["./cma-study-priority.shared","./cma-study-timer.shared"].includes(specifier))return load(specifier.slice(2));
    throw Error("Unexpected dependency: "+specifier);
  }},{filename:file});
  return module.exports;
}
const {reportWeeks,createWeeklyReports,compareWeeklyReports}=load("cma-weekly-report.shared");
const now=new Date(2026,10,30,12);
const weeks=reportWeeks(now);
assert.equal(weeks.length,12);
assert.equal(weeks[0][0],"2026-11-29");
assert.equal(weeks[0][6],"2026-12-05");
assert.equal(weeks[1][0],"2026-11-22");
assert.equal(reportWeeks(new Date(2027,0,1,12),1)[0][0],"2026-12-27");
assert.equal(reportWeeks(now,0).length,0);
const plan=(dates,complete)=>JSON.stringify(dates.map((date,i)=>({date,tasks:i===0?[{id:"a",weight:20,priority:5,action:"review-exam-errors",minutes:60,done:complete}]:[]})));
const stored=new Map([
  ["cma-weekly-plan-v1:part-1:"+weeks[0][0],plan(weeks[0],false)],
  ["cma-weekly-plan-v1:part-1:"+weeks[1][0],plan(weeks[1],true)],
  ["cma-weekly-plan-v1:part-1:"+weeks[2][0],plan(weeks[2],false)],
  ["cma-weekly-plan-v1:part-1:"+weeks[3][0],"malformed"],
  ["cma-weekly-plan-v1:part-2:"+weeks[0][0],plan(weeks[0],true)],
]);
const log=[{domain:"a",date:weeks[1][0],durationMs:3600000},{domain:"a",date:weeks[2][0],durationMs:1800000},{domain:"b",date:weeks[1][0],durationMs:900000}];
const exam=(part,date,correct,caseCorrect,caseTotal)=>({part,finishedAt:new Date(date+"T12:00:00").getTime(),mcq:{correct,total:100},cases:[{correct:caseCorrect,total:caseTotal}]});
const history=[exam("part-1",weeks[1][0],80,8,10),exam("part-1",weeks[1][6],60,2,5),exam("part-1",weeks[2][0],50,2,10),exam("part-2",weeks[1][0],100,10,10)];
const rows=createWeeklyReports(now,"part-1",["a"],key=>stored.get(key)??null,log,history);
assert.equal(rows[0].current,true);
assert.equal(rows[0].completed,0);
assert.equal(rows[1].completed,60);
assert.equal(rows[1].planned,60);
assert.equal(rows[1].loggedMs,3600000);
assert.equal(rows[1].attempts,2);
assert.equal(rows[1].mcqCorrect,140);
assert.equal(rows[1].caseCorrect,10);
assert.equal(rows[1].caseTotal,15);
assert.equal(rows[3].planStatus,"unavailable");
assert.equal(rows[3].planned,null);
assert.equal(rows[4].planStatus,"missing");
assert.equal(rows[4].completed,null);
const compare=compareWeeklyReports(rows);
assert.equal(compare.completionChange,100);
assert.equal(compare.loggedChange,1800000);
assert.equal(compare.mcqChange,20);
assert.ok(Math.abs(compare.caseChange-(100*10/15-20))<1e-8);
const unavailable=createWeeklyReports(now,"part-1",["a"],()=>{throw Error("storage");},null,[]);
assert.equal(unavailable[0].planStatus,"unavailable");
assert.equal(unavailable[0].loggedMs,null);
assert.equal(compareWeeklyReports(unavailable).completionChange,null);
assert.equal(compareWeeklyReports(unavailable).mcqChange,null);
const rest=createWeeklyReports(now,"part-1",["a"],key=>key.endsWith(weeks[1][0])?JSON.stringify(weeks[1].map(date=>({date,tasks:[]}))):null,[],[]);
assert.equal(rest[1].planStatus,"saved");
assert.equal(rest[1].planned,0);
assert.equal(compareWeeklyReports(rest).completionChange,null);
console.log("Validated twelve local calendar weeks, saved plans, part isolation, missing data, weighted case scores and completed-week comparison");

const {weeklyTrendPoints,printableWeeklyReport}=load("cma-weekly-report.shared");
const trend=weeklyTrendPoints(rows);
assert.equal(trend.length,12);
assert.equal(trend[0].start,weeks[11][0]);
assert.equal(trend.at(-1).current,true);
assert.equal(trend.at(-1).completion,0);
assert.equal(trend.at(-2).completion,100);
assert.equal(trend.at(-2).mcq,70);
assert.equal(trend.at(-2).loggedMinutes,60);
assert.equal(trend[0].completion,null);
assert.equal(trend[0].mcq,null);
const html=printableWeeklyReport(rows,"part-1","en",now);
assert.ok(html.includes('lang="en" dir="ltr"'));
assert.ok(html.includes("140/200 (70.0%)"));
assert.ok(html.includes("No saved plan"));
assert.ok(html.includes("Unavailable"));
assert.equal((html.match(/<tbody>/g)||[]).length,1);
assert.equal((html.match(/<tr>/g)||[]).length,13);
assert.ok(printableWeeklyReport(rows,"part-2","ar",now).includes('lang="ar" dir="rtl"'));
assert.ok(!printableWeeklyReport([{...rows[0],start:"<script>alert(1)</script>"}],"part-1","en",now).includes("<script>"));
console.log("Validated chronological charts, missing and zero values, printable bilingual report and HTML escaping");
