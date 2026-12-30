import { useMemo, useState } from "react";
import { ChevronLeft, BookOpen, TriangleAlert } from "lucide-react";
import type { DipIfrMockPaper } from "@/lib/dipifr-mock-types";
import { practiceMatches, practiceOptions, practiceSearch, PRACTICE_PAGE_SIZE, type PracticeSlot } from "@/lib/dipifr-standard-practice";
import { getStandardBySlug, standardPath, standardSlug } from "@/data/ifrs-standards";

export function DipIfrStandardCatalog({ slots, standard, onStandard, onChoose, ready, source, onSource }: {
  slots: PracticeSlot[]; standard: string; onStandard: (value: string) => void; onChoose: (paper: DipIfrMockPaper) => void; ready: boolean; source:string; onSource:(value:string)=>void;
}) {
  const sources = [
    { id:"all", title:"كل المصادر" },
    { id:"dipifr-bpp-current-", title:"BPP 2026–27 · الأحدث" },
    { id:"dipifr-mock-", title:"نماذج الموقع الأصلية" },
    { id:"dipifr-bpp-", title:"BPP 2024–25" },
    { id:"dipifr-acca-", title:"ACCA · 2013–2022" },
  ];
  const sourceMatches = (item: PracticeSlot) => source === "all" || (source === "dipifr-bpp-" ? item.id.startsWith(source) && !item.id.startsWith("dipifr-bpp-current-") : item.id.startsWith(source));
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(PRACTICE_PAGE_SIZE);
  const bySource = slots.filter(sourceMatches);
  const matches = practiceSearch(bySource.filter(slot => practiceMatches(slot, standard)),search);
  const options = useMemo(()=>practiceOptions(slots),[slots]);
  const visible = matches.slice(0,limit);
  const resetLimit = () => setLimit(PRACTICE_PAGE_SIZE);
  const lesson = standard === "all" ? undefined : getStandardBySlug(standardSlug(standard));
  return <section aria-labelledby="dm-standards-heading" data-mock-standard-catalog>
    <div className="dm-section-heading"><div><h2 id="dm-standards-heading">التدريب حسب المعيار</h2><p>اختر معيارًا لعرض كل الأسئلة المرتبطة به، بما فيها المسائل متعددة المعايير.</p></div></div>
    <div className="dm-panel dm-standard-filter">
      <label className="dm-select-label">المعيار أو الموضوع
        <select value={standard} onChange={event => {resetLimit();onStandard(event.target.value);}} data-mock-standard-select>
          <option value="all">كل المعايير والموضوعات ({bySource.filter(s=>s.paper).length})</option>
          {options.map(code => <option key={code} value={code}>{code}{getStandardBySlug(standardSlug(code)) ? " · " + getStandardBySlug(standardSlug(code))!.titleAr : ""} ({bySource.filter(s => s.paper && practiceMatches(s, code)).length})</option>)}
        </select>
      </label>
      <label className="dm-select-label">المصدر
        <select value={source} onChange={event=>{resetLimit();onSource(event.target.value);}} data-mock-source-select>{sources.map(item=><option key={item.id} value={item.id}>{item.title}</option>)}</select>
      </label>
      <label className="dm-select-label dm-practice-search">ابحث باسم السؤال أو رقمه أو المعيار
        <input type="search" value={search} onChange={event=>{resetLimit();setSearch(event.target.value);}} placeholder="Theta, Q07, IAS 16…" data-mock-practice-search />
      </label>
      <p role="status"><b>{matches.filter(s => s.paper).length}</b> سؤال متاح{matches.some(s => !s.paper) ? ` · ${matches.filter(s=>!s.paper).length} مصدر ناقص` : ""}</p>
      {lesson && <div className="dm-standard-links"><a href={standardPath(lesson.code)+"#questions"}><BookOpen size={16}/> بنك أسئلة المعيار</a><a href={standardPath(lesson.code)+"#practice-cases"}>الحالات التطبيقية</a></div>}
    </div>
    <p className="dm-quiet-note">أسئلة المصادر التاريخية كما وردت في ملفاتها؛ قد تتضمن متطلبات أو معايير قديمة. تصنيفها حسب الموضوع إرشادي ولا يعني أن جميع أجزائها تخص معيارًا واحدًا.</p>
    {matches.length===0 && <p className="dm-hint">لا توجد نتائج مطابقة. جرّب تعديل البحث أو اختيار معيار أو مصدر آخر.</p>}
    <div className="dm-model-grid">
      {visible.map(item => <article className="dm-model-card dm-model-live" key={item.id} data-mock-practice-card={item.id}>
        <div className="dm-model-top"><span className="dm-status-pill">{item.label}</span></div>
        <h3 dir="ltr" lang="en">{item.title}</h3>
        <div className="dm-standard-tags">{item.standards.map(code => <span key={code} dir="ltr">{code}</span>)}</div>
        <div className="dm-model-details"><span>{item.marks} درجة</span><span>سؤال منفرد</span></div>
        {item.paper ? <button type="button" className="dm-primary" disabled={!ready} onClick={() => onChoose(item.paper!)} data-mock-practice-choose={item.id}>حل السؤال <ChevronLeft size={18}/></button>
          : <p className="dm-hint"><TriangleAlert size={15}/> {item.missing}</p>}
      </article>)}
    </div>
    {matches.length>0 && <div className="dm-practice-more">
      <p role="status">معروض {visible.length} من {matches.length} سؤالًا</p>
      {visible.length<matches.length && <button className="dm-secondary" type="button" data-mock-practice-more onClick={()=>setLimit(n=>n+PRACTICE_PAGE_SIZE)}>عرض {Math.min(PRACTICE_PAGE_SIZE,matches.length-visible.length)} سؤالًا إضافيًا</button>}
    </div>}
  </section>;
}
