import { useSiteLang } from "@/lib/use-site-lang";
import { useEffect } from "react";
import { Navbar, Footer, BottomActions } from "@/components/home/SiteChrome";
import type { Lang } from "@/lib/i18n";

export function SubPageShell({ children }: { children: (lang: Lang) => React.ReactNode }) {
  const [lang, setLang] = useSiteLang();
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  return (
    // EFL sub-route foundation: a calm deep-charcoal base (matches the homepage
    // body / footer #151412) replaces the retired navy cinematic-bg + animated
    // aurora + cinematic-grid. No infinite motion, no glow. Individual route
    // identities (About cinematic, Services, Request) sit on top of this base.
    <div className="relative min-h-screen bg-[#151412] antialiased" style={{ color: "var(--fg)" }}>
      <Navbar lang={lang} onToggle={() => setLang((l) => (l === "ar" ? "en" : "ar"))} />
      <main className="pt-20 sm:pt-24 lg:pt-28">{children(lang)}</main>
      <BottomActions lang={lang} />
      <Footer lang={lang} />
    </div>
  );
}
