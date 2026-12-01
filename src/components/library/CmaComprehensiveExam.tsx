import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { loadCmaPartQuestions } from "@/data/cma-study-unit-loader";
import { CMA_DOMAINS, CMA_TOPICS, type CmaPart, type CmaDomain } from "@/data/cma-topics";
import { CMA_PRACTICE_CASES, type CaseTask } from "@/data/cma-interactive-cases";
import { CmaReadableText } from "@/components/library/CmaReadableText";
import { CmaTranslatedQuestion } from "@/components/library/CmaTranslatedQuestion";
import { correctLabel, StructuredResponse } from "@/components/library/CmaCasePractice";
import { validCaseDraft } from "@/lib/cma-case-session.shared";
import { gradeCase, gradeCaseTask } from "@/lib/cma-case-practice.shared";
import { bankMockCoverage } from "@/lib/cma-bank-coverage";
import { FULL_EXAM_KEY, createFullExam, advanceFullExam, readFullExamStorage, fullExamPhase, summarizeFullExam, recordFullResult, summarizeFullHistory, fullReviewPriorities, type FullExam, type FullExamHistory } from "@/lib/cma-full-exam.shared";

const caseBank = new Map(CMA_PRACTICE_CASES.map(c => [c.id,c]));
const topics = new Map(CMA_TOPICS.map(t => [t.id,t.domain]));
const button = "min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold text-[#604831] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-[#A88765]";
const duration = (ms: number) => {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(v => String(v).padStart(2,"0")).join(":");
};

function FullCaseTask({task, value, lang, disabled, showSolution, onChange}: {task:CaseTask;value:string;lang:"ar"|"en";disabled:boolean;showSolution:boolean;onChange:(value:string)=>void}) {
  const ar = lang === "ar";
  const promptPrefix = useId() + "-";
  return <article data-full-task={task.id} className="rounded-lg border border-[#A88765]/25 p-3 text-sm leading-7">
    <p className="font-bold" id={promptPrefix+task.id}>{task.prompt[lang]}</p>
    {task.kind === "number" ? <label className="mt-2 block text-xs">{task.unit[lang]}<input aria-labelledby={promptPrefix+task.id} data-full-number={task.id} type="text" inputMode="decimal" maxLength={40} dir="ltr" className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2" disabled={disabled} value={value} onChange={event=>onChange(event.target.value)} /></label> :
      task.kind === "choice" ? <div className="mt-2 grid gap-2" role="group" aria-labelledby={promptPrefix+task.id}>{task.choices.map((choice,i)=><button type="button" key={i} data-full-case-choice={i} disabled={disabled} aria-pressed={value===String(i)} className={button+" text-start "+(value===String(i)?"bg-[#E6D8CA]":"")} onClick={()=>onChange(String(i))}>{choice[lang]}</button>)}</div> :
      <StructuredResponse task={task} value={value} lang={lang} disabled={disabled} onChange={onChange} promptPrefix={promptPrefix} />}
    {showSolution && <div className="mt-2 rounded bg-[#F5F1EB] p-3" data-full-solution={gradeCaseTask(task,value)}>
      <p className="font-bold">{gradeCaseTask(task,value)==="correct" ? (ar?"صحيح":"Correct") : gradeCaseTask(task,value)==="incorrect" ? (ar?"غير صحيح":"Incorrect") : (ar?"غير مجاب / غير صالح":"Unanswered / invalid")}</p>
      <div>{ar?"الإجابة الصحيحة: ":"Correct answer: "}{correctLabel(task,lang)}</div>
      <p>{task.explanation[lang]}</p>
    </div>}
  </article>;
}
export function CmaComprehensiveExam({lang,onSelectDomain,onHistoryChange}:{lang:"ar"|"en";onSelectDomain:(id:CmaDomain)=>void;onHistoryChange:(history:FullExamHistory[])=>void}) {
  const ar=lang==="ar";
  const [part,setPart]=useState<CmaPart>("part-1");
  const [bankRequested,setBankRequested]=useState(false);
  const [startRequested,setStartRequested]=useState(false);
  const partBank=useQuery({queryKey:["cma-full-exam-part-bank-v1",part],queryFn:()=>loadCmaPartQuestions(part),enabled:bankRequested,staleTime:Infinity,retry:1});
  const bank=partBank.data??[];
  const bankById=useMemo(()=>new Map(bank.map(question=>[question.id,question])),[bank]);
  const [exam,setExam]=useState<FullExam|null>(null);
  const ref=useRef<FullExam|null>(null);
  const [history,setHistory]=useState<FullExamHistory[]>([]);
  const historyRef=useRef<FullExamHistory[]>([]);
  const [historyPart,setHistoryPart]=useState<CmaPart>("part-1");
  const trend=useMemo(()=>summarizeFullHistory(history,historyPart),[history,historyPart]);
  const priorities=useMemo(()=>fullReviewPriorities(history,CMA_DOMAINS,CMA_PRACTICE_CASES,historyPart),[history,historyPart]);
  const [ready,setReady]=useState(false);
  const [storage,setStorage]=useState(true);
  const [invalidSaved,setInvalidSaved]=useState(false);
  const [now,setNow]=useState(0);
  const [review,setReview]=useState<"none"|"mcq"|"cases">("none");
  const save=(next:FullExam|null)=>{
    ref.current=next;
    setExam(next);
    if(!partBank.data)return;
    const nextHistory=recordFullResult(historyRef.current,next,partBank.data,CMA_PRACTICE_CASES,topics);
    if(nextHistory.length!==historyRef.current.length || nextHistory[0]!==historyRef.current[0]){
      historyRef.current=nextHistory;
      setHistory(nextHistory);
      onHistoryChange(nextHistory);
    }
    try {
      window.localStorage.setItem(FULL_EXAM_KEY,JSON.stringify({exam:next,history:nextHistory}));
      setStorage(true);
    } catch {setStorage(false);}
  };
  useEffect(()=>{
    const time=Date.now();
    setNow(time);
    try {
      const raw=window.localStorage.getItem(FULL_EXAM_KEY);
      const value=raw?JSON.parse(raw):null;
      const storedExam=value&&Object.hasOwn(value,"exam")?value.exam:value;
      if(storedExam?.part==="part-1"||storedExam?.part==="part-2"){
        setPart(storedExam.part);
        setHistoryPart(storedExam.part);
        setBankRequested(true);
      }else{
        const restored=readFullExamStorage(raw,[],CMA_PRACTICE_CASES,CMA_DOMAINS,topics);
        historyRef.current=restored.history;
        setHistory(restored.history);
        onHistoryChange(restored.history);
        if(raw && (!Object.hasOwn(value??{},"exam") || value.exam!==null))setInvalidSaved(true);
        setReady(true);
      }
    } catch {setStorage(false);setReady(true);}
  },[]);
  useEffect(()=>{
    if(!bankRequested||partBank.isPending)return;
    if(partBank.isError||!partBank.data){setReady(true);return;}
    const time=Date.now();
    try {
      const raw=window.localStorage.getItem(FULL_EXAM_KEY);
      const restored=readFullExamStorage(raw,partBank.data,CMA_PRACTICE_CASES,CMA_DOMAINS,topics);
      historyRef.current=restored.history;
      setHistory(restored.history);
      onHistoryChange(restored.history);
      if(restored.exam){setPart(restored.exam.part);setHistoryPart(restored.exam.part);save(advanceFullExam(restored.exam,time));}
      else if(raw && (!Object.hasOwn(JSON.parse(raw)??{},"exam") || JSON.parse(raw).exam!==null))setInvalidSaved(true);
    } catch {setStorage(false);}
    setReady(true);
  },[bankRequested,partBank.data,partBank.isPending,partBank.isError]);
  useEffect(()=>{
    if(!startRequested||!partBank.data)return;
    const time=Date.now();
    const next=createFullExam(partBank.data,CMA_PRACTICE_CASES,CMA_DOMAINS,topics,part,time);
    if(next){setNow(time);setInvalidSaved(false);setReview("none");setHistoryPart(part);save(next);}
    setStartRequested(false);
  },[startRequested,partBank.data,part]);
  const phase=exam?fullExamPhase(exam):null;
  useEffect(()=>{
    if(!phase||phase==="finished") return;
    const tick=()=>{
      const time=Date.now();
      setNow(time);
      const previous=ref.current;
      if(previous){const next=advanceFullExam(previous,time);if(next!==previous)save(next);}
    };
    const timer=window.setInterval(tick,500);
    window.addEventListener("focus",tick);
    tick();
    return()=>{window.clearInterval(timer);window.removeEventListener("focus",tick);};
  },[phase,exam?.mcqDeadline,exam?.caseDeadline]);
  const preview=useMemo(()=>bankMockCoverage(part,100),[part]);
  const result=useMemo(()=>exam&&phase==="finished"&&partBank.data?summarizeFullExam(exam,partBank.data,CMA_PRACTICE_CASES,topics):null,[exam,phase,partBank.data]);
  const question=exam?bankById.get(exam.ids[exam.index]):undefined;
  const item=exam?caseBank.get(exam.caseIds[exam.caseIndex]):undefined;
  const caseAnswers=item&&exam?exam.caseAnswers[item.id]??{}:{};
  const currentCaseResult=item?gradeCase(item.tasks,caseAnswers):null;
  const caseAnswered=exam?exam.caseIds.reduce((sum,id)=>{const c=caseBank.get(id);return sum+(c?gradeCase(c.tasks,exam.caseAnswers[id]??{}).answered:0);},0):0;
  const caseTotal=exam?exam.caseIds.reduce((sum,id)=>sum+(caseBank.get(id)?.tasks.length??0),0):0;
  const deadline=phase==="mcq"?exam?.mcqDeadline:exam?.caseDeadline;
  const remaining=deadline?Math.max(0,deadline-now):0;
  const change=(expected:"mcq"|"cases",edit:(current:FullExam)=>FullExam)=>{
    const previous=ref.current;
    if(!previous)return;
    const current=advanceFullExam(previous,Date.now());
    if(current!==previous){save(current);return;}
    if(fullExamPhase(current)===expected)save(edit(current));
  };
  const submit=(expected:"mcq"|"cases")=>{
    const previous=ref.current;
    if(!previous)return;
    const current=advanceFullExam(previous,Date.now());
    if(current!==previous){save(current);return;}
    if(fullExamPhase(current)!==expected)return;
    const message=expected==="mcq"?(ar?"إنهاء الاختيار من متعدد نهائيًا وبدء مرحلة الحالات؟ لن يمكنك الرجوع.":"Lock MCQ answers and start the case stage? You cannot return."):(ar?"تسليم الاختبار نهائيًا وعرض النتائج؟":"Submit the full practice and show results?");
    if(!window.confirm(message))return;
    const latest=ref.current;
    if(!latest||fullExamPhase(latest)!==expected)return;
    save(advanceFullExam(latest,Date.now(),true));
  };
  return <details data-cma-comprehensive data-bank-part={part} data-bank-status={!bankRequested?"idle":partBank.isError?"error":partBank.isPending?"loading":partBank.data?"ready":"idle"} className="mt-7 rounded-3xl border border-[#A88765]/30 bg-[#F5F1EB] p-5 text-[#40382F] sm:p-6" dir={ar?"rtl":"ltr"}>
    <summary className="cursor-pointer font-bold text-[#76543F]">{ar?"الاختبار الشامل المؤقت":"Comprehensive timed practice"}</summary>
    <p className="mt-2 text-sm leading-7">{ar?"تدريب مستقل: 100 سؤال خلال 180 دقيقة ثم حالتان خلال 60 دقيقة. لا ينتقل الوقت المتبقي بين المرحلتين. تُقفل المرحلة السابقة ويستمر المؤقت عند إغلاق الصفحة. تُعرض نتائج تدريبية منفصلة دون درجة رسمية أو شرط انتقال رسمي.":"Independent practice: 100 MCQs in 180 minutes, then two cases in 60 minutes. Unused time does not carry over. Previous stages lock and the clock continues when the page closes. Separate raw practice results, not an official scaled score or official progression gate."}</p>
    {!storage&&<p role="status" className="mt-2 text-xs text-red-800">{ar?"تعذر التخزين المحلي؛ قد لا تستعاد الجلسة.":"Local storage is unavailable; the session may not resume."}</p>}
    {invalidSaved&&!exam&&<p role="status" className="mt-2 text-xs">{ar?"تعذر استعادة الاختبار السابق بسبب تغير المحتوى أو بيانات غير صالحة.":"The prior exam could not be restored because content changed or saved data was invalid."}</p>}
    {!ready?<p className="mt-3 text-sm">{ar?"جارٍ الاستعادة…":"Restoring practice…"}</p>:partBank.isError?<div role="alert" className="mt-3 rounded-lg border border-red-300 bg-white p-3 text-sm">{ar?"تعذر تحميل بنك هذا الجزء. لم يتم تعديل الاختبار المحفوظ.":"Unable to load this part. The saved exam has not been changed."}<button type="button" className={button+" mt-2"} onClick={()=>void partBank.refetch()}>{ar?"إعادة المحاولة":"Retry"}</button></div>:!exam?<div className="mt-3">
      <label className="block text-sm font-bold">{ar?"جزء الاختبار":"Exam part"}<select value={part} onChange={e=>setPart(e.target.value as CmaPart)} className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2"><option value="part-1">{ar?"الجزء الأول":"Part 1"}</option><option value="part-2">{ar?"الجزء الثاني":"Part 2"}</option></select></label>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">{preview.coverage.map(row=><p key={row.id} className="rounded-lg bg-white p-2 text-xs">{CMA_DOMAINS.find(d=>d.id===row.id)?.[lang]}: {row.count}{row.available<row.count&&<span className="text-red-800"> ({ar?"متاح":"Available"}: {row.available})</span>}</p>)}</div>
      {bankRequested&&partBank.isPending&&<p role="status" className="mt-2 text-xs">{ar?"جارٍ تحميل أسئلة هذا الجزء…":"Loading this part’s question bank…"}</p>}<button type="button" className={button+" mt-3"} disabled={!preview.available||CMA_PRACTICE_CASES.filter(c=>c.part===part).length<2||startRequested} onClick={()=>{setStartRequested(true);setBankRequested(true);}}>{ar?"ابدأ الاختبار الشامل":"Start comprehensive practice"}</button>
    </div>:<section data-full-phase={phase} className="mt-4 rounded-xl bg-white p-3 sm:p-4">
      {phase!=="finished"&&<><p className="font-bold">{phase==="mcq"?(ar?"المرحلة الأولى · الاختيار من متعدد":"Stage 1 · MCQs"):(ar?"المرحلة الثانية · الحالات التطبيقية":"Stage 2 · Cases")}</p><p role="timer" data-full-remaining={Math.ceil(remaining/1000)} className="mt-1 text-2xl font-bold tabular-nums" dir="ltr">{duration(remaining)}</p></>}
      {phase==="mcq"&&question&&<>
        <p className="mt-2 text-sm" aria-live="polite">{ar?"تمت الإجابة":"Answered"}: {Object.keys(exam.answers).length}/100 · {ar?"معلّمة":"Flagged"}: {exam.flags.length}</p>
        <div className="mt-3 flex max-h-48 flex-wrap gap-1 overflow-y-auto">{exam.ids.map((id,i)=><button type="button" key={id} data-full-nav={i} data-flagged={exam.flags.includes(id)} data-answered={Object.hasOwn(exam.answers,id)} aria-label={(ar?"السؤال ":"Question ")+(i+1)} aria-current={exam.index===i?"step":undefined} className={"min-h-10 min-w-10 rounded border text-xs "+(exam.index===i?"border-[#76543F] ring-2 ring-[#76543F]":"border-[#A88765]/25")+(Object.hasOwn(exam.answers,id)?" bg-[#E6D8CA]":"")} disabled={remaining===0} onClick={()=>change("mcq",s=>({...s,index:i}))}>{i+1}{exam.flags.includes(id)?" •":""}</button>)}</div>
        <div data-full-question={question.id} className="mt-4 text-sm leading-7">
          <p className="font-bold">{ar?"السؤال":"Question"} {exam.index+1}/100</p>
          <CmaReadableText text={question.question[ar&&question.sourceLanguage!=="en"?"ar":"en"]} direction={ar&&question.sourceLanguage!=="en"?"rtl":"ltr"} className="mt-2"/>
          <div className="mt-2 grid gap-2">{question.choices[ar&&question.sourceLanguage!=="en"?"ar":"en"].map((choice,i)=><button type="button" key={i} data-full-choice={i} aria-pressed={exam.answers[question.id]===i} disabled={remaining===0} className={button+" text-start "+(exam.answers[question.id]===i?"bg-[#E6D8CA]":"")} onClick={()=>change("mcq",s=>({...s,answers:{...s.answers,[question.id]:i}}))}><CmaReadableText text={choice} direction={ar&&question.sourceLanguage!=="en"?"rtl":"ltr"}/></button>)}</div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className={button} disabled={exam.index===0||remaining===0} onClick={()=>change("mcq",s=>({...s,index:s.index-1}))}>{ar?"السابق":"Previous"}</button>
          <button type="button" className={button} disabled={exam.index===99||remaining===0} onClick={()=>change("mcq",s=>({...s,index:s.index+1}))}>{ar?"التالي":"Next"}</button>
          <button type="button" className={button} disabled={remaining===0} aria-pressed={exam.flags.includes(question.id)} onClick={()=>change("mcq",s=>({...s,flags:s.flags.includes(question.id)?s.flags.filter(id=>id!==question.id):[...s.flags,question.id]}))}>{ar?"علّم للمراجعة":"Flag for review"}</button>
          <button type="button" className={button} onClick={()=>submit("mcq")}>{ar?"سلّم الأسئلة وانتقل للحالات":"Submit MCQs and start cases"}</button>
        </div>
      </>}
      {phase==="cases"&&item&&<>
        <p className="mt-2 text-sm" aria-live="polite">{ar?"إجابات صالحة في الحالتين":"Valid responses across cases"}: {caseAnswered}/{caseTotal}</p>
        <div className="mt-3 flex flex-wrap gap-2">{exam.caseIds.map((id,i)=><button type="button" key={id} className={button} aria-pressed={i===exam.caseIndex} data-full-case-nav={i} disabled={remaining===0} onClick={()=>change("cases",s=>({...s,caseIndex:i}))}>{ar?"الحالة":"Case"} {i+1}</button>)}</div>
        <div data-full-case={item.id} className="mt-3">
          <h4 className="font-bold">{item.title[lang]}</h4><p className="mt-2 whitespace-pre-wrap text-sm leading-7">{item.scenario[lang]}</p>
          <p className="mt-2 text-xs">{ar?"إجابات الحالة الحالية":"Current case responses"}: {currentCaseResult?.answered}/{currentCaseResult?.total}</p>
          <div className="mt-3 space-y-3">{item.tasks.map(task=><FullCaseTask key={item.id+task.id} task={task} value={caseAnswers[task.id]??""} lang={lang} disabled={remaining===0} showSolution={false} onChange={value=>{if(validCaseDraft(task,value))change("cases",s=>({...s,caseAnswers:{...s.caseAnswers,[item.id]:{...s.caseAnswers[item.id],[task.id]:value}}}));}}/>)}</div>
        </div>
        <button type="button" className={button+" mt-3"} onClick={()=>submit("cases")}>{ar?"سلّم الاختبار الشامل":"Submit comprehensive practice"}</button>
      </>}
      {phase==="finished"&&result&&<div data-full-result data-mcq-total={result.mcq.total} data-mcq-answered={result.mcq.answered} data-mcq-correct={result.mcq.correct} data-case-total={result.cases.reduce((s,c)=>s+c.total,0)} data-case-correct={result.cases.reduce((s,c)=>s+c.correct,0)}>
        <h4 className="font-bold">{ar?"نتائج التدريب الشامل":"Comprehensive practice results"}</h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-2"><div className="rounded-lg bg-[#F5F1EB] p-3"><p className="text-xs">{ar?"الاختيار من متعدد":"MCQs"}</p><p className="text-xl font-bold" dir="ltr">{result.mcq.correct}/{result.mcq.total}</p></div><div className="rounded-lg bg-[#F5F1EB] p-3"><p className="text-xs">{ar?"مهام الحالتين":"Case tasks"}</p><p className="text-xl font-bold" dir="ltr">{result.cases.reduce((s,c)=>s+c.correct,0)}/{result.cases.reduce((s,c)=>s+c.total,0)}</p></div></div>
        <p className="mt-2 text-xs">{ar?"نتيجتان خام منفصلتان دون دمج أو تحويل إلى درجة CMA رسمية.":"Separate raw results without combining or converting to an official CMA score."}</p>
        <div className="mt-3 space-y-1">{result.mcq.domains.map(row=><p key={row.id} className="text-sm">{CMA_DOMAINS.find(d=>d.id===row.id)?.[lang]} · {row.correct}/{row.total}</p>)}{result.cases.map(row=><p key={row.id} className="text-sm font-bold">{caseBank.get(row.id)?.title[lang]} · {row.correct}/{row.total}</p>)}</div>
        <div className="mt-3 flex flex-wrap gap-2"><button type="button" className={button} onClick={()=>setReview(review==="mcq"?"none":"mcq")}>{ar?"راجع الأسئلة":"Review MCQs"}</button><button type="button" className={button} onClick={()=>setReview(review==="cases"?"none":"cases")}>{ar?"راجع الحالتين":"Review cases"}</button><button type="button" className={button} onClick={()=>{setReview("none");save(null);}}>{ar?"اختبار شامل جديد":"New comprehensive practice"}</button></div>
        {review==="mcq"&&<div className="mt-3 space-y-3">{exam.ids.map((id,i)=>{const q=bankById.get(id);return q?<CmaTranslatedQuestion key={id} question={q} lang={lang} revealExplanation>{view=><article className="rounded border border-[#A88765]/25 p-3 text-sm leading-7"><p className="font-bold">{i+1}. {exam.answers[id]===q.answerIndex?(ar?"صحيح":"Correct"):exam.answers[id]===undefined?(ar?"غير مجاب":"Unanswered"):(ar?"غير صحيح":"Incorrect")}</p><CmaReadableText text={view.question} direction={view.direction}/><p>{ar?"إجابتك":"Your answer"}: {view.choices[exam.answers[id]]??"—"}</p><p>{ar?"الصحيح":"Correct answer"}: {view.choices[q.answerIndex]}</p><CmaReadableText text={view.explanation} direction={view.direction}/>{view.control}</article>}</CmaTranslatedQuestion>:null;})}</div>}
        {review==="cases"&&<div className="mt-3 space-y-3">{exam.caseIds.map(id=>{const c=caseBank.get(id);return c?<section key={id}><h5 className="font-bold">{c.title[lang]}</h5><p className="text-sm leading-7">{c.scenario[lang]}</p>{c.tasks.map(task=><FullCaseTask key={id+task.id} task={task} value={exam.caseAnswers[id]?.[task.id]??""} lang={lang} disabled showSolution onChange={()=>{}}/>)}</section>:null;})}</div>}
      </div>}
      {phase!=="finished"&&<button type="button" className={button+" mt-3"} onClick={()=>{if(window.confirm(ar?"إلغاء الاختبار وحذف الجلسة الحالية؟":"Discard the current comprehensive practice?"))save(null);}}>{ar?"إلغاء الاختبار":"Discard practice"}</button>}
    </section>}
    {ready&&<details data-full-history className="mt-4 rounded-xl border border-[#A88765]/25 bg-white p-3">
      <summary className="cursor-pointer text-sm font-bold">{ar?"سجل الاختبارات الشاملة":"Comprehensive practice history"} ({history.length})</summary>
      <p className="mt-2 text-xs leading-6">{ar?"آخر 30 اختبارًا مكتملًا. المقارنة حسب الجزء، ونسب مهام الحالات موزونة بعدد المهام. اختلاف صعوبة الأسئلة وتكرارها يحد من المقارنة؛ ليست مؤشرًا رسميًا للجاهزية.":"Last 30 completed attempts. Compare within each part; case accuracy is weighted by task count. Different difficulty and repeated questions limit comparability; not an official readiness indicator."}</p>
      <label className="mt-2 block text-sm">{ar?"جزء السجل":"History part"}<select value={historyPart} onChange={e=>setHistoryPart(e.target.value as CmaPart)} className="mt-1 block min-h-11 w-full rounded border border-[#A88765]/40 bg-white p-2"><option value="part-1">Part 1</option><option value="part-2">Part 2</option></select></label>
      <div className="mt-3 grid gap-2 sm:grid-cols-2" data-full-history-trend data-attempts={trend.attempts}>
        <div className="rounded bg-[#F5F1EB] p-3"><p className="text-xs">{ar?"دقة الاختيار من متعدد":"MCQ accuracy"}</p><p className="font-bold" dir="ltr">{trend.mcqWeighted===null?"—":trend.mcqWeighted.toFixed(1)+"%"}</p><p className="text-xs">{ar?"تغير آخر اختبار (نقطة مئوية)":"Latest change (pp)"}: <bdi>{trend.mcqChange===null?"—":(trend.mcqChange>0?"+":"")+trend.mcqChange.toFixed(1)}</bdi></p></div>
        <div className="rounded bg-[#F5F1EB] p-3"><p className="text-xs">{ar?"دقة مهام الحالات":"Case task accuracy"}</p><p className="font-bold" dir="ltr">{trend.caseWeighted===null?"—":trend.caseWeighted.toFixed(1)+"%"}</p><p className="text-xs">{ar?"تغير آخر اختبار (نقطة مئوية)":"Latest change (pp)"}: <bdi>{trend.caseChange===null?"—":(trend.caseChange>0?"+":"")+trend.caseChange.toFixed(1)}</bdi></p></div>
      </div>
      <section data-full-review-priorities data-attempts={priorities.attempts} className="mt-3 rounded-lg border border-[#A88765]/25 p-3">
        <h5 className="font-bold text-sm">{ar?"أولويات المراجعة حسب نتائج الاختبارات":"Review priorities from exam results"}</h5>
        <p className="mt-1 text-xs leading-6">{ar?"آخر ثلاث محاولات مكتملة كحد أقصى للجزء المحدد. الترتيب حسب متوسط النقاط المفقودة في أسئلة الاختيار من متعدد لكل محاولة (الأوزان مضمنة في توزيع الأسئلة). لا يُعتبر قلة الإجابات ضعفًا معرفيًا؛ مهام الحالات تعرض منفصلة.":"Up to the last three completed attempts for this part. Ranked by average MCQ points lost per attempt (domain weights are already reflected in the question allocation). Limited responses are not evidence of weak understanding; case tasks are reported separately."}</p>
        {priorities.attempts===0?<p className="mt-2 text-sm">{ar?"أكمل اختبارًا شاملًا لعرض الأولويات.":"Complete a comprehensive practice to see review priorities."}</p>:<div className="mt-2 space-y-2">{priorities.rows.map(row=>{
          const domain=CMA_DOMAINS.find(d=>d.id===row.id);
          if(!domain)return null;
          const action=ar?{"no-evidence":"لا توجد بيانات","more-evidence":"اجمع أدلة تدريبية أكثر","review-errors":"راجع الإجابات الخاطئة","review-completion":"راجع إكمال الإجابات","maintain":"حافظ على المراجعة الدورية"}[row.action]:{"no-evidence":"No evidence","more-evidence":"Collect more practice evidence","review-errors":"Review incorrect answers","review-completion":"Review completion","maintain":"Maintain periodic review"}[row.action];
          return <article key={row.id} data-full-priority-domain={row.id} data-action={row.action} data-wrong={row.wrong} data-unanswered={row.unanswered} className="rounded-lg bg-[#F5F1EB] p-3 text-sm">
            <p className="font-bold">{domain[lang]} · {domain.weight}%</p>
            <p className="mt-1 text-xs">{ar?"الصحيحة / المجابة":"Correct / answered"}: <bdi>{row.correct}/{row.answered}</bdi> · {ar?"دقة المجاب":"Answered accuracy"}: <bdi>{row.accuracy===null?"—":row.accuracy.toFixed(1)+"%"}</bdi></p>
            <p className="mt-1 text-xs">{ar?"خاطئة":"Wrong"}: {row.wrong} · {ar?"متروكة":"Unanswered"}: {row.unanswered} · {ar?"متوسط النقاط المفقودة":"Mean points lost"}: {row.lostPerAttempt.toFixed(1)}</p>
            <p className="mt-1 text-xs">{ar?"مهام الحالات المرتبطة بالمجال":"Cases linked to this domain"}: {row.caseTotal?<bdi>{row.caseCorrect}/{row.caseTotal} ({row.caseAnswered} {ar?"مجاب":"answered"})</bdi>:(ar?"لم تُختبر":"Not sampled")}</p>
            <p className="mt-1 font-bold text-xs">{action}</p>
            <button type="button" className={button+" mt-2"} onClick={()=>onSelectDomain(domain.id)}>{ar?"افتح دليل المجال":"Open domain guide"}</button>
          </article>;
        })}</div>}
      </section>
      {trend.attempts===0?<p className="mt-2 text-sm">{ar?"لا توجد نتائج لهذا الجزء.":"No completed attempts for this part."}</p>:<div className="mt-3 space-y-2">{history.filter(row=>row.part===historyPart).map(row=><article key={row.part+":"+row.startedAt} data-full-history-row data-mcq-correct={row.mcq.correct} data-case-correct={row.cases.reduce((s,c)=>s+c.correct,0)} className="rounded-lg border border-[#A88765]/25 p-3 text-sm">
        <time dateTime={new Date(row.finishedAt).toISOString()} className="font-bold">{new Date(row.finishedAt).toLocaleString(ar?"ar-SA":"en-US")}</time>
        <p>{ar?"الاختيار من متعدد":"MCQs"}: <bdi>{row.mcq.correct}/{row.mcq.total}</bdi> · {ar?"الحالات":"Cases"}: <bdi>{row.cases.reduce((s,c)=>s+c.correct,0)}/{row.cases.reduce((s,c)=>s+c.total,0)}</bdi></p>
        <p className="text-xs">{ar?"زمن المرحلة الأولى":"MCQ elapsed"}: <bdi>{duration(row.caseStartedAt-row.startedAt)}</bdi> · {ar?"زمن المرحلة الثانية":"Case elapsed"}: <bdi>{duration(row.finishedAt-row.caseStartedAt)}</bdi></p>
        <div className="mt-2 grid gap-1 sm:grid-cols-2">{row.mcq.domains.map(d=><p key={d.id} className="text-xs">{CMA_DOMAINS.find(item=>item.id===d.id)?.[lang]}: {d.correct}/{d.total}</p>)}{row.cases.map(d=><p key={d.id} className="text-xs font-bold">{caseBank.get(d.id)?.title[lang]??d.id}: {d.correct}/{d.total}</p>)}</div>
      </article>)}</div>}
    </details>}
  </details>;
}
