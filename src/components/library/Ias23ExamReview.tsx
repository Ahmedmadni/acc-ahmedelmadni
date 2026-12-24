import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ClipboardList, GitBranch, ListChecks, TriangleAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { ias23ExamContent } from "./ias23-exam-content";
import { DipIfrWrittenPractice } from "./DipIfrWrittenPractice";
import { ias23WrittenPractice } from "./ias23-written-practice";
import { ias23GeneralWrittenPractice } from "./ias23-general-written-practice";

type Lang = "ar" | "en";
const panel = "min-w-0 rounded-xl border border-[#A88765]/40 bg-[#FCFBF9] text-[#1C1B19]";

function StudyPanel({ title, Icon, children }: { title: string; Icon: LucideIcon; children: ReactNode }) {
  return <section className={panel}>
    <h3 className="flex min-w-0 items-center gap-2 rounded-t-xl bg-[#1C1B19] px-4 py-3 font-bold text-[#F5F1EB]">
      <Icon aria-hidden="true" className="size-5 shrink-0 text-[#d6b38f]" />{title}
    </h3>
    <div className="min-w-0 px-4 py-3 text-sm leading-7 [overflow-wrap:anywhere]">{children}</div>
  </section>;
}

function StudyTable({ labels, rows }: { labels: string[]; rows: string[][] }) {
  return <table className="w-full table-fixed border-collapse text-sm [overflow-wrap:anywhere]">
    <thead className="bg-[#F5F1EB]"><tr>
      {labels.map(label => <th key={label} scope="col" className="px-1 py-2 text-start sm:px-2">{label}</th>)}
    </tr></thead>
    <tbody>{rows.map(([title, ...cells]) => <tr key={title} className="border-t border-[#A88765]/35 align-top">
      <th scope="row" className="px-1 py-2 text-start font-semibold sm:px-2">{title}</th>
      {cells.map((cell, index) => <td key={index} className="px-1 py-2 sm:px-2">{cell}</td>)}
    </tr>)}</tbody>
  </table>;
}

function Question({ question, index, lang }: {
  question: (typeof ias23ExamContent)[Lang]["questions"][number]; index: number; lang: Lang;
}) {
  const ar = lang === "ar";
  const [choice, setChoice] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const group = `ias23-mcq-${index}`;
  return <fieldset data-ias23-mcq className="min-w-0 rounded-xl border border-[#A88765]/45 bg-white p-3">
    <legend className="max-w-full px-1 text-sm font-bold [overflow-wrap:anywhere]">
      <bdi>{index + 1}.</bdi>{" "}{question.prompt}
    </legend>
    <div className="space-y-1">
      {question.options.map((option, i) => <label key={i}
        className="flex min-h-11 min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-[#A88765]/35 px-2 py-1.5 hover:bg-[#F5F1EB] focus-within:border-[#634932]">
        <input type="radio" name={group} value={i} checked={choice === i} onChange={() => { setChoice(i); setSubmitted(false); }}
          className="size-4 shrink-0 accent-[#634932]" />
        <span className="min-w-0 [overflow-wrap:anywhere]">{option}</span>
      </label>)}
    </div>
    <button type="button" onClick={() => setSubmitted(true)} disabled={choice === null || submitted}
      className="mt-2 min-h-11 rounded-lg bg-[#634932] px-3 py-2 font-bold text-white disabled:cursor-not-allowed disabled:bg-[#E8E0D8] disabled:text-[#514940]">
      {ar ? "تحقّق من الإجابة" : "Check answer"}
    </button>
    <div role="status" aria-atomic="true" data-ias23-mcq-feedback>
      {submitted && <div className="mt-2 rounded-lg border border-[#A88765]/45 bg-[#F5F1EB] p-3">
        <p className="font-bold">{choice === question.answer ? (ar ? "إجابة صحيحة" : "Correct") : (ar ? "ليست الإجابة الصحيحة" : "Not quite")}</p>
        <p><strong>{ar ? "الإجابة:" : "Answer:"}</strong>{" "}{question.options[question.answer]}</p>
        <p>{question.why}</p>
        <p className="text-xs font-semibold"><bdi>{question.reference}</bdi></p>
      </div>}
    </div>
  </fieldset>;
}

export function Ias23ExamReview({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const content = ias23ExamContent[lang];
  return <section id="ias23-exam-review" tabIndex={-1} data-ias23-exam-review
    aria-labelledby="ias23-exam-review-title" className="min-w-0 scroll-mt-28 space-y-4">
    <header className="rounded-2xl border border-[#A88765]/40 bg-[#1C1B19] p-4 text-[#F5F1EB] sm:p-5">
      <p className="text-sm font-bold text-[#d6b38f]"><bdi>IAS 23</bdi>{" · "}{ar ? "ورقة مراجعة امتحانية" : "Exam review sheet"}</p>
      <h2 id="ias23-exam-review-title" className="mt-1 font-display text-2xl font-bold">{content.title}</h2>
      <p className="mt-2 text-sm leading-7 text-[#D8D1C8]">{content.intro}</p>
    </header>
    <div className="grid min-w-0 items-start gap-3 lg:grid-cols-2">
      <StudyPanel title={ar ? "هيكل الإجابة في ستة أجزاء" : "Six-part answer structure"} Icon={ListChecks}>
        <ol className="list-decimal space-y-2 ps-5">{content.answerSteps.map(step => <li key={step}>{step}</li>)}
          <li>{ar ? "EXPLAIN: اربط كل نتيجة بقاعدة وفقرة، ثم طبّقها على وقائع السؤال واختم بالأثر." : "EXPLAIN: link each result to a rule and paragraph, apply it to the facts, then conclude with the impact."}</li>
        </ol>
      </StudyPanel>
      <StudyPanel title={ar ? "خطة وقت قابلة للتعديل" : "Adjustable time plan"} Icon={ClipboardList}>
        <p><bdi>1.8</bdi> {ar ? "دقيقة لكل درجة؛ تقسيم تدريبي لا قاعدة رسمية." : "minutes per mark; a study target, not an official rule."}</p>
        <dl data-ias23-exam-time className="mt-2 space-y-1">{[[20,ar?"قراءة وتخطيط":"Read and plan",9],[70,ar?"كتابة":"Write",31.5],[10,ar?"مراجعة":"Review",4.5]].map(([share,label,time])=><div key={share} className="flex flex-wrap justify-between gap-2"><dt>{label} <bdi>{share}%</bdi></dt><dd><bdi>{time}</bdi> {ar?"دقيقة":"min"}</dd></div>)}</dl>
        <p className="mt-2 text-xs">{ar?"إجمالي 45 دقيقة لسؤال من 25 درجة.":"45 minutes for a 25-mark question."}</p>
      </StudyPanel>
    </div>
    <nav data-ias23-exam-keywords aria-label={ar?"كلمات يبحث عنها المصحح":"Examiner keywords"} className="rounded-xl border border-[#A88765]/45 bg-[#FCFBF9] p-3">
      <h3 className="font-bold">{ar?"كلمات يبحث عنها المصحح":"Examiner keywords"}</h3>
      <ul className="mt-2 flex flex-wrap gap-2">{[["الأصل المؤهل","Qualifying asset"],["فترة زمنية جوهرية","Substantial period of time"],["معدل الرسملة","Capitalisation rate"],["تكاليف يمكن إسنادها مباشرةً","Directly attributable costs"]].map(([a,e])=><li key={e}><Link to="/library/glossary" search={{standard:"ias-23",q:e}} className="inline-flex min-h-11 items-center rounded-lg border border-[#A88765]/45 px-3 font-bold text-[#634932] no-underline hover:bg-[#EADAC9] focus-visible:outline focus-visible:outline-2">↗ {ar?a:e}</Link></li>)}</ul>
    </nav>
    <DipIfrWrittenPractice id="ias23-written-exam" lang={lang} content={ias23WrittenPractice[lang]} workingFirst />
    <DipIfrWrittenPractice id="ias23-written-general" lang={lang} content={ias23GeneralWrittenPractice[lang]} workingFirst />
    <StudyPanel title={ar ? "خريطة أنماط المسائل" : "Exam pattern map"} Icon={GitBranch}>
      <ol className="grid min-w-0 gap-2 lg:grid-cols-2">
        {content.patterns.map(pattern => <li key={pattern.pattern} className="rounded-lg border border-[#A88765]/40 p-3">
          <strong>{pattern.pattern}</strong>
          <p>{pattern.clue}</p>
          <p><strong>{ar ? "ابدأ بـ:" : "Start with:"}</strong>{" "}{pattern.approach}</p>
          <p className="text-xs font-semibold"><bdi>{pattern.ref}</bdi></p>
        </li>)}
      </ol>
    </StudyPanel>
    <div className="grid min-w-0 items-start gap-3 xl:grid-cols-2">
      <StudyPanel title={ar ? "المشكلة والعادة البديلة" : "Problems and replacement habits"} Icon={ListChecks}>
        <StudyTable labels={ar ? ["المشكلة", "العادة"] : ["Problem", "Habit"]}
          rows={content.habits.map(row => [row.problem, row.habit])} />
      </StudyPanel>
      <StudyPanel title={ar ? "الخطأ والأثر والتصحيح" : "Mistake, effect and correction"} Icon={TriangleAlert}>
        <StudyTable labels={ar ? ["الخطأ", "الأثر", "التصحيح"] : ["Mistake", "Effect", "Correction"]}
          rows={content.mistakes.map(row => [row.mistake, row.effect, row.correction])} />
      </StudyPanel>
    </div>
    <StudyPanel title={ar ? "١٠ أسئلة اختيار من متعدد" : "10 multiple-choice questions"} Icon={ClipboardList}>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
        {content.questions.map((question, index) => <Question key={`${lang}-${index}`} question={question} index={index} lang={lang} />)}
      </div>
      <nav aria-label={ar ? "مراجع التدريب" : "Practice references"} className="mt-3 flex flex-wrap gap-1">
        {([[content.source.standard, ar ? "المرجع الرسمي لمعيار IAS 23" : "Official IAS 23 reference"],
           [content.source.fx, ar ? "قرار فروق العملة" : "Foreign-exchange agenda decision"],
           [content.source.format, ar ? "دليل امتحان ACCA" : "ACCA exam guide"]]).map(([href, text]) =>
          <a key={href} className="inline-flex min-h-11 items-center rounded px-2 font-bold text-[#634932] hover:bg-[#F5F1EB]" href={href}>{text}</a>)}
      </nav>
    </StudyPanel>
  </section>;
}
