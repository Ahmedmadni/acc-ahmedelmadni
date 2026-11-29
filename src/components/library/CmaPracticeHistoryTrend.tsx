import { summarizePersonalizedHistory, type PersonalizedResult } from "@/lib/cma-practice-progress.shared";

export function CmaPracticeHistoryTrend({ lang, history }: { lang: "ar" | "en"; history: readonly PersonalizedResult[] }) {
  const ar = lang === "ar";
  const stats = summarizePersonalizedHistory(history);
  if (!stats.sessions) return null;
  const pct = (value: number) => Math.round(value) + "%";
  const delta = stats.latestChange;
  const signed = delta === null ? "—" : (delta > 0 ? "+" : "") + Number(delta.toFixed(1));
  return <div data-personalized-trend data-sessions={stats.sessions} data-weighted={stats.weightedAccuracy?.toFixed(2)} className="mt-3 rounded-xl border border-[#A88765]/25 bg-white p-3">
    <h5 className="text-sm font-bold">{ar ? "تحليل نتائج التدريبات" : "Practice results analysis"}</h5>
    <dl className="mt-3 grid grid-cols-2 gap-2">
      {([
        [ar ? "تدريبات مكتملة" : "Completed practices", stats.sessions],
        [ar ? "إجابات عبر الجلسات" : "Answers across practices", stats.total],
        [ar ? "الدقة المرجحة بعدد الأسئلة" : "Question-weighted accuracy", pct(stats.weightedAccuracy!)],
        [ar ? "تغير آخر نتيجة (نقطة مئوية)" : "Latest score change (pp)", signed],
      ] as const).map(([label, value]) => <div key={label} className="min-w-0 rounded-lg bg-[#F5F1EB] p-2"><dt className="text-xs leading-5">{label}</dt><dd className="mt-1 font-bold" dir="ltr">{value}</dd></div>)}
    </dl>
    {delta === null ? <p className="mt-3 text-xs leading-6">{ar ? "يلزم تدريبان مكتملان على الأقل لعرض تغير النتائج." : "Complete at least two practices to compare score changes."}</p> :
      <p className="mt-3 text-xs leading-6">{ar ? "التغير هو الفرق بين نتيجتي آخر تدريبين، وليس تقديرًا لإتقان المنهج." : "Change compares the two latest practice scores; it does not estimate syllabus mastery."}</p>}
    <div className="mt-3 overflow-x-auto" role="region" tabIndex={0} aria-label={ar ? "نتائج التدريبات من الأقدم للأحدث" : "Practice scores from oldest to newest"}>
      <div dir="ltr" className="flex items-end gap-2 border-b border-[#A88765]/25 px-1 pb-1" style={{ minWidth: Math.max(200, stats.sessions * 52) }}>
        {stats.points.map((point, index) => <div key={index} className="flex min-w-[44px] flex-1 flex-col items-center gap-1">
          <span className="text-[11px] font-bold">{pct(point.percent)}</span>
          <div className="flex h-24 w-6 items-end rounded-sm bg-[#F5F1EB]" aria-hidden="true">
            <div className="w-full rounded-sm bg-[#76543F]" style={{ height: point.percent + "%" }} />
          </div>
          <span className="text-[11px]">{point.correct}/{point.total}</span>
          <span className="text-[11px] text-[#76543F]">#{index + 1}</span>
        </div>)}
      </div>
    </div>
    <p className="mt-2 text-xs leading-6 text-[#76543F]">{ar ? "قد تختلف صعوبة الأسئلة وأعدادها وتتكرر بين الجلسات؛ لا تُفسر زيادة النسبة وحدها على أنها تحسن مؤكد أو توقع لدرجة الاختبار الرسمي." : "Questions can repeat and differ in difficulty or count. Higher percentages alone do not prove learning gains or predict official exam scores."}</p>
  </div>;
}
