import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, FileCheck2, GraduationCap, List, Scale, ArrowRight } from "lucide-react";
import { useLibLang } from "@/lib/library-language-context";

export const Route = createFileRoute("/library/certifications")({
  head: () => ({
    meta: [{ title: "الشهادات المهنية | Professional Certifications — Ahmed Elmadani" }],
    links: [{ rel: "canonical", href: "https://ahmedelmadni.com/library/certifications" }],
  }),
  component: CertificationsLanding,
});

// One clear path per row. Standards first — the recommended place to start —
// then the question bank, then the past exams. Everything else is secondary.
const ifrsPaths = [
  {
    id: "standards",
    Icon: Scale,
    to: "/library/standards",
    hash: undefined,
    ar: "ابدأ بالمعايير",
    en: "Start with the standards",
    descAr: "شرح كل معيار: التعريفات والنطاق والاعتراف والقياس والأمثلة المحلولة.",
    descEn: "Each standard explained: definitions, scope, recognition, measurement and worked examples.",
    primary: true,
  },
  {
    id: "bank",
    Icon: BookOpen,
    to: "/library/dipifr-exams",
    hash: "question-bank",
    ar: "بنك الأسئلة",
    en: "Question bank",
    descAr: "أسئلة مصنّفة حسب المعيار مع الحل النموذجي.",
    descEn: "Questions sorted by standard, each with a model answer.",
    primary: false,
  },
  {
    id: "exams",
    Icon: FileCheck2,
    to: "/library/dipifr-exams",
    hash: undefined,
    ar: "الامتحانات والمحاكاة",
    en: "Exams and mocks",
    descAr: "امتحانات ACCA السابقة ونماذج المحاكاة بإجابات نموذجية وتقييم ذاتي.",
    descEn: "ACCA past exams and mock papers with model answers and self-assessment.",
    primary: false,
  },
] as const;

const panel = "min-w-0 overflow-hidden rounded-2xl border border-[#A88765]/35 bg-[#FCFBF9] text-[#1C1B19]";
const bar = "flex min-w-0 items-center gap-2 bg-[#1C1B19] px-4 py-3 font-bold text-[#F5F1EB]";
const icon = "size-5 shrink-0 text-[#d6b38f]";
const quietLink =
  "inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-bold text-[#634932] no-underline hover:bg-[#f6eee2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#956532]";

function CertificationsLanding() {
  const lang = useLibLang();
  const ar = lang === "ar";
  return (
    <section
      id="library-certifications"
      lang={lang}
      dir={ar ? "rtl" : "ltr"}
      aria-labelledby="library-certifications-title"
      className="mx-auto min-w-0 max-w-5xl space-y-5 px-4 py-6 sm:px-6"
    >
      <header className="rounded-[1.75rem] border border-[#A88765]/35 bg-[#1C1B19] px-5 py-5 text-[#FCFBF9]">
        <p className="mb-2 flex min-w-0 items-center gap-2 text-sm font-bold text-[#d6b38f]">
          <GraduationCap aria-hidden="true" className={icon} />
          {ar ? "المكتبة المحاسبية" : "Accounting library"}
        </p>
        <h1 id="library-certifications-title" className="font-display text-3xl font-black leading-tight sm:text-4xl">
          {ar ? "الشهادات المهنية" : "Professional Certifications"}
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-7 text-[#D8D1C8] sm:text-base">
          {ar ? "اختر المسار الذي تذاكره: IFRS أو CMA." : "Choose the track you are studying: IFRS or CMA."}
        </p>
      </header>

      {/* IFRS / DipIFR */}
      <section id="dipifr-library-entry" aria-labelledby="dipifr-library-entry-heading" className={panel}>
        <h2 id="dipifr-library-entry-heading" className={bar}>
          <BookOpen aria-hidden="true" className={icon} />
          {ar ? "IFRS — دبلومة التقرير المالي الدولي (DipIFR)" : "IFRS — Diploma in International Financial Reporting (DipIFR)"}
        </h2>
        <div className="space-y-3 p-3 sm:p-5">
          <p className="text-sm leading-7 text-[#4b4036]">
            {ar
              ? "ابدأ بالمعايير لتذاكر المفاهيم، ثم تدرّب ببنك الأسئلة والامتحانات السابقة."
              : "Begin with the standards to learn the concepts, then practise with the question bank and past exams."}
          </p>
          <ul className="grid min-w-0 gap-3">
            {ifrsPaths.map(({ id, Icon, to, hash, ar: titleAr, en, descAr, descEn, primary }) => (
              <li key={id} className="min-w-0">
                <Link
                  to={to}
                  hash={hash}
                  data-dipifr-library-link={id}
                  className={`group flex h-full items-center gap-3 rounded-2xl border p-4 no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#956532] ${
                    primary
                      ? "border-[#c7ac89] bg-[#f6eee2] hover:border-[#97704b]"
                      : "border-[#e2dcd4] bg-white hover:border-[#97704b] hover:bg-[#faf8f5]"
                  }`}
                >
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-xl ${
                      primary ? "bg-[#60462f] text-white" : "bg-[#f5f1eb] text-[#634932]"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                    <h3 className="flex items-center gap-2 font-bold leading-7 text-[#261f19]">
                      {ar ? titleAr : en}
                      {primary && (
                        <span className="rounded-full bg-[#60462f] px-2 py-0.5 text-[11px] font-bold text-white">
                          {ar ? "ابدأ هنا" : "Start here"}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#605548]">{ar ? descAr : descEn}</p>
                  </div>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-[#79593b] rtl:rotate-180" />
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/library/glossary" data-dipifr-library-link="glossary" className={quietLink}>
            <List aria-hidden="true" className="size-4 shrink-0" />
            {ar ? "فهرس المصطلحات" : "Terminology Index"}
          </Link>
        </div>
      </section>

      {/* CMA */}
      <section id="cma-certification-entry" aria-labelledby="cma-certification-title" className={panel}>
        <h2 id="cma-certification-title" className={bar}>
          <GraduationCap aria-hidden="true" className={icon} />
          {ar ? "CMA — محاسب إداري معتمد" : "CMA — Certified Management Accountant"}
        </h2>
        <div className="space-y-3 p-3 sm:p-5">
          <p className="text-sm leading-7 text-[#4b4036]">
            {ar ? "منهج الجزأين الأول والثاني مع الدروس والتدريبات." : "The Parts 1 and 2 curriculum, with lessons and practice."}
          </p>
          <Link
            to="/library/cma"
            data-certification-cma-link
            data-dipifr-library-link="cma"
            className="group flex items-center gap-3 rounded-2xl border border-[#c7ac89] bg-[#f6eee2] p-4 no-underline transition-colors hover:border-[#97704b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#956532]"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#60462f] text-white">
              <GraduationCap aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
              <h3 className="font-bold leading-7 text-[#261f19]">{ar ? "افتح منهج CMA" : "Open the CMA curriculum"}</h3>
              <p className="mt-1 text-sm leading-6 text-[#605548]">
                {ar ? "الدروس والملخصات والتدريبات للجزأين." : "Lessons, summaries and practice for both parts."}
              </p>
            </div>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-[#79593b] rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </section>
  );
}
