import { createFileRoute, Link } from "@tanstack/react-router";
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
