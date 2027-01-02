import { GlobalBackButton } from "@/components/GlobalBackButton";
import { LibraryFooter } from "@/components/library/LibraryFooter";
import { useSiteLang } from "@/lib/use-site-lang";
import "@/components/library/accounting-library-link-style.css";
import { createFileRoute, Link, Outlet, useChildMatches } from "@tanstack/react-router";
import { createContext, useContext, useCallback, useEffect, useState } from "react";
import {
  Home,
  Languages,
  BookMarked,
  Video,
  FileText,
  FolderOpen,
  GraduationCap,
  Maximize2,
  Minimize2,
  Menu,
} from "lucide-react";
import { type Lang } from "@/lib/i18n";
import { isDipIfrExamWorkspace, resolveLibraryLanguage, studySectionForPath, useLibraryStudyLanguage } from "@/lib/library-study-language";
import { StudyNotebook } from "@/components/library/StudyNotebook";
import { LibLangCtx } from "@/lib/library-language-context";

export const Route = createFileRoute("/library")({
  head: () => {
    const url = "https://ahmedelmadni.com/library";
    return {
      meta: [
        { title: "المكتبة المحاسبية | Accounting Library — Ahmed Elmadani" },
        {
          name: "description",
          content:
            "مكتبة احترافية لأفضل كورسات وكتب ومقالات المحاسبة من مصادر موثوقة - IFRS، CMA، CPA، SOCPA، VAT والمزيد.",
        },
        { property: "og:title", content: "المكتبة المحاسبية | Accounting Library" },
        {
          property: "og:description",
          content: "A curated library of the best accounting courses, books & articles.",
        },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Accounting Library — Ahmed Elmadani" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "المكتبة المحاسبية | Accounting Library",
            url,
            inLanguage: "ar-SA",
            description:
              "مكتبة احترافية لأفضل كورسات وكتب ومقالات وقوالب المحاسبة من مصادر موثوقة.",
            isPartOf: { "@id": "https://ahmedelmadni.com/#website" },
          }),
        },
      ],
    };
  },

  component: LibraryLayout,
});

export { useLibLang } from "@/lib/library-language-context";

const SITE_LINKS = [
  { to: "/about", ar: "من أنا", en: "About" },
  { to: "/services", ar: "الخدمات", en: "Services" },
  { to: "/tools", ar: "الأدوات", en: "Tools" },
  { to: "/contact", ar: "تواصل معي", en: "Contact" },
  { to: "/request-service", ar: "اطلب خدمة", en: "Request Service" },
] as const;

const FocusCtx = createContext<boolean>(false);
export function useLibFocus(): boolean {
  return useContext(FocusCtx);
}

function LibraryLayout() {
  const [siteLang, setSiteLang] = useSiteLang();
  const [studyLanguages, setStudyLanguage] = useLibraryStudyLanguage();
  const [focus, setFocus] = useState(false);
  const [notebookWidth, setNotebookWidth] = useState(370);
  const matches = useChildMatches();
  const path = matches[matches.length - 1]?.pathname ?? "/library";
  // Visibility is intentionally transient, never restored from saved notes.
  // A new study page starts closed, including client-side navigation.
  const [notebook, setNotebook] = useState({ path, open: false });
  if (notebook.path !== path) setNotebook({ path, open: false });
  const notebookOpen = notebook.path === path && notebook.open;
  const setNotebookOpen = useCallback((open: boolean) => {
    setNotebook({ path, open });
  }, [path]);
  const studySection = studySectionForPath(path);
  const examWorkspace = isDipIfrExamWorkspace(path);
  const lang = resolveLibraryLanguage(path, siteLang, studyLanguages);
  const isRTL = lang === "ar";

  // Scoped study-language changes also update accessibility metadata, without
  // changing the language selection of the rest of the portfolio.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    return () => {
      document.documentElement.lang = siteLang;
      document.documentElement.dir = siteLang === "ar" ? "rtl" : "ltr";
    };
  }, [lang, isRTL, siteLang]);

  function toggleLibraryLanguage() {
    // The exam workspace is independently Arabic-first; it has no language toggle.
    if (examWorkspace) return;
    if (studySection) {
      setStudyLanguage(studySection, lang === "en" ? "ar" : "en");
    } else {
      setSiteLang(lang === "en" ? "ar" : "en");
    }
  }
  const inCertifications = /^\/library\/(certifications|standards|glossary|cma|dipifr-exams)(?:\/|$)/.test(path);
  const current = inCertifications ? "certifications"
    : path.includes("/library/books") ? "books"
    : path.includes("/library/templates") ? "templates"
    : path.includes("/library/articles") ? "articles" : "courses";
  const ShellHeading = /^\/library\/(certifications|standards|glossary)(?:\/|$)/.test(path) ? "div" : "h1";

  const tabs: {
    id: "certifications" | "courses" | "books" | "articles" | "templates";
    ar: string;
    en: string;
    Icon: typeof Video;
    to: "/library/certifications" | "/library/courses" | "/library/books" | "/library/articles" | "/library/templates";
  }[] = [
    {
      id: "certifications",
      ar: "الشهادات المهنية",
      en: "Professional Certifications",
      Icon: GraduationCap,
      to: "/library/certifications",
    },
    { id: "articles", ar: "المقالات", en: "Articles", Icon: FileText, to: "/library/articles" },
    { id: "courses", ar: "الكورسات", en: "Courses", Icon: Video, to: "/library/courses" },
    {
      id: "books",
      ar: "كتب ومراجع",
      en: "Books & References",
      Icon: BookMarked,
      to: "/library/books",
    },
    {
      id: "templates",
      ar: "نماذج جاهزة",
      en: "Templates",
      Icon: FolderOpen,
      to: "/library/templates",
    },
  ];

  return (
    <LibLangCtx.Provider value={lang}>
      <FocusCtx.Provider value={focus}>
        <div dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-[#151412] text-[#FCFBF9] accounting-library-no-underlines">
            {(focus && !examWorkspace) && <header className="flex px-3 py-1 print:hidden"><GlobalBackButton library /></header>}
            {!focus && !examWorkspace && (
              <header
                data-library-header
                className="sticky top-0 z-40 border-b border-[#A88765]/20 bg-[#151412]/85 backdrop-blur-xl"
              >
                <div className="flex h-16 w-full min-w-0 items-center justify-between gap-2 px-3 sm:px-8 lg:px-16">
                  <div className="flex shrink-0 items-center gap-2">
                  <GlobalBackButton library />
                  <Link
                    aria-label={lang === "ar" ? "الرئيسية" : "Home"}
                    to="/"
                    className="inline-flex items-center gap-2 rounded-full border border-[#A88765]/40 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-[#c9a986] transition-all hover:bg-[#A88765]/15"
                  >
                    <span className="hidden sm:inline">{lang === "ar" ? "الرئيسية" : "Home"}</span>
                    <Home className="size-3.5" />
                  </Link>
                  </div>
                  <ShellHeading className="min-w-0 flex-1 text-center text-xs font-extrabold leading-tight text-[#c9a986] sm:text-sm sm:tracking-wide">
                    {lang === "ar" ? "المكتبة المحاسبية" : "Accounting Library"}
                  </ShellHeading>
                  <div className="flex shrink-0 items-center gap-2">
                    <details key={path} data-library-site-menu className="relative">
                      <summary
                        aria-label={lang === "ar" ? "أقسام الموقع" : "Site sections"}
                        className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full border border-[#A88765]/40 bg-white/[0.04] text-[#c9a986] [&::-webkit-details-marker]:hidden"
                      >
                        <Menu className="size-4" aria-hidden="true" />
                      </summary>
                      <nav
                        aria-label={lang === "ar" ? "أقسام الموقع" : "Site sections"}
                        className="absolute end-0 top-11 z-50 grid w-52 gap-1 rounded-2xl border border-[#A88765]/30 bg-[#1C1B19] p-2 shadow-xl shadow-black/40"
                      >
                        {SITE_LINKS.map((link) => (
                          <Link
                            key={link.to}
                            to={link.to}
                            className="flex min-h-11 items-center rounded-xl px-3 text-sm font-bold text-[#F5F1EB] hover:bg-[#A88765]/15"
                          >
                            {link[lang]}
                          </Link>
                        ))}
                      </nav>
                    </details>
                  <button
                    onClick={toggleLibraryLanguage}
                    className="inline-flex items-center gap-2 rounded-full border border-[#A88765]/40 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-[#c9a986] transition-all hover:bg-[#A88765]/15"
                    aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
                    title={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
                  >
                    <Languages className="size-3.5" />
                    {lang === "ar" ? "English" : "العربية"}
                  </button>
                  </div>
                </div>
              </header>
            )}

            {!focus && !examWorkspace && (
              <div
                data-library-tabs
                className="w-full px-4 sm:px-8 lg:px-16 mt-6 "
              >
                <div className="flex min-w-0 flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#A88765]/20 bg-[#1C1B19] p-1.5 backdrop-blur-xl sm:mx-auto sm:w-fit sm:rounded-full">
                  {tabs.map(({ id, ar, en, Icon, to }) => {
                    const active = current === id;
                    return (
                      <Link
                        key={id}
                        to={to}
                        aria-current={active ? (id === "certifications" && path !== to ? "location" : "page") : undefined}
                        className={`inline-flex min-h-10 max-w-full items-center gap-2 rounded-full px-3 sm:px-5 py-2 text-xs font-bold transition-all ${
                          active
                            ? "bg-gradient-to-br from-[#c2a079] to-[#7c6045] text-[#1C1B19] shadow-lg shadow-[#4A3023]/30"
                            : "text-[#D8D1C8] hover:text-[#c9a986]"
                        }`}
                      >
                        <Icon className="size-3.5" aria-hidden="true" />
                        {lang === "ar" ? ar : en}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

          {/* Study content and notebook share one responsive split view.
              This is a sibling panel inside the lesson, never another route/page. */}
          <div
            data-study-split={studySection ? "lesson-and-notebook" : undefined}
            className={studySection ? "min-[900px]:grid min-[900px]:items-start" : ""}
            style={studySection ? {
              gridTemplateColumns: notebookOpen
                ? `minmax(0, 1fr) min(${notebookWidth}px, 42vw)`
                : "minmax(0, 1fr)",
            } : undefined}
          >
            <div className="min-w-0" data-study-main>
              <Outlet />
            </div>
            {studySection && (
              <StudyNotebook
                section={studySection}
                lang={lang}
                open={notebookOpen}
                onOpenChange={setNotebookOpen}
                dockWidth={notebookWidth}
                onDockWidthChange={setNotebookWidth}
                focus={focus}
              />
            )}
          </div>

          {!focus && !examWorkspace && <LibraryFooter lang={lang} />}

          {focus && studySection && (
            <button
              type="button"
              onClick={toggleLibraryLanguage}
              aria-label={lang === "ar" ? "Switch study language to English" : "تبديل لغة الدراسة إلى العربية"}
              className="fixed bottom-20 left-6 z-[60] inline-flex min-h-10 items-center gap-2 rounded-full border border-[#A88765]/45 bg-[#1C1B19]/90 px-4 py-2 text-xs font-bold text-[#c9a986] shadow-xl shadow-black/40 backdrop-blur-xl transition hover:bg-[#A88765]/15"
            >
              <Languages className="size-3.5" />
              {lang === "ar" ? "English" : "العربية"}
            </button>
          )}

          {!examWorkspace && <button
            type="button"
            onClick={() => setFocus((f) => !f)}
            aria-pressed={focus}
            title={
              lang === "ar"
                ? focus
                  ? "إنهاء وضع التركيز"
                  : "وضع التركيز"
                : focus
                  ? "Exit Focus"
                  : "Focus Mode"
            }
            className="fixed bottom-6 left-6 z-[60] inline-flex items-center gap-2 rounded-full border border-[#A88765]/45 bg-[#1C1B19]/90 px-4 py-2.5 text-xs font-bold text-[#c9a986] shadow-xl shadow-black/40 backdrop-blur-xl transition-all hover:scale-105 hover:bg-[#A88765]/15"
          >
            {focus ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
            <span className="hidden sm:inline">
              {lang === "ar"
                ? focus
                  ? "إنهاء التركيز"
                  : "وضع التركيز"
                : focus
                  ? "Exit Focus"
                  : "Focus Mode"}
            </span>
          </button>}
        </div>
      </FocusCtx.Provider>
    </LibLangCtx.Provider>
  );
}
