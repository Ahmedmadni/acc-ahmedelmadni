import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ClipboardList, Compass, GraduationCap, List, Scale, FileCheck2, ArrowRight } from "lucide-react";
import { useLibLang } from "@/lib/library-language-context";

export const Route = createFileRoute("/library/certifications")({
  head: () => ({
    meta: [{ title: "الشهادات المهنية | Professional Certifications — Ahmed Elmadani" }],
    links: [{ rel: "canonical", href: "https://ahmedelmadni.com/library/certifications" }],
  }),
  component: CertificationsLanding,
});

const cards = [
  { id: "bank", Icon: BookOpen, to: "/library/dipifr-exams", hash: "question-bank", ar: "بنك أسئلة DipIFR", en: "DipIFR question bank", descAr: "تدرّب على أسئلة السنوات السابقة وكتاب BPP Kit حسب المعيار أو المصدر، ثم راجع الحل.", descEn: "Filter past papers and BPP Kit questions by standard or source, then review the solution." },
  { id: "mock-exams", Icon: FileCheck2, to: "/library/dipifr-exams", hash: undefined, ar: "محاكاة امتحان DipIFR", en: "DipIFR mock exams", descAr: "30 نموذجًا أصليًا متاحًا؛ 120 سؤالًا كاملًا بإجابات نموذجية وتقييم ذاتي.", descEn: "30 original mock papers available; 120 complete questions with model answers and self-assessment." },
  { id: "start", Icon: Compass, to: "/library/standards", hash: "dipifr-start", ar: "ابدأ هنا", en: "Start here", descAr: "راجع خريطة المنهج وحدّد نقطة البداية.", descEn: "Review the syllabus map and choose where to begin." },
  { id: "standards", Icon: Scale, to: "/library/standards", hash: undefined, ar: "معايير IFRS / IAS والتطبيق", en: "IFRS / IAS standards and practice", descAr: "افتح شرح المعايير والأمثلة والأسئلة التطبيقية.", descEn: "Open standards, worked examples, and practice questions." },
  { id: "progress", Icon: ClipboardList, to: "/library/standards", hash: "dipifr-progress", ar: "خطة المذاكرة والمراجعة", en: "Study and review plan", descAr: "خطّط للتدريب والمراجعة وتابع تقدمك في هذا المتصفح.", descEn: "Plan practice and review, and track your progress in this browser." },
  { id: "glossary", Icon: List, to: "/library/glossary", hash: undefined, ar: "فهرس المصطلحات", en: "Terminology Index", descAr: "ابحث عن تعريفات عربية وإنجليزية بمراجعها.", descEn: "Find referenced definitions in Arabic and English." },
] as const;

const panel = "min-w-0 overflow-hidden rounded-2xl border border-[#A88765]/35 bg-[#FCFBF9] text-[#1C1B19]";
const bar = "flex min-w-0 items-center gap-2 bg-[#1C1B19] px-4 py-3 font-bold text-[#F5F1EB]";
const icon = "size-5 shrink-0 text-[#d6b38f]";
const anchor = "inline-flex min-h-11 max-w-full items-center rounded px-1 text-sm font-bold text-[#634932] no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

function CertificationsLanding() {
  const lang = useLibLang();
  const ar = lang === "ar";
  return (
    <section id="library-certifications" lang={lang} dir={ar ? "rtl" : "ltr"}
      aria-labelledby="library-certifications-title" className="mx-auto min-w-0 max-w-6xl space-y-4 px-4 py-5 sm:px-6">
      <header className="rounded-[1.75rem] border border-[#A88765]/35 bg-[#1C1B19] px-5 py-4 text-[#FCFBF9] sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div><p className="mb-2 flex min-w-0 items-center gap-2 text-sm font-bold text-[#d6b38f]">
          <GraduationCap aria-hidden="true" className={icon} />{ar ? "المكتبة المحاسبية" : "Accounting library"}
        </p>
        <h1 id="library-certifications-title" className="font-display text-3xl font-black leading-tight sm:text-4xl">
          {ar ? "الشهادات المهنية" : "Professional Certifications"}
        </h1></div>
        <p className="mt-2 max-w-xl text-sm leading-7 text-[#D8D1C8] sm:text-base">
          {ar ? "اختر مسار DipIFR أو CMA للوصول إلى الدروس والتدريبات." : "Choose DipIFR or CMA to access lessons and practice."}
        </p>
      </header>

      <section id="dipifr-library-entry" aria-labelledby="dipifr-library-entry-heading" className={panel}>
        <h2 id="dipifr-library-entry-heading" className={bar}>
          <BookOpen aria-hidden="true" className={icon} />
          {ar ? "دبلومة التقرير المالي الدولي (DipIFR)" : "Diploma in International Financial Reporting (DipIFR)"}
        </h2>
        <Link to="/library/dipifr-exams" hash="past-exams" className="mx-4 mt-4 flex min-h-11 items-center justify-between gap-2 rounded-xl border border-[#c7ac89] px-4 py-3 font-bold text-[#60462f] hover:bg-[#f6eee2]">
          {ar ? "امتحانات السنوات السابقة" : "ACCA past exams"} <bdi className="text-sm">2013–2022</bdi>
        </Link>
        <ul className="grid min-w-0 gap-3 p-3 sm:grid-cols-2 sm:p-5">
          {cards.map(({ id, Icon, to, hash, ar: titleAr, en, descAr, descEn }, index) => (
            <li key={id} className="min-w-0">
              <Link to={to} hash={hash} data-dipifr-library-link={id}
                className={`group flex h-full items-start gap-3 rounded-2xl border p-4 no-underline transition-colors hover:border-[#97704b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#956532] ${index < 2 ? "border-[#c7ac89] bg-[#f6eee2]" : "border-[#e2dcd4] bg-white hover:bg-[#faf8f5]"}`}>
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${index < 2 ? "bg-[#60462f] text-white" : "bg-[#f5f1eb] text-[#634932]"}`}>
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                  <h3 className="font-bold leading-7 text-[#261f19]">{ar ? titleAr : en}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#605548]">{ar ? descAr : descEn}</p>
                </div>
                <ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#79593b] rtl:rotate-180" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="cma-certification-entry" aria-labelledby="cma-certification-title" className={panel}>
        <h2 id="cma-certification-title" className={bar}>
          <GraduationCap aria-hidden="true" className={icon} />
          {ar ? "منهج CMA الأمريكي" : "Certified Management Accountant (CMA)"}
        </h2>
        <div className="p-4">
          <p className="text-sm leading-6">{ar ? "المنهج الحالي للجزأين الأول والثاني مع الدروس والتدريبات." : "The existing Parts 1 and 2 curriculum, with lessons and practice."}</p>
          <Link to="/library/cma" data-certification-cma-link className={anchor}>
            {ar ? "افتح منهج CMA" : "Open CMA curriculum"}
          </Link>
        </div>
      </section>
    </section>
  );
}
