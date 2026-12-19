import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ClipboardList, Compass, List, Scale } from "lucide-react";
import { useSiteLang } from "@/lib/use-site-lang";

export const Route = createFileRoute("/library/")({
  component: LibraryLanding,
});

const SECTIONS = [
  { to: "/library/standards", icon: "📐", ar: "معايير IFRS / IAS", en: "IFRS / IAS Standards", descAr: "43 معيارًا بشرح تطبيقي وأمثلة محلولة وبنك أسئلة.", descEn: "43 standards with applied guides, worked examples, and a question bank." },
  { to: "/library/cma", icon: "🎓", ar: "منهج CMA الأمريكي", en: "CMA Curriculum", descAr: "الجزءان الأول والثاني: دروس ثنائية اللغة وبطاقات وأسئلة تدريب.", descEn: "Parts 1 and 2: bilingual lessons, flashcards, and practice questions." },
  { to: "/library/articles", icon: "✍️", ar: "المقالات", en: "Articles", descAr: "مقالات عملية في الزكاة والضريبة والقوائم المالية والمقاولات.", descEn: "Practical articles on zakat, tax, statements, and construction accounting." },
  { to: "/library/courses", icon: "🎬", ar: "الكورسات", en: "Courses", descAr: "كورسات منتقاة عربية وإنجليزية من منصات موثوقة، مجانية ومدفوعة.", descEn: "Curated Arabic and English courses from trusted platforms, free and paid." },
  { to: "/library/books", icon: "📚", ar: "كتب ومراجع", en: "Books & References", descAr: "ملخصات سؤال وجواب للشهادات المهنية ومراجع رسمية بروابط مباشرة.", descEn: "Q&A summaries for professional certificates and official references." },
  { to: "/library/templates", icon: "📊", ar: "نماذج جاهزة", en: "Ready Templates", descAr: "نماذج Excel عربية جاهزة للتحميل: إقرارات، مستخلصات، تدفقات نقدية.", descEn: "Downloadable Arabic Excel templates: returns, billings, cash flow." },
] as const;

function LibraryLanding() {
  const [lang] = useSiteLang();
  const isAR = lang !== "en";
  return (
    <section className="relative py-10">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        <h1 className="font-display text-2xl font-extrabold text-[#1C1B19]">
          {isAR ? "المكتبة المحاسبية" : "Accounting Library"}
        </h1>
        <p className="mt-2 text-sm text-[#6B6259]">
          {isAR ? "العلم للتعلم — اختر القسم الذي تريد البدء منه." : "Learning for knowledge — pick a section to start."}
        </p>
        <section id="dipifr-library-entry" aria-labelledby="dipifr-library-entry-heading"
          lang={isAR ? "ar" : "en"} dir={isAR ? "rtl" : "ltr"}
          className="mt-5 min-w-0 overflow-hidden rounded-2xl border border-[#A88765]/35 bg-[#FCFBF9] text-[#1C1B19]">
          <div className="flex min-w-0 items-center gap-2 bg-[#1C1B19] px-4 py-3 text-[#F5F1EB]">
            <BookOpen aria-hidden="true" className="size-5 shrink-0 text-[#d6b38f]" />
            <h2 id="dipifr-library-entry-heading" className="min-w-0 font-display text-xl font-bold [overflow-wrap:anywhere]">
              {isAR ? "دليل DipIFR السريع" : "DipIFR quick guide"}
            </h2>
          </div>
          <div className="p-4">
            <p className="text-sm leading-6">{isAR ? "اختر نقطة البداية، أو انتقل مباشرةً إلى المعيار أو المسرد أو خطة المذاكرة." : "Choose a starting point, or go directly to the standards, glossary, or study plan."}</p>
            <ul className="mt-3 grid min-w-0 grid-cols-2 gap-2 lg:grid-cols-4">
              {[
                { id: "start", Icon: Compass, to: "/library/standards", hash: "dipifr-start", ar: "ابدأ هنا", en: "Start here" },
                { id: "standards", Icon: Scale, to: "/library/standards", hash: undefined, ar: "المعايير", en: "Standards" },
                { id: "glossary", Icon: List, to: "/library/glossary", hash: undefined, ar: "المسرد", en: "Glossary" },
                { id: "progress", Icon: ClipboardList, to: "/library/standards", hash: "dipifr-progress", ar: "خطة المذاكرة", en: "Study plan" },
              ].map(({ id, Icon, to, hash, ar, en }) => (
                <li key={id} className="min-w-0">
                  <Link to={to === "/library/glossary" ? "/library/glossary" : "/library/standards"}
                    hash={hash} data-dipifr-library-link={id}
                    className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg border border-[#A88765]/40 px-2 py-2 text-sm font-semibold text-[#634932] hover:bg-[#F5F1EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                    <Icon aria-hidden="true" className="size-4 shrink-0" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">{isAR ? ar : en}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((s) => (
            <Link key={s.to} to={s.to} className="group rounded-3xl border border-[#A88765]/25 bg-[#FCFBF9] p-6 transition-all hover:-translate-y-1 hover:border-[#A88765]/60 hover:shadow-[0_20px_60px_-24px_rgba(168,135,101,0.35)]">
              <span className="text-2xl">{s.icon}</span>
              <h2 className="mt-3 font-display text-base font-extrabold text-[#1C1B19]">{isAR ? s.ar : s.en}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B6259]">{isAR ? s.descAr : s.descEn}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
