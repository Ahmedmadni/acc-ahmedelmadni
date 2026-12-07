import { BookOpenText, ChevronDown } from "lucide-react";
import type { Lang } from "@/lib/i18n";

export type StudySectionLink = { id: string; ar: string; en: string };

export function jumpToStudySection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const headerBottom = document.querySelector("[data-library-header]")?.getBoundingClientRect().bottom ?? 0;
  const stickyNav = document.querySelector("[data-study-navigation][data-sticky='true']");
  const offset = Math.max(0, headerBottom) + (stickyNav?.getBoundingClientRect().height ?? 0) + 16;
  if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
  target.focus({ preventScroll: true });
  window.scrollTo({ top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset), behavior: "instant" });
}

/** Compact, keyboard-operable navigation; no horizontal scrolling or extra routing. */
export function StudyLessonNavigation({ lang, sections, quickIds, sticky = false, onJump }: {
  lang: Lang;
  sections: readonly StudySectionLink[];
  quickIds?: readonly string[];
  sticky?: boolean;
  onJump?: (id: string) => void;
}) {
  const ar = lang === "ar";
  const jump = (id: string) => {
    onJump?.(id);
    jumpToStudySection(id);
  };
  const quick = quickIds ? sections.filter(item => quickIds.includes(item.id)) : sections;
  return (
    <nav data-study-navigation data-sticky={sticky ? "true" : "false"} aria-label={ar ? "التنقل داخل الدرس" : "Lesson navigation"} className={`my-4 rounded-2xl border border-[#A88765]/30 bg-[#F5F1EB] p-2 text-[#40382F] shadow-sm ${sticky ? "sticky top-16 z-30" : ""}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-2 text-xs font-black text-[#76543F]"><BookOpenText className="size-4" aria-hidden="true"/>{ar ? "انتقل إلى" : "Jump to"}</span>
        {quick.map(item => (
          <button key={item.id} type="button" data-study-jump={item.id} onClick={() => jump(item.id)} className="min-h-10 rounded-xl border border-[#A88765]/25 bg-white px-3 text-xs font-bold text-[#76543F] hover:bg-[#E8DCCF] focus-visible:outline-2 focus-visible:outline-[#76543F]">{item[lang]}</button>
        ))}
        {quickIds && <label className="relative min-w-0 flex-1 basis-36">
          <span className="sr-only">{ar ? "كل أقسام الدرس" : "All lesson sections"}</span>
          <select value="" onChange={e => { if (e.target.value) jump(e.target.value); }} className="min-h-10 w-full appearance-none rounded-xl border border-[#A88765]/25 bg-white py-2 pe-8 ps-3 text-xs font-bold text-[#76543F] focus-visible:outline-2 focus-visible:outline-[#76543F]">
            <option value="">{ar ? "كل الأقسام" : "All sections"}</option>
            {sections.map(item => <option key={item.id} value={item.id}>{item[lang]}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-[#76543F]" aria-hidden="true"/>
        </label>}
      </div>
    </nav>
  );
}
