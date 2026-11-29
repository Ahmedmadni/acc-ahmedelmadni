import { useEffect, useState } from "react";
import { CMA_LOCAL_QUESTIONS, type CmaLocalQuestion } from "@/data/cma-question-bank";
import { CMA_PERSONALIZED_KEY, readPersonalizedState, finishPersonalizedSession, type PersonalizedState } from "@/lib/cma-practice-progress.shared";
import { CmaTranslatedQuestion } from "@/components/library/CmaTranslatedQuestion";
import { CmaReadableText } from "@/components/library/CmaReadableText";
import { CmaPracticeHistoryTrend } from "@/components/library/CmaPracticeHistoryTrend";
import { isCmaScorableQuestion } from "@/lib/cma-source-review.shared";

const LIMITS = [5, 10, 20] as const;
const questionById = new Map(CMA_LOCAL_QUESTIONS.map(question => [question.id, question]));
const control = "min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold text-[#604831] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A88765]";

export function CmaPersonalizedQuiz({ lang, mistakes, onAnswer }: {
  lang: "ar" | "en";
  mistakes: readonly CmaLocalQuestion[];
  onAnswer: (question: CmaLocalQuestion, choice: number) => void;
}) {
  const ar = lang === "ar";
  const [size, setSize] = useState<number>(10);
  const [state, setState] = useState<PersonalizedState>({ session: null, history: [] });
  const [ready, setReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  useEffect(() => {
    try {
      setState(readPersonalizedState(window.localStorage.getItem(CMA_PERSONALIZED_KEY), CMA_LOCAL_QUESTIONS));
    } catch {
      setStorageAvailable(false);
    }
    setReady(true);
  }, []);
  const save = (next: PersonalizedState) => {
    setState(next);
    try {
      window.localStorage.setItem(CMA_PERSONALIZED_KEY, JSON.stringify(next));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  };
  const session = state.session;
  const deck = session?.ids.map(id => questionById.get(id)!) ?? [];
  const answers = session?.answers ?? {};
  const index = session?.index ?? 0;
  const complete = session?.complete ?? false;
  const question = deck[index];
  const answer = question ? answers[question.id] : undefined;
  const answered = deck.filter(item => Object.hasOwn(answers, item.id)).length;
  const correct = deck.filter(item => answers[item.id] === item.answerIndex).length;
  const start = () => {
    const unique = new Set<string>();
    const selected = mistakes.filter(item => {
      if (!isCmaScorableQuestion(item) || unique.has(item.id)) return false;
      unique.add(item.id);
      return true;
    }).slice(0, size);
    if (!selected.length) return;
    save({ ...state, session: { ids: selected.map(item => item.id), answers: {}, index: 0, complete: false } });
  };
  const reset = () => {
    save({ ...state, session: null });
  };

  return <section data-cma-personalized-quiz className="mt-4 min-w-0 rounded-xl border border-[#A88765]/30 bg-white/80 p-3 sm:p-4">
    <h4 className="text-sm font-bold">{ar ? "تدريب مخصص لنقاط الضعف" : "Personalized weakness practice"}</h4>
    <p className="mt-2 text-xs leading-6">{ar ? "يبدأ التدريب من أخطاء المجال المحدد حاليًا، مع تثبيت الأسئلة عند البدء وتصحيح فوري. تُحفظ الإجابات في سجل تدريب الموضوعات؛ هذه ليست محاكاة اختبار رسمي." : "Practice starts with mistakes in the selected domain, freezes the question set at start, and gives immediate feedback. Answers update topic-practice history; this is not an official exam simulation."}</p>
    {!storageAvailable && <p role="status" className="mt-2 text-xs text-[#76543F]">{ar ? "تعذر التخزين المحلي؛ قد لا تُستعاد الجلسة بعد الإغلاق." : "Local storage is unavailable; the session may not resume after closing."}</p>}
    {!ready ? <p className="mt-3 text-sm">{ar ? "جارٍ استعادة الجلسة…" : "Restoring session…"}</p> : !deck.length ? <>
      <label className="mt-3 block text-sm font-bold">{ar ? "الحد الأقصى للأسئلة" : "Maximum questions"}
        <select value={size} onChange={event => setSize(Number(event.target.value))} className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2 text-sm">
          {LIMITS.map(limit => <option value={limit} key={limit}>{limit}</option>)}
        </select>
      </label>
      <button type="button" className={control + " mt-3"} disabled={!mistakes.length} onClick={start}>
        {ar ? "ابدأ التدريب المخصص" : "Start personalized practice"} ({Math.min(size, mistakes.length)})
      </button>
    </> : complete ? <div data-personalized-result data-answered={answered} data-correct={correct} data-total={deck.length} className="mt-3 rounded-lg bg-[#F5F1EB] p-3">
      <h5 className="font-bold">{ar ? "نتيجة التدريب" : "Practice result"}</h5>
      <p className="mt-2 text-sm" aria-live="polite">{ar ? "إجابات صحيحة" : "Correct answers"}: {correct} / {deck.length} · {Math.round(100 * correct / deck.length)}%</p>
      <p className="mt-2 text-xs leading-6">{ar ? "تُزال الإجابات الصحيحة من قائمة الأخطاء، وتبقى الإجابات الخاطئة للمراجعة." : "Correct answers leave the mistake queue; incorrect answers remain for review."}</p>
      <button type="button" className={control + " mt-3"} onClick={reset}>{ar ? "تدريب جديد" : "New practice"}</button>
    </div> : question && <>
      <p className="mt-3 text-xs font-bold text-[#76543F]" aria-live="polite">{ar ? "السؤال" : "Question"} {index + 1} / {deck.length} · {ar ? "تمت الإجابة" : "Answered"} {answered} / {deck.length}</p>
      <progress value={answered} max={deck.length} aria-label={ar ? "تقدم التدريب" : "Practice progress"} className="mt-2 h-2 w-full accent-[#76543F]" />
      <CmaTranslatedQuestion key={question.id} question={question} lang={lang} revealExplanation={answer !== undefined}>
        {view => <div className="mt-3 text-sm leading-7" data-personalized-question={question.id}>
          <CmaReadableText text={view.question} direction={view.direction} allowTables={question.sourceArabicStatus === "draft" && view.direction === "rtl" && !question.sourceLayoutReview} />
          {view.control}
          <div className="mt-3 grid gap-2">
            {view.choices.map((choice, choiceIndex) => <button key={choiceIndex} type="button" data-personalized-choice={choiceIndex} disabled={answer !== undefined} onClick={() => {
              if (answer !== undefined) return;
              onAnswer(question, choiceIndex);
              if (session) save({ ...state, session: { ...session, answers: { ...answers, [question.id]: choiceIndex } } });
            }} dir={view.direction} className={control + " text-start break-words " + (answer === undefined ? "" : choiceIndex === question.answerIndex ? "border-emerald-600 bg-emerald-50 text-emerald-900" : choiceIndex === answer ? "border-red-500 bg-red-50 text-red-900" : "")}>
              <CmaReadableText text={choice} direction={view.direction} />
            </button>)}
          </div>
          {answer !== undefined && <div role="status" className="mt-3 rounded-lg bg-[#F5F1EB] p-3">
            <p className="font-bold">{answer === question.answerIndex ? (ar ? "إجابة صحيحة" : "Correct") : (ar ? "إجابة غير صحيحة" : "Incorrect")}</p>
            <CmaReadableText text={view.explanation} direction={view.direction} className="mt-2" />
          </div>}
        </div>}
      </CmaTranslatedQuestion>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={control} disabled={answer === undefined} onClick={() => {
          if (!session) return;
          if (index + 1 === deck.length) save(finishPersonalizedSession(state, CMA_LOCAL_QUESTIONS, Date.now()));
          else save({ ...state, session: { ...session, index: index + 1 } });
        }}>{index + 1 === deck.length ? (ar ? "عرض النتيجة" : "Show result") : (ar ? "السؤال التالي" : "Next question")}</button>
        <button type="button" className={control} onClick={reset}>{ar ? "إنهاء التدريب" : "End practice"}</button>
      </div>
      <p className="mt-2 text-xs leading-6">{ar ? "إنهاء التدريب لا يلغي الإجابات المحفوظة." : "Ending practice does not undo recorded answers."}</p>
    </>}
    {ready && <details data-personalized-history className="mt-4 rounded-lg border border-[#A88765]/25 p-3">
      <summary className="cursor-pointer text-sm font-bold">{ar ? "نتائج التدريبات المكتملة" : "Completed practice history"} ({state.history.length})</summary>
      <p className="mt-2 text-xs leading-6">{ar ? "آخر 30 تدريبًا مكتملًا على هذا المتصفح؛ النتائج محفوظة كما كانت عند الإكمال." : "Last 30 completed practices on this browser; results reflect completion-time scores."}</p>
      <CmaPracticeHistoryTrend lang={lang} history={state.history} />
      {state.history.length === 0 ? <p className="mt-2 text-sm">{ar ? "لا توجد نتائج سابقة." : "No completed practices yet."}</p> :
        <ul className="mt-2 space-y-2">{state.history.map((result, i) => <li key={result.finishedAt + "-" + i} data-personalized-history-row data-correct={result.correct} data-total={result.total} className="rounded-lg bg-[#F5F1EB] p-3 text-sm">
          <time dateTime={new Date(result.finishedAt).toISOString()}>{new Date(result.finishedAt).toLocaleString(ar ? "ar-SA" : "en-US")}</time>
          <p className="mt-1 font-bold">{result.correct} / {result.total} · {Math.round(100 * result.correct / result.total)}%</p>
        </li>)}</ul>}
    </details>}
  </section>;
}
