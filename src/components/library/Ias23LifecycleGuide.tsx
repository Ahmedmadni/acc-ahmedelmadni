import { useEffect, useRef } from "react";
import { ArrowRight, BookOpen, ClipboardList, GitBranch, Network, PencilLine } from "lucide-react";
import type { Ias16StudySheet } from "./dipifr-ias16-sheet-schema";
import { jumpToStudySection } from "./StudyLessonNavigation";
import type { MouseEvent } from "react";

type Lang = "ar" | "en";
const b = (ar: string, en: string) => ({ ar, en });
const panel = "min-w-0 rounded-2xl border border-[#A88765]/45 bg-[#FCFBF9] p-4 text-[#1C1B19] sm:p-5";
const jump = "rounded px-2 py-2 font-bold text-[#634932] no-underline hover:bg-[#EADAC9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const groups = [
  { title: b("الأصل والتكاليف", "Asset and costs"), count: 2 },
  { title: b("التوقيت", "Timing"), count: 1 },
  { title: b("الاقتراض المخصص", "Specific borrowing"), count: 1 },
  { title: b("قياس تكلفة الاقتراض", "Measuring borrowing cost"), count: 2 },
  { title: b("العام والحالات الخاصة", "General and special cases"), count: 2 },
  { title: b("ما بعد الرسملة والإفصاح", "After capitalisation and disclosure"), count: 2 },
  { title: b("حالة شاملة", "Integrated case"), count: 1 },
] as const;

export function offsetIas23Anchor(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  const id = event.currentTarget.hash.slice(1);
  if (!document.getElementById(id)) return;
  event.preventDefault();
  if (window.location.hash !== event.currentTarget.hash) {
    window.history.pushState(window.history.state, "", event.currentTarget.hash);
  }
  jumpToStudySection(id);
}

export function Ias23MindMap({lang, sheets}: {lang: Lang; sheets: readonly Ias16StudySheet[]}) {
  const ar = lang === "ar";
  const details = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const change = () => { if (details.current) details.current.open = query.matches; };
    change();
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);
  return <section data-ias23-mind-map id="ias23-mind-map" tabIndex={-1} className={panel + " scroll-mt-28"} aria-labelledby="ias23-mind-map-title">
    <h3 id="ias23-mind-map-title" className="flex items-center gap-2 text-xl font-bold"><Network aria-hidden="true" className="size-5 text-[#634932]" />{ar ? "خريطة IAS 23 الذهنية" : "IAS 23 mind map"}</h3>
    <p className="mt-1 text-sm leading-6">{ar ? "ابدأ من المركز أو اختر ورقة المراجعة التي تحتاجها." : "Start at the centre or choose the worksheet you need."}</p>
    <details ref={details} data-ias23-workbook-contents className="mt-3 rounded-xl border border-[#A88765]/45 bg-[#F5F1EB] p-2 sm:p-3">
      <summary className={jump + " min-h-11 cursor-pointer"}>{ar ? "إحدى عشرة ورقة — سبعة فروع" : "Eleven worksheets — seven branches"}</summary>
      <nav data-ias23-workbook-nav aria-label={ar ? "فهرس أوراق IAS 23" : "IAS 23 worksheet contents"} className="pt-2">
        <div className="mx-auto flex w-fit max-w-full items-center gap-2 rounded-full bg-[#1C1B19] px-4 py-2 text-center font-bold text-[#F5F1EB]"><BookOpen aria-hidden="true" className="size-4 shrink-0 text-[#d6b38f]" /><bdi className="shrink-0 whitespace-nowrap">IAS 23</bdi>{ar ? "دورة الرسملة" : "Capitalisation life cycle"}</div>
        <div aria-hidden="true" className="mx-auto hidden h-4 w-px bg-[#A88765] lg:block" />
        <ol className="grid gap-2 lg:grid-cols-7 lg:gap-1 lg:border-t lg:border-[#A88765] lg:pt-3">
          {groups.map((group,index) => {
            const start = groups.slice(0,index).reduce((sum,g)=>sum+g.count,0);
            return <li data-ias23-map-branch key={group.title.en} className="relative min-w-0 rounded-lg border border-[#A88765]/45 bg-white p-2 [overflow-wrap:anywhere] lg:before:absolute lg:before:-top-4 lg:before:start-1/2 lg:before:h-4 lg:before:w-px lg:before:bg-[#A88765]">
              <h4 className="flex items-center gap-1 text-sm font-bold"><bdi className="rounded bg-[#EADAC9] px-1">{index+1}</bdi>{group.title[lang]}</h4>
              <ul className="mt-1 space-y-1">{sheets.slice(start,start+group.count).map(sheet => <li key={sheet.id}><a href={"#"+sheet.id} onClick={offsetIas23Anchor} className={jump+" flex min-h-11 items-center text-xs"}>{sheet.title[lang]}</a></li>)}</ul>
            </li>;
          })}
        </ol>
      </nav>
    </details>
  </section>;
}

export function Ias23StudyCover({ lang }: {lang: Lang}) {
  const items = [
    {href:"#ias23-mind-map", Icon:Network, title:b("افهم المسار","Understand the route"), detail:b("سبعة فروع تربط أوراق المعيار الإحدى عشرة.","Seven branches connect all eleven worksheets.")},
    {href:"#ias23-exam-review", Icon:PencilLine, title:b("اكتب الإجابة","Write the answer"), detail:b("SHOW ثم EXPLAIN، وقيود وتوزيع درجات.","SHOW then EXPLAIN, journals and marking guide.")},
    {href:"#ias23-quick-review", Icon:ClipboardList, title:b("راجع واختبر نفسك","Review and test yourself"), detail:b("ملخص للطباعة وحسابان قصيران.","Printable summary and two short calculations.")},
  ];
  return <nav id="ias23-study-cover" aria-label={lang==="ar"?"مسارات المذاكرة":"Study routes"} className="grid min-w-0 gap-2 scroll-mt-28 sm:grid-cols-3">
    {items.map(({href,Icon,title,detail}) => <a key={href} href={href} onClick={offsetIas23Anchor} className={panel+" block no-underline hover:bg-[#F5F1EB] focus-visible:outline focus-visible:outline-2"}><Icon aria-hidden="true" className="mb-2 size-5 text-[#634932]" /><strong className="block">{title[lang]}</strong><span className="mt-1 block text-sm leading-6 text-[#463222]">{detail[lang]}</span></a>)}
  </nav>;
}

const decisions = [
  {id:"qualify", q:b("هل الأصل يحتاج فترة جوهرية للإعداد وهل التطبيق مطلوب أو اختارته المنشأة؟","Does the asset require substantial preparation and is application required or elected?"), yes:b("اختبر شروط البدء الثلاثة.","Test all commencement conditions."), yesTo:"start", no:b("افحص الإعفاء أو حمّل التكلفة غير المؤهلة مصروفًا.","Assess exemption or expense ineligible borrowing costs."), noTo:"#ias23-scope-qualifying-asset",ref:"IAS 23:4–8"},
  {id:"start", q:b("هل اجتمعت النفقات وتكاليف الاقتراض وأنشطة الإعداد؟","Have expenditure, borrowing costs and preparation all started?"), yes:b("حدّد الفترة المؤهلة.","Identify eligible periods."),yesTo:"pause",no:b("لا رسملة قبل اجتماعها.","No capitalisation before all three coexist."),noTo:"#ias23-timing-sheet",ref:"IAS 23:17–19"},
  {id:"pause",q:b("هل توقف التطوير النشط توقفًا ممتدًا غير لازم؟","Is active development interrupted for an unnecessary extended period?"),yes:b("علّق الرسملة؛ أعد تقييمها عند الاستئناف.","Suspend; reassess when work resumes."),yesTo:"complete",no:b("استمر إذا كان التأخير لازمًا أو العمل الفني جوهريًا.","Continue for necessary delays or substantial technical work."),noTo:"#ias23-blueprint-complete",ref:"IAS 23:20–21"},
  {id:"complete",q:b("هل اكتملت الأنشطة اللازمة جوهريًا للأصل أو جزء قابل للاستخدام استقلالًا؟","Is preparation substantially complete for the asset or an independently usable part?"),yes:b("أوقف الرسملة واختبر الجاهزية للإهلاك منفصلًا.","Cease and assess availability for depreciation separately."),yesTo:"funding",no:b("استمر فقط في الفترات المؤهلة.","Continue only during eligible periods."),noTo:"#ias23-blueprint-funding",ref:"IAS 23:22–25; IAS 16:55"},
  {id:"funding",q:b("هل الاقتراض مخصص لهذا الأصل؟","Is the borrowing specific to this asset?"),yes:b("التكلفة الفعلية ناقص دخل الاستثمار المؤقت المرتبط.","Actual costs less related temporary investment income."),yesTo:"specific-borrowing",no:b("المعدل المرجح × النفقات الصافية المرجّحة بالزمن.","Weighted rate × net time-weighted expenditure."),noTo:"#ias23-general-borrowing",ref:"IAS 23:12–14, 18"},
] as const;
export function Ias23Blueprint({lang}:{lang:Lang}) {
  return <section id="ias23-lifecycle-blueprint" data-ias23-blueprint tabIndex={-1} className={panel+" scroll-mt-28"} aria-labelledby="ias23-blueprint-title">
    <h3 id="ias23-blueprint-title" className="flex items-center gap-2 text-xl font-bold"><GitBranch aria-hidden="true" className="size-5 text-[#634932]" />{lang==="ar"?"مخطط القرار: دورة الرسملة":"Decision blueprint: capitalisation life cycle"}</h3>
    <ol className="mt-3 grid min-w-0 items-start gap-3 lg:grid-cols-2">
      {decisions.map((d,i)=><li id={"ias23-blueprint-"+d.id} key={d.id} tabIndex={-1} className="min-w-0 scroll-mt-28 rounded-xl border border-[#A88765]/45 bg-[#F5F1EB] p-3">
        <h4 className="font-bold"><bdi className="me-1">{i+1}.</bdi>{d.q[lang]}</h4><p className="mt-1 text-xs font-semibold text-[#634932]"><bdi>{d.ref}</bdi></p>
        {[{to:d.yesTo==="specific-borrowing"?"#ias23-specific-borrowing":"#ias23-blueprint-"+d.yesTo,label:b("نعم","Yes"),text:d.yes},{to:d.noTo,label:b("لا","No"),text:d.no}].map(choice=><a key={choice.label.en} href={choice.to} onClick={offsetIas23Anchor} className={jump+" mt-2 flex min-h-11 items-start gap-2 border border-[#A88765]/50 bg-white text-sm"}><span className="shrink-0 rounded bg-[#EADAC9] px-1.5">{choice.label[lang]}</span>{choice.text[lang]}<ArrowRight className="ms-auto mt-1 size-4 shrink-0 rtl:rotate-180" aria-hidden="true" /></a>)}
      </li>)}
    </ol>
    <div className="mt-3 rounded-xl bg-[#1C1B19] p-3 text-[#F5F1EB]"><h4 className="font-bold">{lang==="ar"?"النتيجة: راجع السقف ثم اعرض وأفصح":"Outcome: check the ceiling, present and disclose"}</h4><a href="#ias23-disclosure-sheet" onClick={offsetIas23Anchor} className="inline-flex min-h-11 items-center font-semibold text-[#f3cfa6] no-underline focus-visible:outline focus-visible:outline-2">{lang==="ar"?"مبلغ الفترة ومعدل الرسملة المستخدم":"Period amount and capitalisation rate applied"} <bdi>IAS 23:14, 26</bdi></a></div>
  </section>;
}
