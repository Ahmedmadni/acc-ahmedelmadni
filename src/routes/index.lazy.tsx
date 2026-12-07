import { useSiteLang } from "@/lib/use-site-lang";
import { Navbar, Footer, FloatingSocial } from "@/components/home/SiteChrome";
import { Experience, Skills, Contact } from "@/components/home/ProfileSections";
import "../styles.css";
import { createLazyFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState, lazy, Suspense } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type { Transition, Variants } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Calculator,
  Car,
  ChevronRight,
  BookOpen,
  Facebook,
  FileText,
  Ghost,
  GraduationCap,
  Instagram,
  Languages,
  Lightbulb,
  LineChart,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessagesSquare,
  Phone,
  PieChart,
  Plus,
  Quote,
  Share2,
  ShieldCheck,
  Star,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import heroBg from "@/assets/hero-finance-bg.webp";
import dashboardImg from "@/assets/finance-dashboard.webp";
import deskImg from "@/assets/accountant-desk.webp";
import beforeAfterImg from "@/assets/before-after.webp";
import servicesBg from "@/assets/services-bg.webp";
import mascotWhatsapp from "@/assets/mascot-whatsapp.webp";
import mascotLinkedin from "@/assets/mascot-linkedin.webp";
import mascotFacebook from "@/assets/mascot-facebook.webp";
import mascotInstagram from "@/assets/mascot-instagram.webp";
import heroImg from "@/assets/ahmed-elmadni-hero.webp";
import heroPortrait from "@/assets/hero-portrait.webp";
import mascotSnapchat from "@/assets/mascot-snapchat.webp";
import mascotPhone from "@/assets/mascot-phone.webp";
import mascotEmail from "@/assets/mascot-email.webp";
import vatLogo from "@/assets/vat-logo.png.asset.json";
import { RevealHeadline } from "@/components/home/RevealHeadline";
import { CvDownloadLink } from "@/components/CvDownloadLink";
import { EASE, useMotionSafe } from "@/lib/motion";

import { t, type Lang } from "@/lib/i18n";
import { playClick, playHover, playIntro } from "@/lib/sound";
const AIAssistant = lazy(() =>
  import("@/components/AIAssistant").then((m) => ({ default: m.AIAssistant })),
);
const ServiceModal = lazy(() => import("@/components/home/ServiceModal"));
const SkillModal = lazy(() => import("@/components/home/SkillModal"));
const EidBanner = lazy(() => import("@/components/home/EidBanner"));
const TopicsAndVideos = lazy(() => import("@/components/home/TopicsAndVideos"));
const FeaturedTools = lazy(() => import("@/components/home/FeaturedTools"));
const NewsTicker = lazy(() => import("@/components/home/NewsTicker"));
const SiteSearch = lazy(() => import("@/components/home/SiteSearch"));
const SoftwareEcosystem = lazy(() =>
  import("@/components/home/SoftwareEcosystem").then((m) => ({ default: m.SoftwareEcosystem })),
);
const DigitalServiceDetails = lazy(() =>
  import("@/components/home/DigitalServiceDetails").then((m) => ({ default: m.DigitalServiceDetails })),
);
const ServicesEditorial = lazy(() =>
  import("@/components/home/ServicesEditorial").then((m) => ({ default: m.ServicesEditorial })),
);
const AboutMe = lazy(() =>
  import("@/components/home/AboutMe").then((m) => ({ default: m.AboutMe })),
);
const FeaturedProjects = lazy(() =>
  import("@/components/home/FeaturedProjects").then((m) => ({ default: m.FeaturedProjects })),
);
const DigitalExpertise = lazy(() =>
  import("@/components/home/DigitalExpertise").then((m) => ({ default: m.DigitalExpertise })),
);
import type { ServiceItem } from "@/components/home/ServiceModal";
import type { SkillItem } from "@/components/home/SkillModal";
import { Link as RouterLink, useRouterState } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/")({ component: Index });
/** Hijri date check: returns true between 5 and 15 of Dhul-Hijjah (month 12). */
function isEidSeason(): boolean {
  try {
    const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    }).formatToParts(new Date());
    const day = Number(parts.find((p) => p.type === "day")?.value);
    const month = Number(parts.find((p) => p.type === "month")?.value);
    return month === 12 && day >= 5 && day <= 15;
  } catch {
    return false;
  }
}

/**
 * Wraps an outgoing section so it reads as a stable background layer while
 * the next section slides over it (Services → Software, Phase M2/P0). Native
 * `position: sticky` does the actual "cover" — it pins the section at the
 * viewport top only for the scroll range spanning its own box height, then
 * releases naturally once the next section's opaque background reaches it.
 *
 * The handoff reads as a "sheet lifting into place" rather than a haze: a
 * small scroll-linked scale-down sells the outgoing section receding, and a
 * crisp, well-defined shadow band (not a translucent wash) grows in along
 * its bottom edge to sell the incoming section casting a shadow as it slides
 * over — a black overlay across the whole section previously blended with
 * the next section's own top fade into a muddy, foggy handoff; a bounded
 * shadow strip stays legible instead. Desktop/tablet only (`lg:` and up) and
 * skipped entirely under reduced motion — mobile keeps plain document flow,
 * per the "no cinematic effect on small screens" requirement.
 */
function StickyOutgoingLayer({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { reduce } = useMotionSafe();
  const [cinematic, setCinematic] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setCinematic(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCinematic(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);
  const shadowOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (reduce || !cinematic) {
    return <div ref={ref}>{children}</div>;
  }

  return (
    <div ref={ref} className="sticky top-0 z-0">
      <motion.div style={{ scale }}>{children}</motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F0E0D]/45 to-transparent"
        style={{ opacity: shadowOpacity }}
      />
    </div>
  );
}

function Index() {
  const [lang, setLang] = useSiteLang();

  const [skillModal, setSkillModal] = useState<SkillItem | null>(null);
  const [serviceModal, setServiceModal] = useState<ServiceItem | null>(null);
  const [eidOpen, setEidOpen] = useState<boolean>(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const { reduce } = useMotionSafe();

  const dir = lang === "ar" ? "rtl" : "ltr";
  const isRTL = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  useEffect(() => {
    if (!isEidSeason()) return;
    try {
      const k = "eid-banner-dismissed";
      if (sessionStorage.getItem(k) !== "1") setEidOpen(true);
    } catch {
      setEidOpen(true);
    }
  }, []);

  const dismissEid = () => {
    setEidOpen(false);
    try {
      sessionStorage.setItem("eid-banner-dismissed", "1");
    } catch {
      /* ignore */
    }
  };

  const VAT_MONTHS = [0, 3, 6, 9];
  const currentMonth = new Date().getMonth();
  const isVatSeason = VAT_MONTHS.includes(currentMonth);
  const VAT_QUARTER: Record<number, string> = {
    0: "الربع الرابع",
    3: "الربع الأول",
    6: "الربع الثاني",
    9: "الربع الثالث",
  };
  const [showVatBanner, setShowVatBanner] = useState(false);
  const dismissBanner = () => {
    sessionStorage.setItem("vat_banner_dismissed", "1");
    setShowVatBanner(false);
  };

  useEffect(() => {
    if (!isVatSeason) return;
    try {
      if (sessionStorage.getItem("vat_banner_dismissed") !== "1") setShowVatBanner(true);
    } catch {
      setShowVatBanner(true);
    }
  }, [isVatSeason]);

  useEffect(() => {
    let played = false;
    const trigger = () => {
      if (played) return;
      played = true;
      playIntro();
      window.removeEventListener("pointerdown", trigger);
      window.removeEventListener("keydown", trigger);
      window.removeEventListener("scroll", trigger);
    };
    const tm = setTimeout(() => {
      try {
        playIntro();
        played = true;
      } catch {
        /* ignore */
      }
    }, 1400);
    window.addEventListener("pointerdown", trigger);
    window.addEventListener("keydown", trigger);
    window.addEventListener("scroll", trigger);
    return () => {
      clearTimeout(tm);
      window.removeEventListener("pointerdown", trigger);
      window.removeEventListener("keydown", trigger);
      window.removeEventListener("scroll", trigger);
    };
  }, []);

  const toggleLang = () => {
    playClick();
    setLang((l) => (l === "ar" ? "en" : "ar"));
  };

  return (
    <div className="relative min-h-screen antialiased" style={{ color: "var(--fg)" }}>
      <AnimatePresence>
        {showVatBanner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.35, ease: EASE.out }}
            className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: reduce ? 0.15 : 0.4, ease: EASE.out }}
              className="relative w-full max-w-md rounded-2xl border border-[#A88765]/40 bg-[#1C1B19] overflow-hidden shadow-2xl shadow-[#4A3023]/20"
            >
              {/* Bronze top bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#7c6045] via-[#c9a986] to-[#7c6045]" />
              {/* Close button */}
              <button
                onClick={dismissBanner}
                aria-label={lang === "ar" ? "إغلاق" : "Close"}
                className="absolute top-3 end-3 flex items-center justify-center w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 transition text-white"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="p-6 text-center">
                {/* VAT Logo */}
                <div className="mx-auto mb-4 w-16 h-16 rounded-xl overflow-hidden border border-[#A88765]/30 shadow-lg shadow-[#4A3023]/10">
                  <div className="w-full h-[60%] bg-[#0a4d2e] flex items-center justify-center">
                    <span className="text-white font-black text-[8px] leading-tight text-center">
                      ضريبة
                      <br />
                      القيمة
                      <br />
                      المضافة
                    </span>
                  </div>
                  <div className="w-full h-[40%] bg-[#c9a227] flex items-center justify-center">
                    <span className="text-white font-black text-xs tracking-widest">VAT</span>
                  </div>
                </div>
                {/* Pulse badge */}
                <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-400/10 px-3 py-1 text-[10px] font-bold text-amber-300 mb-3">
                  <span className="relative flex h-2 w-2">
                    <span className="motion-reduce:animate-none animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                  </span>
                  تنبيه موسمي — الآن
                </div>
                {/* Heading */}
                <h2 className="font-display text-xl font-black text-white mb-2 leading-tight">
                  موعد إقرار ضريبة
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c9a986] to-[#7c6045]">
                    القيمة المضافة
                  </span>
                </h2>
                {/* Quarter label */}
                <p className="text-sm text-[var(--fg-soft)] mb-1">
                  إقرار {VAT_QUARTER[currentMonth]} — يجب التقديم قبل نهاية الشهر
                </p>
                <p className="text-xs text-[var(--fg-soft)]/70 mb-6">
                  احمِ منشأتك من الغرامات — تقديم احترافي عبر منصة زاتكا
                </p>
                {/* CTA Buttons */}
                <div className="flex flex-col gap-2">
                  <a
                    href="/request-service?service=vat-filing"
                    onClick={dismissBanner}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#c2a079] to-[#7c6045] py-3 text-sm font-black text-[#1C1B19] hover:scale-105 transition-transform shadow-lg shadow-[#4A3023]/30"
                  >
                    ⚡ اطلب الخدمة الآن
                  </a>
                  <button
                    onClick={dismissBanner}
                    className="w-full rounded-full border border-white/15 py-2.5 text-xs font-bold text-[var(--fg-soft)] hover:bg-white/5 transition"
                  >
                    ليس الآن — إغلاق
                  </button>
                </div>
                {/* Trust line */}
                <p className="mt-4 text-[10px] text-[var(--fg-soft)]/50">
                  أحمد المدني · محاسب أول معتمد · الرياض
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        style={{ scaleX, transformOrigin: isRTL ? "right" : "left" }}
        className="fixed top-0 left-0 right-0 z-[100] h-[2px] bg-gradient-to-r from-[#c2a079] via-[#A88765] to-[#76543F]"
      />

      <Navbar lang={lang} onToggle={toggleLang} />

      <main className="homepage-layout relative z-10">
        <Hero lang={lang} />
        <Suspense fallback={null}>
          <NewsTicker lang={lang} />
        </Suspense>
        <Suspense fallback={null}>
          <AboutMe lang={lang} />
        </Suspense>
        <Suspense fallback={null}>
          <DigitalExpertise lang={lang} />
        </Suspense>
        <Suspense fallback={null}>
          <FeaturedProjects lang={lang} />
        </Suspense>
        <Suspense fallback={null}>
          <DigitalServiceDetails lang={lang} />
        </Suspense>
        <Suspense fallback={null}>
          <ServicesEditorial lang={lang} onOpen={setServiceModal} />
        </Suspense>
        <Suspense fallback={null}>
          <SoftwareEcosystem lang={lang} />
        </Suspense>
        <Suspense fallback={null}>
          <TopicsAndVideos lang={lang} />
        </Suspense>
        <Suspense fallback={null}>
          <FeaturedTools lang={lang} />
        </Suspense>
        <Testimonials lang={lang} />
        <Contact lang={lang} />
      </main>

      <Footer lang={lang} />

      <FloatingSocial isRTL={isRTL} />
      <Suspense fallback={null}>
        <AIAssistant lang={lang} />
      </Suspense>

      <Suspense fallback={null}>
        <AnimatePresence>
          {skillModal && (
            <SkillModal item={skillModal} lang={lang} onClose={() => setSkillModal(null)} />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {serviceModal && (
            <ServiceModal item={serviceModal} lang={lang} onClose={() => setServiceModal(null)} />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {eidOpen && <EidBanner lang={lang} onClose={dismissEid} />}
        </AnimatePresence>
      </Suspense>
    </div>
  );
}

/* ============= TYPEWRITER ============= */
/* ============= HERO ============= */

/**
 * Height of the fixed `Navbar` above: its bar is `h-20` (5rem) plus a 1px
 * `border-b`, and that height is constant at every breakpoint (verified live:
 * 81px at 1440/1024/390). Single source of truth for the Hero's top offset so
 * the image begins exactly at the header's bottom edge instead of running
 * underneath it. If the Navbar's `h-20` ever changes, update this with it.
 */
const HEADER_H = "calc(5rem + 1px)";

/** Bronze light bloom anchored behind the text column — the Hero's one
 *  decorative layer. Echoes the warm key light already in the photograph and
 *  lifts the headline off the image; static (no loop), desktop only. */
const HERO_BLOOM =
  "radial-gradient(closest-side, rgba(168,135,101,0.20), rgba(168,135,101,0.07) 52%, transparent 78%)";

function Hero({ lang }: { lang: Lang }) {
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const { reduce } = useMotionSafe();

  // Simple staggered fade for the supporting elements (headline handles its
  // own reveal). Collapses to an instant opacity change under reduced motion.
  const fade = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: reduce ? { duration: 0.2 } : { duration: 0.6, ease: EASE.out, delay },
  });

  // Subtle pointer parallax (Phase M3/P1) — fine-pointer devices only, and
  // never under reduced motion. Background drifts a few px one way,
  // foreground content drifts a couple px the other way, both smoothed
  // through a spring so nothing feels cursor-locked.
  const [pointerCapable, setPointerCapable] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setPointerCapable(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPointerCapable(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  const parallaxActive = pointerCapable && !reduce;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springOpts = { stiffness: 60, damping: 20, mass: 0.5 };
  const bgX = useSpring(useTransform(rawX, [-1, 1], [-8, 8]), springOpts);
  const bgY = useSpring(useTransform(rawY, [-1, 1], [-8, 8]), springOpts);
  const fgX = useSpring(useTransform(rawX, [-1, 1], [5, -5]), springOpts);
  const fgY = useSpring(useTransform(rawY, [-1, 1], [5, -5]), springOpts);
  // The bloom sits between the photo and the text, so it drifts with the
  // foreground but a little further — three depths instead of two.
  const bloomX = useSpring(useTransform(rawX, [-1, 1], [6, -6]), springOpts);
  const bloomY = useSpring(useTransform(rawY, [-1, 1], [6, -6]), springOpts);

  const onHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    rawY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };
  const onHeroPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="home"
      /* `paddingTop` reserves the fixed header's band. Below `lg` the section
         no longer forces a min-height — the portrait sits in a bounded box
         at a natural document-flow height (see below) and the text column
         follows it in flow, so there's no scenario where the two can
         overlap. At `lg`+ the original cinematic full-bleed treatment
         returns, sized to the viewport as before. */
      className="relative isolate flex w-full flex-col overflow-hidden bg-[#1C1B19]"
      style={{ paddingTop: HEADER_H }}
      onPointerMove={parallaxActive ? onHeroPointerMove : undefined}
      onPointerLeave={parallaxActive ? onHeroPointerLeave : undefined}
    >
      {/* Mobile/tablet portrait — a bounded box in normal document flow,
          directly above the text column instead of behind it. The face's
          position within the source photo is irrelevant here: since text
          never sits on top of this box, there is no way for it to cover any
          part of the portrait, at any crop. */}
      <div className="relative h-[34svh] max-h-[320px] min-h-[220px] w-full overflow-hidden lg:hidden">
        <img
          src={heroImg}
          alt={
            lang === "ar"
              ? "أحمد المدني — محاسب أول واستشاري مالي، في مكتبه التنفيذي"
              : "Ahmed Elmadani — Senior Accountant & Financial Consultant, in his executive office"
          }
          width={1536}
          height={1024}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[62%_22%]"
        />
        {/* Light depth only — no readability wash needed since no text overlays this box. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 60% 30%, transparent 55%, rgba(12,9,7,0.32) 100%)",
          }}
        />
        {/* Fade the bottom edge into the section's own ground so the seam into the text column is soft. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
          style={{ background: "linear-gradient(180deg, transparent, #1C1B19)" }}
        />
      </div>

      {/* Desktop (lg+) visual layer — clipped so the photograph and every
          scrim above it begin exactly at the header's bottom edge, never
          behind it. The parallax overscan happens inside this clip, so
          drifting the image can't expose an edge at the top seam either. */}
      <div
        className="absolute inset-x-0 bottom-0 -z-10 hidden overflow-hidden lg:block"
        style={{ top: HEADER_H }}
      >
        {/* Full-bleed executive portrait — real image asset, no baked text/CTA.
            Wrapped slightly oversized so the parallax translate never exposes an edge. */}
        <motion.div
          className="absolute -inset-4"
          style={parallaxActive ? { x: bgX, y: bgY } : undefined}
        >
          <img
            src={heroImg}
            alt={
              lang === "ar"
                ? "أحمد المدني — محاسب أول واستشاري مالي، في مكتبه التنفيذي"
                : "Ahmed Elmadani — Senior Accountant & Financial Consultant, in his executive office"
            }
            width={1536}
            height={1024}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[72%_30%] lg:object-[70%_28%]"
          />
        </motion.div>

        {/* Bronze bloom behind the text column — the single decorative layer.
            Sits above the photo but under the scrims so it warms rather than
            washes out. Desktop only; static, no loop. */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-[6%] hidden h-[86%] w-[56%] lg:block"
          style={
            parallaxActive
              ? { left: "-9%", background: HERO_BLOOM, x: bloomX, y: bloomY }
              : { left: "-9%", background: HERO_BLOOM }
          }
        />

        {/* Readability scrims — warm, restrained, only where the text sits */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(20,15,11,0.90) 0%, rgba(20,15,11,0.55) 30%, rgba(20,15,11,0.14) 52%, transparent 66%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,15,11,0.34) 0%, rgba(20,15,11,0.22) 24%, rgba(20,15,11,0.58) 50%, rgba(20,15,11,0.88) 78%, rgba(20,15,11,0.96) 100%)",
          }}
        />
        {/* Soft vignette — pulls the frame edges down a touch so the subject
            holds the eye. Deliberately open in the middle: no flat black wash. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(125% 95% at 62% 40%, transparent 42%, rgba(12,9,7,0.28) 76%, rgba(12,9,7,0.52) 100%)",
          }}
        />
        {/* Blend into the section below */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
          style={{ background: "linear-gradient(180deg, transparent, var(--bg-surface))" }}
        />
      </div>

      {/* Content — left text zone on desktop; on mobile/tablet it simply
          follows the portrait box above in normal flow (no `items-end`
          pinning it over the image anymore). */}
      <div className="relative flex w-full flex-1 px-4 pb-8 pt-5 sm:px-8 sm:pb-10 lg:items-center lg:px-12 lg:py-6 xl:px-16">
        {/* Vertical rhythm is deliberately uneven: the badge sits close under
            the headline, the tagline gets room to breathe, and the widest gap
            falls before the CTAs so the call to action reads as its own beat.
            The location line then tucks back in as a footnote to the buttons. */}
        <motion.div
          className="flex w-full flex-col md:max-w-[42rem] lg:w-auto lg:mr-auto lg:max-w-[38rem] xl:max-w-[44rem]"
          style={parallaxActive ? { x: fgX, y: fgY } : undefined}
        >
          <motion.div
            {...fade(0.05)}
            className="order-1 mb-3 inline-flex items-center gap-2 rounded-full border border-[#A88765]/40 bg-[#1C1B19]/45 px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.01em] text-[#e9d9c3]/90 backdrop-blur-md"
          >
            <Star className="size-3.5 text-[#A88765]" />
            {t.hero.badge[lang]}
          </motion.div>

          {/* Fluid display size — one clamp instead of five breakpoint jumps,
              tuned so the longest Arabic line never breaks into a lone word. */}
          <RevealHeadline
            lines={t.hero.headline[lang]}
            className="order-2 font-display text-[clamp(1.85rem,1.3rem_+_2.45vw,3.5rem)] font-bold leading-[1.22] text-[#FCFBF9] [text-wrap:balance]"
          />

          <motion.p
            {...fade(0.75)}
            className="order-4 mt-4 max-w-[33rem] text-[15px] leading-[1.85] text-[#FCFBF9]/80 [text-wrap:pretty] sm:order-3 sm:mt-5 sm:text-[16.5px]"
          >
            {t.hero.tagline[lang]}
          </motion.p>

          {/* Search axis — the site's own entry point, placed inside the hero
              so it is on screen with the headline instead of below the fold. */}
          <motion.div {...fade(0.85)} className="order-3 mt-4 max-w-[34rem] sm:order-4 sm:mt-5">
            <Suspense
              fallback={
                <div className="h-14 w-full rounded-full border border-[#c9a986]/20 bg-[#171512]/70" />
              }
            >
              <SiteSearch lang={lang} />
            </Suspense>
          </motion.div>

          <motion.div
            {...fade(0.95)}
            className="order-5 mt-5 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-4"
          >
            <a
              href="/#contact"
              onMouseEnter={playHover}
              onClick={playClick}
              className="group inline-flex h-[54px] items-center gap-3 rounded-full bg-gradient-to-br from-[#c2a079] to-[#7c6045] px-8 text-[15px] font-bold text-[#1C1B19] shadow-[0_18px_40px_-16px_rgba(74,48,35,0.7)] transition-transform hover:scale-[1.03]"
            >
              <span>{t.hero.cta1[lang]}</span>
              <Arrow className="size-4 transition-transform group-hover:-translate-x-1 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
            </a>
            <RouterLink
              to="/request-service"
              onMouseEnter={playHover}
              onClick={playClick}
              className="inline-flex h-[54px] items-center gap-2 rounded-full border border-[#FCFBF9]/25 bg-white/[0.04] px-6 text-[14px] font-semibold text-[#FCFBF9]/90 backdrop-blur-sm transition-colors hover:border-[#A88765] hover:text-[#e9d9c3]"
            >
              <Briefcase className="size-4" />
              <span>{lang === "ar" ? "اطلب خدمة" : "Request a service"}</span>
            </RouterLink>
            <CvDownloadLink
              lang={lang}
              onMouseEnter={playHover}
              onClick={playClick}
              className="inline-flex h-[54px] items-center gap-2 rounded-full border border-[#D8BD9C]/50 bg-[#D8BD9C]/10 px-6 text-[14px] font-semibold text-[#FCFBF9] transition-colors hover:border-[#D8BD9C] hover:bg-[#D8BD9C]/20"
              iconClassName="size-4 text-[#D8BD9C]"
            />
          </motion.div>

          <motion.div
            {...fade(1.05)}
            className="order-6 mt-4 flex items-center gap-2 text-[12.5px] text-[#FCFBF9]/65 sm:mt-4"
          >
            <MapPin className="size-4 text-[#A88765]" />
            {t.hero.location[lang]}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ============= TESTIMONIALS ============= */

function Testimonials({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const m = useMotionSafe();
  const items = t.testimonials.items;

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const activeItem = items[activeIndex];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDirection(1);

      setActiveIndex((current) => (current + 1) % items.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, [items.length]);

  const changeTestimonial = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const initial = activeItem.name[lang].replace(/^[.\s]+/, "").charAt(0);

  return (
    <section className="relative overflow-hidden bg-[#F5F2ED] py-20 sm:py-24 lg:py-28">
      {/* Decorative background */}
      <div
        aria-hidden
        className="pointer-events-none absolute -start-40 top-1/2 size-[30rem] -translate-y-1/2 rounded-full bg-[#A88765]/[0.06] blur-3xl"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute -end-40 bottom-0 size-[25rem] rounded-full bg-[#4A3023]/[0.04] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[80rem] px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={m.staggerParent}
          className="max-w-2xl"
        >
          <motion.p
            variants={m.staggerChild}
            className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#A88765]"
          >
            {ar ? "آراء" : "Testimonials"}
          </motion.p>

          <motion.h2
            variants={m.staggerChild}
            className="font-display mt-3 text-[1.9rem] font-bold leading-[1.3] text-[#1C1B19] sm:text-[2.4rem] lg:text-[2.9rem]"
          >
            {t.testimonials.title[lang]}
          </motion.h2>

          <motion.p
            variants={m.staggerChild}
            className="mt-4 text-[15px] leading-[1.9] text-[#746E67] sm:text-[16px]"
          >
            {t.testimonials.sub[lang]}
          </motion.p>
        </motion.div>

        {/* Main testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: m.reduce ? 0.3 : 0.8,
            ease: EASE.out,
          }}
          className="mt-7 sm:mt-8"
        >
          <div className="relative mx-auto max-w-4xl">
            {/* Decorative quote mark */}
            <span
              aria-hidden
              className="pointer-events-none absolute -start-3 -top-10 font-serif text-[7rem] leading-none text-[#A88765]/[0.12] sm:-start-8 sm:-top-14 sm:text-[10rem]"
            >
              “
            </span>

            {/* Testimonial content */}
            <div className="relative min-h-[18rem] overflow-hidden rounded-[2rem] border border-[#E3DDD5] bg-[#FCFBF9] px-6 py-8 shadow-[0_25px_70px_-40px_rgba(74,48,35,0.45)] sm:min-h-[20rem] sm:px-8 sm:py-8 lg:px-10 lg:py-9">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeIndex}-${lang}`}
                  initial={
                    m.reduce
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: direction > 0 ? 60 : -60,
                          scale: 0.96,
                          filter: "blur(6px)",
                        }
                  }
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    filter: "blur(0px)",
                  }}
                  exit={
                    m.reduce
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: direction > 0 ? -60 : 60,
                          scale: 0.96,
                          filter: "blur(6px)",
                        }
                  }
                  transition={{
                    duration: m.reduce ? 0.2 : 0.55,
                    ease: EASE.emphasis,
                  }}
                  className="flex h-full flex-col justify-between"
                >
                  {/* Quote */}
                  <blockquote className="max-w-3xl">
                    <p className="font-display text-[1.25rem] font-medium leading-[1.8] tracking-tight text-[#3A352F] sm:text-[1.55rem] sm:leading-[1.8] lg:text-[1.7rem]">
                      “{activeItem.quote[lang]}”
                    </p>
                  </blockquote>

                  {/* Author */}
                  <div className="mt-10 flex items-center justify-between gap-5 border-t border-[#E3DDD5] pt-6">
                    <div className="flex min-w-0 items-center gap-4">
                      <motion.span
                        initial={m.reduce ? { scale: 1 } : { scale: 0.5, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 16,
                          delay: 0.1,
                        }}
                        className="font-display flex size-12 shrink-0 items-center justify-center rounded-full bg-[#1C1B19] text-base font-bold text-[#E9D9C3]"
                      >
                        {initial}
                      </motion.span>

                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-bold text-[#1C1B19] sm:text-[15px]">
                          {activeItem.name[lang]}
                        </p>

                        <p className="mt-1 truncate text-[12px] text-[#A88765] sm:text-[13px]">
                          {activeItem.role[lang]}
                        </p>
                      </div>
                    </div>

                    {/* Counter */}
                    <span className="hidden shrink-0 font-mono text-[12px] text-[#8A8078] sm:block">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(items.length).padStart(2, "0")}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
              {/* Progress bar */}
              {!m.reduce && (
                <motion.div
                  key={`bar-${activeIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 3.2, ease: "linear" }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-[#c9a986] via-[#A88765] to-[#4A3023]"
                />
              )}
            </div>

            {/* Navigation */}
            <div className="mt-6 flex items-center justify-center gap-2">
              {items.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => changeTestimonial(index)}
                  aria-label={ar ? `عرض رأي العميل ${index + 1}` : `Show testimonial ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    index === activeIndex
                      ? "w-8 bg-[#4A3023]"
                      : "w-1.5 bg-[#A88765]/30 hover:bg-[#A88765]/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

