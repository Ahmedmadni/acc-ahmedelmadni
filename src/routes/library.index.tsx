import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { useSiteLang } from "@/lib/use-site-lang";

export const Route = createFileRoute("/library/")({
  component: LibraryLanding,
});

const SECTIONS = [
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
        <section id="library-certifications-entry" aria-labelledby="library-certifications-entry-heading"
          lang={isAR ? "ar" : "en"} dir={isAR ? "rtl" : "ltr"}
          className="mt-5 min-w-0 overflow-hidden rounded-2xl border border-[#A88765]/35 bg-[#FCFBF9] text-[#1C1B19]">
          <h2 id="library-certifications-entry-heading" className="flex min-w-0 items-center gap-2 bg-[#1C1B19] px-4 py-3 font-display text-xl font-bold text-[#F5F1EB]">
            <GraduationCap aria-hidden="true" className="size-5 shrink-0 text-[#d6b38f]" />
            {isAR ? "الشهادات المهنية" : "Professional Certifications"}
          </h2>
          <div className="p-4">
            <p className="text-sm leading-6">{isAR ? "مسار DipIFR ودليل المعايير وفهرس المصطلحات، ومنهج CMA في مكان واحد." : "Find DipIFR, the standards and Terminology Index, and the CMA curriculum in one place."}</p>
            <Link to="/library/certifications" data-library-certifications-link
              className="mt-2 inline-flex min-h-11 max-w-full items-center rounded-lg border border-[#A88765]/45 px-3 text-sm font-bold text-[#634932] underline underline-offset-4 hover:bg-[#F5F1EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              {isAR ? "افتح الشهادات المهنية" : "Open professional certifications"}
            </Link>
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
