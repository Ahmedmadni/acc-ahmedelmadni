import { useEffect, useMemo, useState } from "react";
import { CMA_LOCAL_QUESTIONS, type CmaLocalQuestion } from "@/data/cma-question-bank";
import { CMA_DOMAINS, CMA_TOPICS, type CmaPart } from "@/data/cma-topics";
import { CmaTranslatedQuestion } from "@/components/library/CmaTranslatedQuestion";
import { CmaReadableText } from "@/components/library/CmaReadableText";
import { MOCK_SIZES, buildMockDeck, scoreMock } from "@/lib/cma-mock-exam.shared";

const topicDomains = new Map(CMA_TOPICS.map(topic => [topic.id, topic.domain]));
const control = "min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold text-[#604831] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-[#A88765]";
type Session = { deck: CmaLocalQuestion[]; deadline: number; answers: Record<string, number>; flags: string[]; index: number; finished: boolean };
const domainName = (id: string, lang: "ar" | "en") => CMA_DOMAINS.find(domain => domain.id === id)?.[lang] ?? id;

export function CmaTimedMock({ lang }: { lang: "ar" | "en" }) {
  const ar = lang === "ar";
  const [part, setPart] = useState<CmaPart>("part-1");
  const [size, setSize] = useState<number>(20);
  const [session, setSession] = useState<Session | null>(null);
  const [now, setNow] = useState(0);
  const [review, setReview] = useState(false);
  const domains = useMemo(() => CMA_DOMAINS.filter(domain => domain.part === part), [part]);
  const preview = useMemo(() => buildMockDeck(CMA_LOCAL_QUESTIONS, topicDomains, domains, size, () => .5), [domains, size]);
  const question = session?.deck[session.index];
  const seconds = session ? Math.max(0, Math.ceil((session.deadline - now) / 1000)) : 0;
  const expired = !!session && !session.finished && now >= session.deadline;
  const active = !!session && !session.finished && !expired;
  const result = session ? scoreMock(session.deck, session.answers, topicDomains) : null;
  const labelTime = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map(value => String(value).padStart(2, "0")).join(":");
  useEffect(() => {
    if (!session || session.finished) return;
    const tick = () => {
      const time = Date.now();
      setNow(time);
      setSession(previous => previous && !previous.finished && time >= previous.deadline ? { ...previous, finished: true } : previous);
    };
    const interval = window.setInterval(tick, 500);
    window.addEventListener("focus", tick);
    tick();
    return () => { window.clearInterval(interval); window.removeEventListener("focus", tick); };
  }, [session?.deadline, session?.finished]);
  const start = () => {
    const deck = buildMockDeck(CMA_LOCAL_QUESTIONS, topicDomains, domains, size).questions;
    if (deck.length !== size) return;
    const time = Date.now();
    setNow(time);
    setReview(false);
    setSession({ deck, deadline: time + size * 108000, answers: {}, flags: [], index: 0, finished: false });
  };
  const submit = () => {
    if (!session || session.finished) return;
    if (result?.unanswered && !window.confirm(ar ? "توجد أسئلة غير مجابة. هل تريد التسليم؟" : "Some questions are unanswered. Submit anyway?")) return;
    setSession(previous => previous ? { ...previous, finished: true } : previous);
  };

  return <details data-cma-timed-mock className="mt-7 rounded-3xl border border-[#A88765]/30 bg-[#F5F1EB] p-5 text-[#40382F] sm:p-6" dir={ar ? "rtl" : "ltr"}>
    <summary className="cursor-pointer font-bold text-[#76543F]">{ar ? "اختبار تجريبي مؤقت" : "Timed mock practice"}</summary>
    <p className="mt-2 text-sm leading-7">{ar ? "تدريب مستقل لأسئلة الاختيار من متعدد وفق أوزان المجالات في المكتبة، بمدة تدريبية 1.8 دقيقة للسؤال. لا يشمل الحالات التطبيقية، ولا يمثل محاكاة كاملة أو درجة رسمية. إغلاق الصفحة ينهي الجلسة." : "Independent multiple-choice practice using the library's domain weights, with a practice allowance of 1.8 minutes per question. It excludes case-based tasks and is not a full official exam or scaled score. Closing the page ends the session."}</p>
    {!session ? <>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-bold">{ar ? "جزء الاختبار" : "Exam part"}
          <select value={part} onChange={event => setPart(event.target.value as CmaPart)} className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2"><option value="part-1">{ar ? "الجزء الأول" : "Part 1"}</option><option value="part-2">{ar ? "الجزء الثاني" : "Part 2"}</option></select>
        </label>
        <label className="text-sm font-bold">{ar ? "عدد الأسئلة" : "Question count"}
          <select value={size} onChange={event => setSize(Number(event.target.value))} className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2">{MOCK_SIZES.map(value => <option key={value} value={value}>{value}</option>)}</select>
        </label>
      </div>
      <p className="mt-3 text-sm">{ar ? "الوقت المتاح" : "Time allowance"}: <bdi>{size * 1.8}</bdi> {ar ? "دقيقة" : "min"}</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">{preview.coverage.map(row => <div key={row.id} data-mock-quota={row.id} data-count={row.count} className="rounded-lg border border-[#A88765]/20 bg-white p-2 text-xs">{domainName(row.id, lang)}: {row.count} {ar ? "سؤال" : "questions"}{row.available < row.count && <span className="block text-red-800">{ar ? "المتاح" : "Available"}: {row.available}</span>}</div>)}</div>
      <button type="button" className={control + " mt-3"} disabled={preview.questions.length !== size} onClick={start}>{ar ? "ابدأ الاختبار" : "Start mock practice"}</button>
      {preview.questions.length !== size && <p role="status" className="mt-2 text-xs">{ar ? "عدد الأسئلة المعتمدة غير كافٍ للتوزيع المطلوب. اختر عددًا أقل." : "Not enough scored questions for this blueprint. Choose a smaller size."}</p>}
    </> : session.finished && result ? <div data-mock-result data-total={result.total} data-correct={result.correct} data-answered={result.answered} className="mt-4 rounded-xl bg-white p-4">
      <h4 className="font-bold">{ar ? "نتيجة التدريب" : "Practice result"}</h4>
      <p className="mt-2 text-2xl font-bold" dir="ltr">{result.correct}/{result.total} · {Math.round(100 * result.correct / result.total)}%</p>
      <p className="mt-2 text-sm">{ar ? "غير مجابة" : "Unanswered"}: {result.unanswered}</p>
      <div className="mt-3 space-y-2">{result.domains.map(row => <div key={row.id} data-mock-domain-result={row.id} className="rounded-lg bg-[#F5F1EB] p-2 text-sm">{domainName(row.id, lang)} · {row.correct}/{row.total}</div>)}</div>
      <button type="button" className={control + " mt-3"} onClick={() => setReview(value => !value)}>{review ? (ar ? "إخفاء مراجعة الإجابات" : "Hide answer review") : (ar ? "راجع الإجابات" : "Review answers")}</button>
      {review && <div className="mt-3 space-y-3">{session.deck.map((item, index) => <CmaTranslatedQuestion key={item.id} question={item} lang={lang} revealExplanation>
        {view => <article className="rounded-lg border border-[#A88765]/25 p-3 text-sm leading-7">
          <p className="font-bold">{index + 1}. {session.answers[item.id] === item.answerIndex ? (ar ? "صحيحة" : "Correct") : session.answers[item.id] === undefined ? (ar ? "غير مجابة" : "Unanswered") : (ar ? "خاطئة" : "Incorrect")}</p>
          <CmaReadableText text={view.question} direction={view.direction} className="mt-2" />
          <p className="mt-2 font-bold">{ar ? "إجابتك" : "Your answer"}</p>
          <CmaReadableText text={view.choices[session.answers[item.id]] ?? "—"} direction={view.direction} />
          <p className="mt-2 font-bold">{ar ? "الإجابة الصحيحة" : "Correct answer"}</p>
          <CmaReadableText text={view.choices[item.answerIndex]} direction={view.direction} />
          <CmaReadableText text={view.explanation} direction={view.direction} className="mt-2" />
          {view.control}
        </article>}
      </CmaTranslatedQuestion>)}</div>}
      <button type="button" className={control + " mt-3"} onClick={() => { setSession(null); setReview(false); }}>{ar ? "اختبار جديد" : "New mock practice"}</button>
    </div> : question && result && <div className="mt-4 rounded-xl bg-white p-3 sm:p-4">
      <p role="timer" data-mock-seconds={seconds} dir="ltr" className="text-2xl font-bold tabular-nums">{labelTime}</p>
      <p className="mt-2 text-sm" aria-live="polite">{ar ? "تمت الإجابة" : "Answered"}: {result.answered}/{result.total} · {ar ? "معلّمة" : "Flagged"}: {session.flags.length}</p>
      <div className="mt-3 flex flex-wrap gap-1">{session.deck.map((item, index) => <button type="button" key={item.id} aria-label={(ar ? "السؤال " : "Question ") + (index + 1)} aria-current={session.index === index ? "step" : undefined} data-mock-nav={index} data-flagged={session.flags.includes(item.id)} data-answered={Object.hasOwn(session.answers, item.id)} disabled={!active} onClick={() => setSession(previous => previous ? { ...previous, index } : previous)} className={"min-h-10 min-w-10 rounded border text-xs " + (session.index === index ? "border-[#76543F] ring-2 ring-[#76543F]" : "border-[#A88765]/25") + (Object.hasOwn(session.answers, item.id) ? " bg-[#E6D8CA]" : "")}>{index + 1}{session.flags.includes(item.id) ? " •" : ""}</button>)}</div>
      <div data-mock-question={question.id} className="mt-4 text-sm leading-7">
        <p className="font-bold">{ar ? "السؤال" : "Question"} {session.index + 1}/{session.deck.length}</p>
        <CmaReadableText text={question.question[ar && question.sourceLanguage !== "en" ? "ar" : "en"]} direction={ar && question.sourceLanguage !== "en" ? "rtl" : "ltr"} className="mt-2" />
        <div className="mt-3 grid gap-2">{question.choices[ar && question.sourceLanguage !== "en" ? "ar" : "en"].map((choice, choiceIndex) => <button type="button" data-mock-choice={choiceIndex} key={choiceIndex} aria-pressed={session.answers[question.id] === choiceIndex} disabled={!active} onClick={() => {
          if (Date.now() >= session.deadline) return;
          setSession(previous => previous && !previous.finished ? { ...previous, answers: { ...previous.answers, [question.id]: choiceIndex } } : previous);
        }} className={control + " text-start " + (session.answers[question.id] === choiceIndex ? "bg-[#E6D8CA]" : "")}><CmaReadableText text={choice} direction={ar && question.sourceLanguage !== "en" ? "rtl" : "ltr"} /></button>)}</div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={control} disabled={!active || session.index === 0} onClick={() => setSession(previous => previous ? { ...previous, index: previous.index - 1 } : previous)}>{ar ? "السابق" : "Previous"}</button>
        <button type="button" className={control} disabled={!active || session.index === session.deck.length - 1} onClick={() => setSession(previous => previous ? { ...previous, index: previous.index + 1 } : previous)}>{ar ? "التالي" : "Next"}</button>
        <button type="button" className={control} disabled={!active} aria-pressed={session.flags.includes(question.id)} onClick={() => setSession(previous => previous ? { ...previous, flags: previous.flags.includes(question.id) ? previous.flags.filter(id => id !== question.id) : [...previous.flags, question.id] } : previous)}>{ar ? "علّم للمراجعة" : "Flag for review"}</button>
        <button type="button" className={control} disabled={!active} onClick={submit}>{ar ? "سلّم الاختبار" : "Submit mock"}</button>
      </div>
    </div>}
  </details>;
}
