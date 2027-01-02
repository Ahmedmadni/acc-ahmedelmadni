import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCanGoBack, useRouter, useRouterState } from "@tanstack/react-router";
import { readStudyLanguage, resolveLibraryLanguage } from "@/lib/library-study-language";

type SiteFallback = "/" | "/library" | "/library/standards" | "/library/certifications" | "/library/articles" | "/tools";

function fallbackFor(pathname: string): SiteFallback | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return null;
  if (path.startsWith("/library/standards/") || path === "/library/glossary") return "/library/standards";
  if (path === "/library/cma" || path === "/library/dipifr-exams") return "/library/certifications";
  if (path.startsWith("/library/")) return "/library";
  // The historical /knowledge index redirects to the active article catalogue.
  if (path.startsWith("/knowledge/")) return "/library/articles";
  if (path.startsWith("/tools/")) return "/tools";
  return "/";
}

// The browser Navigation API exposes only contiguous same-origin entries.
// Where unavailable, the TanStack router's own history index is the safe
// fallback, never window.history.length or document.referrer.
type BrowserEntry = { index: number; url: string | null };
type BrowserNavigation = { currentEntry: BrowserEntry | null; entries(): BrowserEntry[]; canGoBack: boolean };

function browserCanGoBackWithinSite(): boolean | null {
  if (typeof window === "undefined") return null;
  const navigation = (window as Window & { navigation?: BrowserNavigation }).navigation;
  if (!navigation || typeof navigation.entries !== "function") return null;
  try {
    const current = navigation.currentEntry;
    if (!navigation.canGoBack || !current || current.index <= 0) return false;
    const previous = navigation.entries().find((entry) => entry.index === current.index - 1);
    return !!previous?.url && new URL(previous.url).origin === window.location.origin;
  } catch {
    return false;
  }
}

export function GlobalBackButton({ library = false, beforeBack }: { library?: boolean; beforeBack?: () => boolean }) {
  const router = useRouter();
  const routerCanGoBack = useCanGoBack();
  const location = useRouterState({ select: (state) => state.location });
  const [browserBack, setBrowserBack] = useState<boolean | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isArabic, setIsArabic] = useState(true);
  const inFlight = useRef(false);
  const fallback = fallbackFor(location.pathname);

  // Match the same persisted, route-scoped language as the library. The
  // document attributes are a change signal, not the source of truth: page
  // effects can briefly set competing direction values during hydration.
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      try {
        const read = (key: string) => window.localStorage.getItem(key);
        const siteLang = read("global-lang") === "en" ? "en" : "ar";
        const studyLanguages = { cma: readStudyLanguage("cma", read), standards: readStudyLanguage("standards", read) };
        setIsArabic(resolveLibraryLanguage(location.pathname, siteLang, studyLanguages) === "ar");
      } catch {
        setIsArabic(root.dir !== "ltr");
      }
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["dir", "lang"] });
    window.addEventListener("site-lang-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("site-lang-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, [location.pathname]);

  useEffect(() => {
    setBrowserBack(browserCanGoBackWithinSite());
    setMounted(true);
    inFlight.current = false;
  }, [location.href, location.state, routerCanGoBack]);

  const canGoBack = browserBack ?? routerCanGoBack;
  const atHomeWithoutHistory = !canGoBack && !fallback;

  function goBack() {
    if (inFlight.current || (beforeBack && !beforeBack())) return;
    const actualBrowserBack = browserCanGoBackWithinSite();
    if (actualBrowserBack ?? router.history.canGoBack()) {
      inFlight.current = true;
      // Preserve the router's normal history behavior for client-side links.
      // A verified same-origin full document traversal is also safe.
      if (router.history.canGoBack()) router.history.back();
      else window.history.back();
      // A router blocker or cancelled traversal must not leave the button inert.
      window.setTimeout(() => { inFlight.current = false; }, 1000);
      return;
    }
    if (fallback) {
      inFlight.current = true;
      // Replacing a directly opened child page prevents a back-button loop.
      void router.navigate({ to: fallback, replace: true }).finally(() => { inFlight.current = false; });
    } else {
      // The homepage has no parent. Keep Back visible and return to its top
      // without inventing a history entry or navigating outside the site.
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }

  // During route transitions the old layout may briefly remain mounted.
  // Its Back must not compete with the new page header.
  if (library !== /^\/library(?:\/|$)/.test(location.pathname)) return null;
  // The homepage shows the full navigation bar, so a back control there is
  // redundant; it is intentionally omitted.
  if (!library && (location.pathname.replace(/\/+$/, "") || "/") === "/") return null;
  const Icon = isArabic ? ArrowRight : ArrowLeft;
  const control = (
    <button
      type="button"
      data-site-back
      data-site-back-action={atHomeWithoutHistory ? "home-top" : "navigate"}
      disabled={!mounted}
      lang={isArabic ? "ar" : "en"}
      dir={isArabic ? "rtl" : "ltr"}
      title={atHomeWithoutHistory
        ? (isArabic ? "الرجوع إلى أعلى الصفحة الرئيسية" : "Return to the top of the homepage")
        : (isArabic ? "الرجوع إلى الصفحة السابقة داخل الموقع" : "Go back to the previous page in this site")}
      aria-label={isArabic ? "رجوع" : "Back"}
      onClick={goBack}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-[#A88765]/40 bg-white/[0.04] text-[#c9a986] no-underline transition-colors hover:border-[#c9a986] hover:bg-[#A88765]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a986] print:hidden"
    >
      <Icon className="size-5 shrink-0" aria-hidden="true" data-site-back-arrow={isArabic ? "right" : "left"} />
    </button>
  );
  return library ? control : <header className="relative z-[55] flex bg-[#151412] px-4 py-2 print:hidden">{control}</header>;
}
