import { useEffect, useRef, useState } from "react";
import { CMA_PRACTICE_CASES, type CaseTask } from "@/data/cma-interactive-cases";
import { gradeCase, gradeCaseTask, readCaseArray } from "@/lib/cma-case-practice.shared";
import { CASE_STORAGE_KEY, caseRevision, readCaseState, finishCaseState, validCaseDraft, type CaseState } from "@/lib/cma-case-session.shared";
import { CMA_DOMAINS, type CmaPart } from "@/data/cma-topics";

const button = "min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold text-[#604831] focus-visible:outline-2 focus-visible:outline-[#A88765]";
export function correctLabel(task: CaseTask, lang: "ar" | "en") {
  if (task.kind === "number") return <bdi>{task.correct} {task.unit[lang]}</bdi>;
  if (task.kind === "choice") return task.choices[task.correct][lang];
  if (task.kind === "multiple") return task.correct.map(i => task.choices[i][lang]).join(" · ");
  if (task.kind === "match") return <ul>{task.rows.map((row,i) => <li key={i}>{row[lang]} — {task.choices[task.correct[i]][lang]}</li>)}</ul>;
  return <ul>{task.rows.map((row,i) => <li key={i}>{row.label[lang]}: <bdi>{row.correct} {row.unit[lang]}</bdi></li>)}</ul>;
}
export function StructuredResponse({ task, value, lang, disabled, onChange, promptPrefix = "case-prompt-" }: { task: Extract<CaseTask, { kind: "multiple" | "match" | "table" }>; value: string; lang: "ar" | "en"; disabled: boolean; onChange: (value: string) => void; promptPrefix?: string }) {
  const ar = lang === "ar";
  const values = readCaseArray(value);
  if (task.kind === "multiple") return <div className="mt-2 grid gap-2" role="group" aria-labelledby={promptPrefix + task.id}>
    {task.choices.map((choice,i) => <label key={i} className="flex min-h-11 items-center gap-2 rounded-lg border border-[#A88765]/40 p-2">
      <input type="checkbox" data-case-multiple={i} disabled={disabled} checked={values.includes(i)} onChange={event => onChange(JSON.stringify(event.target.checked ? [...values,i] : values.filter(v => v !== i)))} className="size-4 shrink-0 accent-[#76543F]" />
      <span>{choice[lang]}</span>
    </label>)}
    <p className="text-xs">{ar ? "تُحتسب نقطة واحدة عند اختيار جميع الإجابات الصحيحة فقط." : "One point requires exactly the correct selections."}</p>
  </div>;
  if (task.kind === "match") return <div className="mt-2 grid gap-2">
    {task.rows.map((row,i) => <label key={i} className="block rounded-lg border border-[#A88765]/25 p-2">
      <span>{row[lang]}</span>
      <select data-case-match={i} disabled={disabled} value={typeof values[i] === "number" && Number(values[i]) >= 0 ? String(values[i]) : ""} onChange={event => {
        const selected = event.target.value === "" ? null : Number(event.target.value);
        if (selected !== null && (!Number.isInteger(selected) || selected < 0 || selected >= task.choices.length || values.some((v,k) => k !== i && v === selected))) return;
        const next = task.rows.map((_,j) => j === i ? selected : (values[j] ?? null));
        onChange(JSON.stringify(next));
      }} className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2 text-sm">
        <option value="">{ar ? "اختر المطابقة" : "Choose a match"}</option>
        {task.choices.map((choice,j) => <option key={j} value={j} disabled={values.some((v,k) => k !== i && v === j)}>{choice[lang]}</option>)}
      </select>
    </label>)}
    <p className="text-xs">{ar ? "أكمل جميع المطابقات للحصول على نقطة واحدة." : "All matches must be correct for one point."}</p>
  </div>;
  return <div className="mt-2 overflow-x-auto"><table className="w-full border-collapse text-sm">
    <thead><tr><th scope="col" className="border border-[#A88765]/30 p-2 text-start">{ar ? "البند" : "Item"}</th><th scope="col" className="border border-[#A88765]/30 p-2 text-start">{ar ? "القيمة" : "Amount"}</th></tr></thead>
    <tbody>{task.rows.map((row,i) => <tr key={i}><th scope="row" className="border border-[#A88765]/30 p-2 text-start font-normal">{row.label[lang]} ({row.unit[lang]})</th><td className="border border-[#A88765]/30 p-2">
      <input data-case-table={i} aria-label={row.label[lang] + " (" + row.unit[lang] + ")"} type="text" inputMode="decimal" dir="ltr" maxLength={40} disabled={disabled} value={typeof values[i] === "string" ? values[i] as string : ""} onChange={event => onChange(JSON.stringify(task.rows.map((_,j) => j === i ? event.target.value : typeof values[j] === "string" ? values[j] : "")))} className="min-h-11 w-full min-w-[75px] rounded border border-[#A88765]/40 p-2" />
    </td></tr>)}</tbody>
  </table><p className="mt-1 text-xs">{ar ? "أكمل جميع الخانات الرقمية؛ نقطة واحدة للجدول كاملًا." : "Complete every numeric cell; one point for the full table."}</p></div>;
}

export function CmaCasePractice({ lang }: { lang: "ar" | "en" }) {
  const ar = lang === "ar";
  const [part, setPart] = useState<CmaPart>("part-1");
  const [state, setState] = useState<CaseState>({ session: null, history: [] });
  const stateRef = useRef<CaseState>({ session: null, history: [] });
  const [ready, setReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const save = (next: CaseState) => {
    stateRef.current = next;
    setState(next);
    try { window.localStorage.setItem(CASE_STORAGE_KEY, JSON.stringify(next)); setStorageAvailable(true); }
    catch { setStorageAvailable(false); }
  };
  useEffect(() => {
    try {
      const restored = readCaseState(window.localStorage.getItem(CASE_STORAGE_KEY), CMA_PRACTICE_CASES);
      stateRef.current = restored;
      setState(restored);
      const item = CMA_PRACTICE_CASES.find(c => c.id === restored.session?.caseId);
      if (item) setPart(item.part);
    } catch { setStorageAvailable(false); }
    setReady(true);
  }, []);
  const cases = CMA_PRACTICE_CASES.filter(item => item.part === part);
  const current = cases.find(item => item.id === state.session?.caseId);
  const answers = state.session?.answers ?? {};
  const submitted = state.session?.submittedAt != null;
  const result = current ? gradeCase(current.tasks, answers) : null;
  const reset = () => save({ ...stateRef.current, session: null });
  const setAnswer = (task: CaseTask, value: string) => {
    const previous = stateRef.current;
    if (!previous.session || previous.session.submittedAt !== null || !current || previous.session.caseId !== current.id || !validCaseDraft(task, value)) return;
    save({ ...previous, session: { ...previous.session, answers: { ...previous.session.answers, [task.id]: value } } });
  };
  return <details data-cma-case-practice dir={ar ? "rtl" : "ltr"} className="mt-7 rounded-3xl border border-[#A88765]/30 bg-[#F5F1EB] p-5 text-[#40382F] sm:p-6">
    <summary className="cursor-pointer font-bold text-[#76543F]">{ar ? "تدريب الحالات التطبيقية التفاعلي" : "Interactive case-based practice"}</summary>
    <p className="mt-2 text-sm leading-7">{ar ? "حالات تدريبية مستقلة تشمل الاختيار الفردي والمتعدد والمطابقة والجداول والإجابات الرقمية، مع تصحيح بعد التسليم. لا تمثل محاكاة رسمية كاملة أو درجة CMA. تُحفظ الجلسة والإجابات على هذا المتصفح." : "Independent practice cases combine single and multiple selection, matching, tables and numeric responses with feedback after submission. Not a full official simulation or CMA scaled score. The session and answers are saved on this browser."}</p>
    {!storageAvailable && <p role="status" className="mt-2 text-xs text-red-800">{ar ? "تعذر الوصول إلى التخزين المحلي؛ قد لا تُستعاد التغييرات." : "Local storage is unavailable or unreadable; changes may not resume."}</p>}
    {!ready ? <p className="mt-3 text-sm">{ar ? "جارٍ استعادة الحالة…" : "Restoring case practice…"}</p> : !current ? <>
      <label className="mt-3 block text-sm font-bold">{ar ? "جزء الاختبار" : "Exam part"}
        <select value={part} onChange={event => { setPart(event.target.value as CmaPart); reset(); }} className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2"><option value="part-1">{ar ? "الجزء الأول" : "Part 1"}</option><option value="part-2">{ar ? "الجزء الثاني" : "Part 2"}</option></select>
      </label>
      <p data-case-domain-count={cases.length} className="mt-3 text-sm font-bold">{ar ? "تغطية المجالات" : "Domain coverage"}: {cases.length}/6</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">{cases.map(item => <button key={item.id} data-case-start={item.id} data-case-domain={item.domain} type="button" className={button + " bg-white text-start"} onClick={() => save({ ...stateRef.current, session: { caseId: item.id, revision: caseRevision(item), startedAt: Date.now(), submittedAt: null, answers: {} } })}><span className="block text-xs text-[#76543F]">{CMA_DOMAINS.find(domain => domain.id === item.domain)?.[lang]}</span><span className="mt-1 block">{item.title[lang]} · {item.tasks.length} {ar ? "مهام" : "tasks"}</span></button>)}</div>
    </> : <div data-case-id={current.id} className="mt-4 rounded-xl bg-white p-3 sm:p-4">
      <h4 className="font-bold">{current.title[lang]}</h4>
      <p className="mt-2 whitespace-pre-wrap text-sm leading-7">{current.scenario[lang]}</p>
      <p className="mt-3 text-xs font-bold" aria-live="polite">{ar ? "إجابات صالحة" : "Valid responses"}: {result?.answered}/{result?.total}</p>
      <div className="mt-3 space-y-3">{current.tasks.map((task,index) => {
        const value = answers[task.id] ?? "";
        const status = submitted ? gradeCaseTask(task, value) : null;
        const invalid = !submitted && task.kind === "number" && value.trim() !== "" && gradeCaseTask(task, value) === "unanswered";
        return <article key={task.id} data-case-task={task.id} className="rounded-lg border border-[#A88765]/25 p-3 text-sm leading-7">
          <p id={"case-prompt-" + task.id} className="font-bold">{index+1}. {task.prompt[lang]}</p>
          {task.kind === "number" ? <>
            <label className="block mt-2 text-xs">{task.unit[lang]}<input type="text" inputMode="decimal" data-case-number={task.id} aria-labelledby={"case-prompt-" + task.id} aria-invalid={invalid} value={value} disabled={submitted} maxLength={40} onChange={event => setAnswer(task, event.target.value)} dir="ltr" className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2 text-sm" /></label>
            <p className="mt-1 text-xs">{ar ? "استخدم الأرقام فقط، والنقطة العشرية أو العلامة ٫." : "Enter numbers only; use a decimal point or Arabic decimal mark."}</p>
            {invalid && <p className="text-xs text-red-800">{ar ? "صيغة رقمية غير صالحة." : "Invalid numeric format."}</p>}
          </> : task.kind === "choice" ? <div role="group" aria-labelledby={"case-prompt-" + task.id} className="mt-2 grid gap-2">{task.choices.map((choice,i) => <button key={i} type="button" data-case-choice={i} disabled={submitted} aria-pressed={value === String(i)} className={button + " text-start " + (value === String(i) ? "bg-[#E6D8CA]" : "")} onClick={() => setAnswer(task, String(i))}>{choice[lang]}</button>)}</div> : <StructuredResponse task={task} value={value} lang={lang} disabled={submitted} onChange={next => setAnswer(task, next)} />}
          {submitted && <div data-case-task-status={status} className="mt-3 rounded-lg bg-[#F5F1EB] p-3">
            <p className="font-bold">{status === "correct" ? (ar ? "صحيح" : "Correct") : status === "incorrect" ? (ar ? "غير صحيح" : "Incorrect") : (ar ? "غير مجاب / غير صالح" : "Unanswered / invalid")}</p>
            <div>{ar ? "الإجابة الصحيحة: " : "Correct answer: "}{correctLabel(task, lang)}</div>
            <p className="mt-1">{task.explanation[lang]}</p>
          </div>}
        </article>;
      })}</div>
      {!submitted ? <button type="button" className={button + " mt-3"} onClick={() => {
        if (result && result.answered !== result.total && !window.confirm(ar ? "توجد مهام دون إجابات صالحة. هل تريد التسليم؟" : "Some tasks have no valid response. Submit anyway?")) return;
        save(finishCaseState(stateRef.current, CMA_PRACTICE_CASES, Date.now()));
      }}>{ar ? "سلّم الحالة" : "Submit case"}</button> : <div data-case-result data-total={result?.total} data-correct={result?.correct} data-answered={result?.answered} className="mt-3 rounded-lg bg-[#F5F1EB] p-3">
        <p className="font-bold">{ar ? "نتيجة تدريب الحالة" : "Case practice result"}: {result?.correct}/{result?.total}</p>
        <p className="text-xs">{ar ? "لكل مهمة نقطة تدريبية واحدة؛ لا تُدمج مع درجات الاختبار التجريبي." : "One practice point per task; separate from mock-exam scores."}</p>
        <button type="button" className={button + " mt-2"} onClick={reset}>{ar ? "حالة جديدة" : "New case"}</button>
      </div>}
    </div>}
    {ready && <details data-case-history className="mt-4 rounded-xl border border-[#A88765]/25 bg-white p-3">
      <summary className="cursor-pointer text-sm font-bold">{ar ? "سجل نتائج الحالات" : "Case practice history"} ({state.history.length})</summary>
      <p className="mt-2 text-xs leading-6">{ar ? "آخر 30 حالة مسلّمة؛ نتائج محفوظة وقت التسليم وليست درجات رسمية." : "Last 30 submitted cases; scores reflect submission time and are not official grades."}</p>
      {!state.history.length ? <p className="mt-2 text-sm">{ar ? "لا توجد نتائج سابقة." : "No submitted cases yet."}</p> : <div className="mt-2 space-y-2">{state.history.map((row,i) => <article key={row.startedAt + "-" + i} data-case-history-row={row.caseId} data-correct={row.correct} data-total={row.total} className="rounded-lg bg-[#F5F1EB] p-3 text-sm">
        <p className="font-bold">{CMA_PRACTICE_CASES.find(item => item.id === row.caseId)?.title[lang]} · <bdi>{row.correct}/{row.total}</bdi></p>
        <time dateTime={new Date(row.submittedAt).toISOString()} className="text-xs">{new Date(row.submittedAt).toLocaleString(ar ? "ar-SA" : "en-US")}</time>
      </article>)}</div>}
    </details>}
  </details>;
}
