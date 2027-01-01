import { useEffect, useMemo, useState } from "react";
import { CMA_STUDY_ACTIVITY_EVENT } from "@/lib/cma-central-progress.shared";
import { CMA_DOMAINS, type CmaPart } from "@/data/cma-topics";
import { localStudyWeek } from "@/lib/cma-study-priority.shared";
import { STUDY_TIMER_KEY, MAX_STUDY_MS, readStudyTimer, studyElapsed, finishStudyTimer, sumStudyLog, type StudyTimerState } from "@/lib/cma-study-timer.shared";

const validIds = CMA_DOMAINS.map(domain => domain.id);
const control = "min-h-11 rounded-lg border border-[#A88765]/40 px-3 py-2 text-sm font-bold text-[#604831] disabled:opacity-40";
const formatTime = (ms: number) => {
  const seconds = Math.floor(ms / 1000);
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map(n => String(n).padStart(2, "0")).join(":");
};

export function CmaStudyTimer({ lang, part, plannedMinutes }: { lang: "ar" | "en"; part: CmaPart; plannedMinutes: number | null }) {
  const ar = lang === "ar";
  const [state, setState] = useState<StudyTimerState>({ timer: null, log: [] });
  const [ready, setReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [now, setNow] = useState(0);
  const domains = useMemo(()=>CMA_DOMAINS.filter(domain => domain.part === part),[part]);
  const [domain, setDomain] = useState<string>(domains[0].id);
  const selected = domains.some(item => item.id === domain) ? domain : domains[0].id;
  useEffect(() => {
    const refresh = () => {
      try { setState(readStudyTimer(window.localStorage.getItem(STUDY_TIMER_KEY), validIds)); setStorageAvailable(true); }
      catch { setStorageAvailable(false); }
      setNow(Date.now());
      setReady(true);
    };
    refresh();
    const onStorage = (event: StorageEvent) => { if (event.key === STUDY_TIMER_KEY || event.key === null) refresh(); };
    window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener("storage", onStorage); };
  }, []);
  const save = (next: StudyTimerState) => {
    setState(next);
    setNow(Date.now());
    try { window.localStorage.setItem(STUDY_TIMER_KEY, JSON.stringify(next)); window.dispatchEvent(new Event(CMA_STUDY_ACTIVITY_EVENT)); setStorageAvailable(true); }
    catch { setStorageAvailable(false); }
  };
  const timer = state.timer;
  const elapsed = studyElapsed(timer, now);
  const running = timer?.startedAt != null && elapsed < MAX_STUDY_MS;
  // Keep the calendar current when idle, without a per-second render or storage read.
  useEffect(()=>{
    const tick=()=>setNow(Date.now());
    tick();
    const interval=window.setInterval(tick,running?1000:60000);
    window.addEventListener("focus",tick);
    document.addEventListener("visibilitychange",tick);
    return()=>{window.clearInterval(interval);window.removeEventListener("focus",tick);document.removeEventListener("visibilitychange",tick);};
  },[running]);
  const weekStart = now ? localStudyWeek(new Date(now))[0] : "";
  const week = useMemo(()=>weekStart?localStudyWeek(new Date(weekStart+"T12:00:00")):[],[weekStart]);
  const logged = useMemo(()=>sumStudyLog(state.log,week,domains.map(item=>item.id)),[state.log,week,domains]);
  const name = (id: string) => CMA_DOMAINS.find(item => item.id === id)?.[lang] ?? id;
  return <section data-cma-study-timer data-clock-mode={running?"active":"idle"} className="mt-4 rounded-xl border border-[#A88765]/25 bg-white/80 p-3">
    <h5 className="font-bold text-sm">{ar ? "مؤقت المذاكرة وسجل الوقت" : "Study timer and time log"}</h5>
    <p className="mt-2 text-xs leading-6">{ar ? "يسجل المؤقت الزمن المنقضي حتى عند إغلاق الصفحة، وليس الانتباه الفعلي. أوقفه عند الاستراحة؛ الحد الأقصى للجلسة 8 ساعات. يُنسب الزمن إلى يوم حفظ الجلسة." : "The timer counts elapsed time even while the page is closed, not attention. Pause during breaks; sessions are capped at eight hours. Time is attributed to the save date."}</p>
    {!ready ? <p className="text-sm mt-2">{ar ? "جارٍ الاستعادة…" : "Restoring timer…"}</p> : <>
      {!storageAvailable && <p role="status" className="mt-2 text-xs">{ar ? "التخزين المحلي غير متاح." : "Local storage is unavailable."}</p>}
      {!timer ? <label className="mt-3 block text-sm">{ar ? "مجال المذاكرة" : "Study domain"}
        <select value={selected} onChange={event => setDomain(event.target.value)} className="mt-1 block min-h-11 w-full rounded-lg border border-[#A88765]/40 bg-white p-2">{domains.map(item => <option key={item.id} value={item.id}>{item[lang]}</option>)}</select>
      </label> : <p className="mt-3 text-sm font-bold">{name(timer.domain)}</p>}
      <p data-study-timer-elapsed={Math.floor(elapsed / 1000)} className="mt-2 text-3xl font-bold tabular-nums" dir="ltr" role="timer">{formatTime(elapsed)}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {!timer ? <button type="button" className={control} onClick={() => save({ ...state, timer: { domain: selected, elapsedMs: 0, startedAt: Date.now() } })}>{ar ? "ابدأ المؤقت" : "Start timer"}</button> : <>
          {running ? <button type="button" className={control} onClick={() => save({ ...state, timer: { ...timer, elapsedMs: studyElapsed(timer, Date.now()), startedAt: null } })}>{ar ? "إيقاف مؤقت" : "Pause timer"}</button> :
            <button type="button" className={control} disabled={elapsed >= MAX_STUDY_MS} onClick={() => save({ ...state, timer: { ...timer, startedAt: Date.now() } })}>{ar ? "استئناف المؤقت" : "Resume timer"}</button>}
          <button type="button" className={control} disabled={elapsed < 1000} onClick={() => save(finishStudyTimer(state, Date.now()))}>{ar ? "حفظ الوقت" : "Save time"}</button>
          <button type="button" className={control} onClick={() => { if (window.confirm(ar ? "إلغاء الجلسة دون حفظ؟" : "Discard this session without saving?")) save({ ...state, timer: null }); }}>{ar ? "إلغاء الجلسة" : "Discard session"}</button>
        </>}
      </div>
      <div className="mt-4 rounded-lg bg-[#F5F1EB] p-3">
        <p className="text-sm font-bold">{ar ? "وقت هذا الأسبوع المسجل للجزء المحدد" : "Logged time this week for selected part"}</p>
        <p data-weekly-logged-ms={logged} className="mt-1 text-lg font-bold" dir="ltr">{formatTime(logged)}</p>
        {plannedMinutes !== null && plannedMinutes > 0 && <p className="text-xs mt-1">{ar ? "الوقت المخطط" : "Planned time"}: {plannedMinutes} {ar ? "دقيقة" : "min"} · {ar ? "المسجل إلى المخطط" : "Logged vs planned"}: {Math.round(logged / 60000 / plannedMinutes * 100)}%</p>}
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">{week.map(date => <div key={date} className="text-xs border border-[#A88765]/20 rounded p-2">
          <p>{new Date(date + "T12:00:00").toLocaleDateString(ar ? "ar-SA" : "en-US", { weekday: "short", day: "numeric", calendar: "gregory" })}</p><p dir="ltr" className="font-bold">{formatTime(sumStudyLog(state.log, [date], domains.map(item => item.id)))}</p>
        </div>)}</div>
      </div>
      <details data-study-time-history className="mt-3 rounded border border-[#A88765]/25 p-3">
        <summary className="cursor-pointer text-sm font-bold">{ar ? "سجل آخر 200 جلسة" : "Last 200 saved sessions"}</summary>
        <ul className="mt-2 space-y-2">{state.log.filter(row => domains.some(item => item.id === row.domain)).map((row, i) => <li data-study-log-row key={row.savedAt + "-" + i} className="text-xs">{row.date} · {name(row.domain)} · <bdi>{formatTime(row.durationMs)}</bdi></li>)}</ul>
      </details>
    </>}
  </section>;
}
