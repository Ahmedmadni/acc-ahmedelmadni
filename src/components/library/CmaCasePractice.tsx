import { useState } from "react";
import { CMA_PRACTICE_CASES } from "@/data/cma-interactive-cases";
import { gradeCase, gradeCaseTask } from "@/lib/cma-case-practice.shared";
import { CMA_DOMAINS, type CmaPart } from "@/data/cma-topics";

const button = "min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold text-[#604831] focus-visible:outline-2 focus-visible:outline-[#A88765]";
export function CmaCasePractice({ lang }: { lang: "ar" | "en" }) {
  const ar = lang === "ar";
  const [part, setPart] = useState<CmaPart>("part-1");
  const [caseId, setCaseId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const cases = CMA_PRACTICE_CASES.filter(item => item.part === part);
  const current = cases.find(item => item.id === caseId);
  const result = current ? gradeCase(current.tasks, answers) : null;
  const reset = () => { setCaseId(null); setAnswers({}); setSubmitted(false); };
  return <details data-cma-case-practice dir={ar ? "rtl" : "ltr"} className="mt-7 rounded-3xl border border-[#A88765]/30 bg-[#F5F1EB] p-5 text-[#40382F] sm:p-6">
    <summary className="cursor-pointer font-bold text-[#76543F]">{ar ? "تدريب الحالات التطبيقية التفاعلي" : "Interactive case-based practice"}</summary>
    <p className="mt-2 text-sm leading-7">{ar ? "حالات تدريبية مستقلة تجمع الاختيار من متعدد والإجابات الرقمية، مع تصحيح بعد التسليم. لا تمثل محاكاة رسمية كاملة أو درجة CMA. لا تُحفظ جلسة الحالة عند إعادة تحميل الصفحة." : "Independent practice cases combine multiple-choice and numeric responses with feedback after submission. Not a full official simulation or CMA scaled score. Reloading clears the case session."}</p>
    {!current ? <>
      <label className="mt-3 block text-sm font-bold">{ar ? "جزء الاختبار" : "Exam part"}
        <select value={part} onChange={event => { setPart(event.target.value as CmaPart); reset(); }} className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2"><option value="part-1">{ar ? "الجزء الأول" : "Part 1"}</option><option value="part-2">{ar ? "الجزء الثاني" : "Part 2"}</option></select>
      </label>
      <p data-case-domain-count={cases.length} className="mt-3 text-sm font-bold">{ar ? "تغطية المجالات" : "Domain coverage"}: {cases.length}/6</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">{cases.map(item => <button key={item.id} data-case-start={item.id} data-case-domain={item.domain} type="button" className={button + " bg-white text-start"} onClick={() => { reset(); setCaseId(item.id); }}><span className="block text-xs text-[#76543F]">{CMA_DOMAINS.find(domain => domain.id === item.domain)?.[lang]}</span><span className="mt-1 block">{item.title[lang]} · {item.tasks.length} {ar ? "مهام" : "tasks"}</span></button>)}</div>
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
            <label className="block mt-2 text-xs">{task.unit[lang]}<input type="text" inputMode="decimal" data-case-number={task.id} aria-labelledby={"case-prompt-" + task.id} aria-invalid={invalid} value={value} disabled={submitted} maxLength={40} onChange={event => setAnswers(previous => ({ ...previous, [task.id]: event.target.value }))} dir="ltr" className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2 text-sm" /></label>
            <p className="mt-1 text-xs">{ar ? "استخدم الأرقام فقط، والنقطة العشرية أو العلامة ٫." : "Enter numbers only; use a decimal point or Arabic decimal mark."}</p>
            {invalid && <p className="text-xs text-red-800">{ar ? "صيغة رقمية غير صالحة." : "Invalid numeric format."}</p>}
          </> : <div role="group" aria-labelledby={"case-prompt-" + task.id} className="mt-2 grid gap-2">{task.choices.map((choice,i) => <button key={i} type="button" data-case-choice={i} disabled={submitted} aria-pressed={value === String(i)} className={button + " text-start " + (value === String(i) ? "bg-[#E6D8CA]" : "")} onClick={() => setAnswers(previous => ({ ...previous, [task.id]: String(i) }))}>{choice[lang]}</button>)}</div>}
          {submitted && <div data-case-task-status={status} className="mt-3 rounded-lg bg-[#F5F1EB] p-3">
            <p className="font-bold">{status === "correct" ? (ar ? "صحيح" : "Correct") : status === "incorrect" ? (ar ? "غير صحيح" : "Incorrect") : (ar ? "غير مجاب / غير صالح" : "Unanswered / invalid")}</p>
            <p>{ar ? "الإجابة الصحيحة: " : "Correct answer: "}{task.kind === "number" ? <bdi>{task.correct} {task.unit[lang]}</bdi> : task.choices[task.correct][lang]}</p>
            <p className="mt-1">{task.explanation[lang]}</p>
          </div>}
        </article>;
      })}</div>
      {!submitted ? <button type="button" className={button + " mt-3"} onClick={() => {
        if (result && result.answered !== result.total && !window.confirm(ar ? "توجد مهام دون إجابات صالحة. هل تريد التسليم؟" : "Some tasks have no valid response. Submit anyway?")) return;
        setSubmitted(true);
      }}>{ar ? "سلّم الحالة" : "Submit case"}</button> : <div data-case-result data-total={result?.total} data-correct={result?.correct} data-answered={result?.answered} className="mt-3 rounded-lg bg-[#F5F1EB] p-3">
        <p className="font-bold">{ar ? "نتيجة تدريب الحالة" : "Case practice result"}: {result?.correct}/{result?.total}</p>
        <p className="text-xs">{ar ? "لكل مهمة نقطة تدريبية واحدة؛ لا تُدمج مع درجات الاختبار التجريبي." : "One practice point per task; separate from mock-exam scores."}</p>
        <button type="button" className={button + " mt-2"} onClick={reset}>{ar ? "حالة جديدة" : "New case"}</button>
      </div>}
    </div>}
  </details>;
}
