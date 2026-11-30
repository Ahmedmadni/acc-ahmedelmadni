import fs from "node:fs";
import { webcrypto } from "node:crypto";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import ts from "typescript";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/lib");
function load(name) {
  const module = { exports: {} };
  const filename = path.join(root, name + ".ts");
  const code = ts.transpileModule(fs.readFileSync(filename, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(code, { module, exports: module.exports, TextEncoder, TextDecoder, crypto:webcrypto, btoa, atob, require: specifier => {
    if (specifier === "./cma-progress-backup.shared") return load("cma-progress-backup.shared");
    if (specifier === "./cma-source-review.shared") return load("cma-source-review.shared");
    throw new Error("Unexpected dependency: " + specifier);
  } }, { filename });
  return module.exports;
}
const { readMockState, finishMockState, expireMockState, MOCK_MS_PER_QUESTION, MOCK_HISTORY_LIMIT } = load("cma-mock-session.shared");
const questions = Array.from({length: 20}, (_, i) => ({ id: "q" + i, topicId: "t", answerIndex: 1, choices: { en: ["A","B"] } }));
const topics = new Map([["t", "a"]]);
const domains = [{ id: "a", part: "part-1", weight: 100 }];
const startedAt = 1000;
const session = { part: "part-1", ids: questions.map(q => q.id), startedAt, deadline: startedAt + 20 * MOCK_MS_PER_QUESTION, answers: { q0: 1, q1: 0 }, flags: ["q2"], index: 2, finishedAt: null };
const state = { session, history: [] };
const restore = value => readMockState(JSON.stringify(value), questions, topics, domains);
const restored = restore(state);
assert.equal(restored.session.index, 2);
assert.equal(restored.session.deadline, session.deadline);
assert.equal(restored.session.flags[0], "q2");
assert.equal(restored.session.answers.q0, 1);
for (const changed of [
  { ids: [...session.ids.slice(0,19), "q0"] },
  { ids: [...session.ids.slice(0,19), "missing"] },
  { answers: { q0: 99 } },
  { answers: { unknown: 1 } },
  { flags: ["unknown"] },
  { deadline: session.deadline + 1000 },
  { part: "part-2" },
  { index: 20 },
]) assert.equal(restore({ ...state, session: { ...session, ...changed } }).session, null);
assert.equal(readMockState(JSON.stringify(state), questions.map((q,i) => i ? q : { ...q, sourceLayoutReview: true }), topics, domains).session, null);
assert.equal(expireMockState(restored, questions, topics, session.deadline - 1), restored);
const expired = expireMockState(restored, questions, topics, session.deadline + 5000);
assert.equal(expired.session.finishedAt, session.deadline);
assert.equal(expired.history.length, 1);
assert.equal(expired.history[0].answered, 2);
assert.equal(expired.history[0].correct, 1);
assert.equal(expired.history[0].total, 20);
assert.equal(expired.history[0].domains[0].correct, 1);
assert.equal(finishMockState(expired, questions, topics, session.deadline + 6000), expired);
assert.equal(restore(expired).history.length, 1);
assert.equal(restore({ ...expired, history: [{ ...expired.history[0], correct: 3 }] }).history.length, 0);
assert.equal(finishMockState({ ...restored, history: Array(MOCK_HISTORY_LIMIT).fill(expired.history[0]) }, questions, topics, startedAt + 1).history.length, MOCK_HISTORY_LIMIT);
console.log("Validated mock session restoration, original deadline, invalid/held questions, expiry, one-time result and history bounds");

const {makeBackup,parseBackup,restoreBackup,equalBackupValue,previewRestore,inspectProgress,MAX_BACKUP_BYTES}=load("cma-progress-backup.shared");
const data=new Map([["cma-test-a",'{"count":1}'],["cma-test-b",'{"count":2}'],["unrelated-secret","not exported"]]);
function memory(map,failKey){
  return {get length(){return map.size;},key:i=>[...map.keys()][i]??null,getItem:k=>map.get(k)??null,
    setItem(k,v){if(k===failKey)throw Error("quota");map.set(k,v);},removeItem:k=>map.delete(k)};
}
const allowed=k=>["cma-test-a","cma-test-b"].includes(k);
const validate=(k,v)=>!!v&&Number.isInteger(v.count)&&v.count>=0&&Object.keys(v).length===1;
const backup=makeBackup(memory(data),allowed,validate,1000);
assert.equal(backup.entries.length,2);
assert.ok(!JSON.stringify(backup).includes("unrelated-secret"));
assert.equal(parseBackup(JSON.stringify(backup),allowed,validate).createdAt,1000);
assert.ok(equalBackupValue({b:[1,2],a:3},{a:3,b:[1,2]}));
assert.ok(!equalBackupValue({a:1},{a:"1"}));
for(const bad of [
  {...backup,version:2},
  {...backup,entries:[...backup.entries,backup.entries[0]]},
  {...backup,entries:[{key:"unrelated-secret",value:{count:3}}]},
  {...backup,entries:[{key:"__proto__",value:{count:3}}]},
  {...backup,entries:[{key:"cma-test-a",value:{count:-1}}]},
  {...backup,entries:[{key:"cma-test-a",value:{count:1,extra:true}}]},
])assert.throws(()=>parseBackup(JSON.stringify(bad),allowed,validate));
assert.throws(()=>parseBackup(" ".repeat(MAX_BACKUP_BYTES+1),allowed,validate));
assert.throws(()=>makeBackup(memory(new Map([["cma-test-a",'{"count":-1}']])),allowed,validate,1000));
const dest=new Map([["cma-test-a",'{"count":10}'],["cma-test-b",'{"count":20}'],["unrelated-secret","keep"]]);
assert.equal(restoreBackup(memory(dest),{...backup,entries:[backup.entries[0]]}).ok,true);
assert.equal(dest.get("cma-test-a"),'{"count":1}');
assert.equal(dest.get("cma-test-b"),'{"count":20}');
assert.equal(dest.get("unrelated-secret"),"keep");
dest.set("cma-test-a",'{"count":10}');
const failed=restoreBackup(memory(dest,"cma-test-b"),backup);
assert.equal(failed.ok,false);
assert.equal(failed.rollbackFailed,false);
assert.equal(dest.get("cma-test-a"),'{"count":10}');
assert.equal(dest.get("cma-test-b"),'{"count":20}');
const emptyDest=new Map();
assert.equal(restoreBackup(memory(emptyDest,"cma-test-b"),backup).ok,false);
assert.equal(emptyDest.size,0);
console.log("Validated backup version, allowlist, size, duplicate rejection, scoped restore and rollback");

const local=new Map([["cma-test-a",'{"count":1}'],["cma-test-b",'{"count":9}'],["unrelated-secret","keep"]]);
const diff=previewRestore(memory(local),backup);
assert.equal(diff[0].status,"unchanged");
assert.equal(diff[1].status,"replace");
assert.equal(previewRestore(memory(new Map()),backup)[0].status,"new");
local.set("cma-test-b",'{"count":10}');
const conflict=restoreBackup(memory(local),backup,diff);
assert.equal(conflict.conflict,true);
assert.equal(conflict.ok,false);
assert.equal(local.get("cma-test-b"),'{"count":10}');
assert.equal(restoreBackup(memory(local),backup,previewRestore(memory(local),backup)).ok,true);
assert.equal(local.get("cma-test-b"),'{"count":2}');
local.set("cma-test-b","invalid JSON");
const inventory=inspectProgress(memory(local),allowed,validate);
assert.equal(inventory.length,2);
assert.equal(inventory[0].valid,true);
assert.equal(inventory[1].valid,false);
assert.equal(inventory[1].bytes,12);
assert.ok(inventory.every(row=>!Object.hasOwn(row,"raw")));
console.log("Validated inventory scope, preview statuses and refusal to overwrite changed records");

const {encryptBackup,decryptBackup,isEncryptedBackup,validBackupPassword,BACKUP_KDF_ITERATIONS,MAX_ENCRYPTED_BYTES}=load("cma-backup-crypto.shared");
const password="عبارة مرور قوية طويلة 2026";
const plain=JSON.stringify(backup);
assert.equal(validBackupPassword("short"),false);
assert.equal(validBackupPassword(password),true);
assert.equal(isEncryptedBackup(plain),false);
const encrypted=await encryptBackup(plain,password);
const again=await encryptBackup(plain,password);
const env=JSON.parse(encrypted),env2=JSON.parse(again);
assert.equal(env.iterations,BACKUP_KDF_ITERATIONS);
assert.notEqual(env.salt,env2.salt);
assert.notEqual(env.iv,env2.iv);
assert.notEqual(env.ciphertext,env2.ciphertext);
assert.ok(!encrypted.includes("cma-test-a"));
assert.ok(isEncryptedBackup(encrypted));
assert.equal(await decryptBackup(encrypted,password),plain);
await assert.rejects(decryptBackup(encrypted,"different password 2026"));
const changed=env.ciphertext.replace(/^./,s=>s==="A"?"B":"A");
await assert.rejects(decryptBackup(JSON.stringify({...env,ciphertext:changed}),password));
await assert.rejects(decryptBackup(JSON.stringify({...env,iterations:999999999}),password));
await assert.rejects(decryptBackup(JSON.stringify({...env,version:2}),password));
await assert.rejects(decryptBackup(" ".repeat(MAX_ENCRYPTED_BYTES+1),password));
await assert.rejects(encryptBackup(plain,"short"));
const large="x".repeat(MAX_BACKUP_BYTES);
assert.equal(await decryptBackup(await encryptBackup(large,password),password),large);
console.log("Validated authenticated encrypted backup, random salt and IV, Arabic passphrases, bounded KDF and large payload");
