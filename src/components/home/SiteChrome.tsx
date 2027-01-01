import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Facebook, FileText, Ghost, Instagram, Languages, Linkedin, Mail, MapPin, Menu, MessageCircle, Phone, Share2, ShieldCheck, Users, X, type LucideIcon } from "lucide-react";
import mascotWhatsapp from "@/assets/mascot-whatsapp.webp";
import mascotLinkedin from "@/assets/mascot-linkedin.webp";
import mascotFacebook from "@/assets/mascot-facebook.webp";
import mascotInstagram from "@/assets/mascot-instagram.webp";
import mascotSnapchat from "@/assets/mascot-snapchat.webp";
import mascotPhone from "@/assets/mascot-phone.webp";
import mascotEmail from "@/assets/mascot-email.webp";
import vatLogo from "@/assets/vat-logo.png.asset.json";
import { CvDownloadLink } from "@/components/CvDownloadLink";
import { useMotionSafe } from "@/lib/motion";
import { t, type Lang } from "@/lib/i18n";
import { playClick, playHover } from "@/lib/sound";
import { Link as RouterLink, useRouterState } from "@tanstack/react-router";

const ADMIN_EMAIL = "elmadnim@gmail.com";

function useIsAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    void import("@/integrations/supabase/client")
      .then(({ supabase }) => {
        if (!active) return;
        const check = async () => {
          try {
            const { data } = await supabase.auth.getUser();
            if (active) setIsAdmin(data.user?.email?.toLowerCase() === ADMIN_EMAIL);
          } catch {
            if (active) setIsAdmin(false);
          }
        };
        // Supabase auth callbacks should not await another auth operation.
        const { data: sub } = supabase.auth.onAuthStateChange(() => {
          setTimeout(() => {
            if (active) void check();
          }, 0);
        });
        unsubscribe = () => sub.subscription.unsubscribe();
        void check();
      })
      .catch(() => {
        if (active) setIsAdmin(false);
      });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);
  return isAdmin;
}


export const SOCIALS: ReadonlyArray<{
  href: string;
  Icon: LucideIcon;
  color: string;
  label: string;
  mascot: string;
  /** Shown on the featured (`"lg"`) card only — the actual number/address,
   *  always LTR since it's a phone number or an email address. */
  value?: string;
}> = [
  {
    href: "tel:+966560409811",
    Icon: Phone,
    color: "#34d399",
    label: "Phone",
    mascot: mascotPhone,
    value: "+966 56 040 9811",
  },
  {
    href: "https://wa.me/966560409811",
    Icon: MessageCircle,
    color: "#25D366",
    label: "WhatsApp",
    mascot: mascotWhatsapp,
    value: "+966 56 040 9811",
  },
  {
    href: "mailto:elmadnim@gmail.com",
    Icon: Mail,
    color: "#ef4444",
    label: "Email",
    mascot: mascotEmail,
    value: "elmadnim@gmail.com",
  },
  {
    href: "https://www.linkedin.com/in/ahmed-elmadni85198/",
    Icon: Linkedin,
    color: "#0A66C2",
    label: "LinkedIn",
    mascot: mascotLinkedin,
  },
  {
    href: "https://www.facebook.com/share/1GrcrAN8tP/",
    Icon: Facebook,
    color: "#1877F2",
    label: "Facebook",
    mascot: mascotFacebook,
  },
  {
    href: "https://www.instagram.com/ahmed_elmadni",
    Icon: Instagram,
    color: "#E4405F",
    label: "Instagram",
    mascot: mascotInstagram,
  },
  {
    href: "https://www.snapchat.com/add/ahmedacc851998",
    Icon: Ghost,
    color: "#FFFC00",
    label: "Snapchat",
    mascot: mascotSnapchat,
  },
] as const;

/* ============= NAVBAR ============= */
export function Navbar({ lang, onToggle }: { lang: Lang; onToggle: () => void }) {
  const isAdmin = useIsAdmin();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const { reduce } = useMotionSafe();
  // `useMotionSafe()`'s reduced-motion value resolves via an effect (one tick
  // after mount), but `initial` on the nav below is only ever read at mount —
  // by the time the effect flips `reduce` to true, the entrance animation has
  // already locked in. A lazily-initialized state reads matchMedia directly
  // during the same render that decides `initial`, so it's correct from the
  // very first paint (client-only; SSR has no window and safely defaults to
  // the animated entrance, same as any other visitor without the effect yet).
  const [navReduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const links: { to: string; label: string; hash?: boolean }[] = [
    { to: "/", label: t.nav.home[lang] },
    { to: "/about", label: t.nav.about[lang] },
    { to: "/services", label: t.nav.services[lang] },
    { to: "/tools", label: lang === "ar" ? "الأدوات" : "Tools" },
    { to: "/library/articles", label: lang === "ar" ? "المكتبة" : "Library" },
    // Points at the real /contact page (form + mascot channels) rather than the
    // homepage anchor, so it behaves like every other nav item and can carry an
    // active state. Existing `/#contact` links elsewhere still resolve, because
    // the homepage keeps its `id="contact"` section.
    { to: "/contact", label: t.nav.contact[lang] },
  ];

  // Hash links (in-page anchors) have no route of their own to be "active".
  const isLinkActive = (l: { to: string; hash?: boolean }) => {
    if (l.hash) return false;
    if (l.to === "/") return isHome;
    return pathname === l.to || pathname.startsWith(`${l.to}/`);
  };

  // `showIndicator` mounts the shared layoutId underline — desktop nav only,
  // per Phase M7 scope (mobile keeps the plain color-based active state).
  const renderLink = (
    l: { to: string; label: string; hash?: boolean },
    extraClass = "",
    showIndicator = false,
  ) => {
    const active = isLinkActive(l);
    const cls = `relative text-sm font-medium transition-colors hover:text-[#c2a079] ${extraClass}`;
    const color = active ? "#c2a079" : "var(--fg-soft)";
    const indicator = showIndicator && active && (
      <motion.span
        layoutId="nav-active-underline"
        aria-hidden
        className="absolute inset-x-0 -bottom-1.5 h-[2px] rounded-full bg-[#A88765]"
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
      />
    );
    if (l.hash) {
      return (
        <a
          href={l.to.slice(1)}
          onMouseEnter={playHover}
          onClick={() => setMobileOpen(false)}
          className={cls}
          style={{ color }}
        >
          {l.label}
          {indicator}
        </a>
      );
    }
    return (
      <RouterLink
        to={l.to}
        onMouseEnter={playHover}
        onClick={() => setMobileOpen(false)}
        className={cls}
        style={{ color }}
        aria-current={active ? "page" : undefined}
      >
        {l.label}
        {indicator}
      </RouterLink>
    );
  };

  return (
    <motion.nav
      initial={navReduceMotion ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={navReduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-[#A88765]/20 backdrop-blur-xl"
      style={{ background: "color-mix(in oklab, #1C1B19 82%, transparent)" }}
    >
      <div className="w-full px-4 sm:px-8 lg:px-16 flex h-20 items-center justify-between gap-4">
        <RouterLink
          to="/"
          className="group flex flex-col leading-tight shrink-0"
          onMouseEnter={playHover}
        >
          <span className="text-xl font-extrabold sm:text-2xl" style={{ color: "var(--fg)" }}>
            {lang === "ar" ? "أحمد المدني" : "Ahmed Elmadani"}
          </span>
          <span className="mt-1.5 text-[11px] uppercase tracking-[0.3em] text-[#A88765]">
            Senior Accountant
          </span>
        </RouterLink>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.to}>{renderLink(l, "", true)}</li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          {!isHome && (
            <RouterLink
              to="/"
              onMouseEnter={playHover}
              onClick={playClick}
              className="hidden sm:flex size-9 items-center justify-center rounded-full border border-[#A88765]/30 transition-all hover:bg-[#A88765]/10"
              aria-label={lang === "ar" ? "العودة للرئيسية" : "Back to home"}
              title={lang === "ar" ? "العودة للرئيسية" : "Back to home"}
            >
              {lang === "ar" ? (
                <ArrowRight className="size-4 text-[#A88765]" />
              ) : (
                <ArrowLeft className="size-4 text-[#A88765]" />
              )}
            </RouterLink>
          )}
          {isAdmin && (
            <RouterLink
              to="/admin/library"
              onMouseEnter={playHover}
              onClick={playClick}
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-emerald-400/60 bg-emerald-400/10 px-3 py-2 text-xs font-bold text-emerald-200 transition-all hover:bg-emerald-400/20"
              aria-label="Admin"
            >
              <ShieldCheck className="size-4" />
              <span className="hidden lg:inline">
                {lang === "ar" ? "لوحة التحكم" : "Dashboard"}
              </span>
            </RouterLink>
          )}
          {isAdmin && (
            <RouterLink
              to="/crm"
              onMouseEnter={playHover}
              onClick={playClick}
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-sky-400/60 bg-sky-400/10 px-3 py-2 text-xs font-bold text-sky-200 transition-all hover:bg-sky-400/20"
              aria-label="CRM"
            >
              <Users className="size-4" />
              <span className="hidden lg:inline">{lang === "ar" ? "العملاء" : "CRM"}</span>
            </RouterLink>
          )}
          <button
            onClick={onToggle}
            onMouseEnter={playHover}
            className="flex items-center gap-2 rounded-full border border-[#A88765]/30 px-3 py-2 text-xs font-semibold transition-all hover:bg-[#A88765]/10"
            style={{ color: "var(--fg)" }}
            aria-label="Toggle language"
          >
            <Languages className="size-4 text-[#A88765]" />
            <span>{lang === "ar" ? "EN" : "AR"}</span>
          </button>
          <RouterLink
            to="/request-service"
            onMouseEnter={playHover}
            onClick={playClick}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#c2a079] to-[#7c6045] px-4 py-2 text-xs font-bold text-[#1C1B19] shadow-lg shadow-[#4A3023]/40 transition-all hover:scale-105"
          >
            <FileText className="size-4" />
            {lang === "ar" ? "اطلب خدمة" : "Request Service"}
            {lang === "ar" ? (
              <ArrowLeft className="size-3.5" />
            ) : (
              <ArrowRight className="size-3.5" />
            )}
          </RouterLink>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="flex size-9 items-center justify-center rounded-full border border-[#A88765]/30 lg:hidden"
            aria-label="Menu"
          >
            {mobileOpen ? (
              <X className="size-4 text-[#A88765]" />
            ) : (
              <Menu className="size-4 text-[#A88765]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-[#A88765]/20"
            style={{ background: "color-mix(in oklab, #1C1B19 95%, transparent)" }}
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {links.map((l) => (
                <li key={l.to} className="border-b border-[#A88765]/10 py-3">
                  {renderLink(l, "block")}
                </li>
              ))}
              {isAdmin && (
                <li className="flex gap-2 border-b border-[#A88765]/10 py-3">
                  <RouterLink
                    to="/admin/library"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-emerald-400/60 bg-emerald-400/10 px-3 py-2 text-xs font-bold text-emerald-200"
                  >
                    <ShieldCheck className="size-4" />
                    {lang === "ar" ? "لوحة التحكم" : "Dashboard"}
                  </RouterLink>
                  <RouterLink
                    to="/crm"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-sky-400/60 bg-sky-400/10 px-3 py-2 text-xs font-bold text-sky-200"
                  >
                    <Users className="size-4" />
                    {lang === "ar" ? "العملاء" : "CRM"}
                  </RouterLink>
                </li>
              )}
              <li className="border-b border-[#A88765]/10 py-3">
                <CvDownloadLink
                  lang={lang}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center gap-2 text-sm font-semibold text-[#e9d9c3]"
                  iconClassName="size-4 text-[#A88765]"
                />
              </li>
              <li className="pt-3">
                <RouterLink
                  to="/request-service"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-br from-[#c2a079] to-[#7c6045] px-4 py-2.5 text-sm font-bold text-[#1C1B19]"
                >
                  <FileText className="size-4" />
                  {lang === "ar" ? "اطلب خدمة" : "Request Service"}
                </RouterLink>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* ============= FOOTER ============= */
export function Footer({ lang }: { lang: Lang }) {
  const isAr = lang === "ar";

  const mainLinks = [
    { to: "/", label: isAr ? "الرئيسية" : "Home" },
    { to: "/about", label: t.nav.about[lang] },
    { to: "/services", label: t.nav.services[lang] },
    { to: "/contact", label: t.nav.contact[lang] },
  ];

  const professionalLinks = [
    { to: "/about", hash: "experience", label: t.nav.experience[lang] },
    { to: "/about", hash: "skills", label: t.nav.skills[lang] },
    {
      to: "/about",
      hash: "certifications",
      label: isAr ? "الشهادات المهنية" : "Certifications",
    },
    {
      to: "/request-service",
      label: isAr ? "طلب خدمة" : "Request a Service",
    },
  ];

  const resourceLinks = [
    {
      to: "/tools",
      label: isAr ? "الأدوات المحاسبية" : "Accounting Tools",
    },
    {
      to: "/library/articles",
      label: isAr ? "المقالات والموارد" : "Articles & Resources",
    },
    {
      to: "/auth",
      label: isAr ? "تسجيل الدخول" : "Login",
    },
  ];

  /*
   * روابط التواصل مأخوذة من ثابت SOCIALS الموجود مسبقًا في الملف.
   * لا نستخدم صور Mascot هنا حتى تبقى أيقونات الفوتر بسيطة وأنيقة —
   * الماسكوت يبقى كما هو في قسم «تواصل معي» وحده.
   *
   * نعرض كل القنوات (هاتف / واتساب / بريد + الحسابات الخارجية) لأن
   * روابط الاتصال المباشر يجب أن تعمل من الفوتر أيضًا. الترتيب هو نفسه
   * ترتيب SOCIALS، ولم تُضَف أي روابط جديدة.
   */
  const socialLinks = SOCIALS;

  const renderLink = (link: { to: string; label: string; hash?: string }) => {
    const className =
      "group inline-flex items-center gap-2 text-[13px] leading-6 text-white/55 transition-colors duration-300 hover:text-[#E1C5A4]";

    if (link.to.startsWith("/#")) {
      return (
        <a href={link.to.slice(1)} className={className}>
          <span className="h-1 w-1 rounded-full bg-[#A88765]/50 transition-all duration-300 group-hover:w-3 group-hover:bg-[#D8BD9C]" />
          <span>{link.label}</span>
        </a>
      );
    }

    return (
      <RouterLink to={link.to} hash={link.hash} className={className}>
        <span className="h-1 w-1 rounded-full bg-[#A88765]/50 transition-all duration-300 group-hover:w-3 group-hover:bg-[#D8BD9C]" />
        <span>{link.label}</span>
      </RouterLink>
    );
  };

  return (
    <footer className="dark-motif relative isolate overflow-hidden border-t border-[#A88765]/20 bg-[#151412] text-white">
      {/* Warm bronze blooms. The repeating 30px diagonal grid that used to sit
          on this layer read as visible graph paper; the near-invisible
          interlaced lattice now comes from `.dark-motif` instead. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(
              circle at 12% 18%,
              rgba(168, 135, 101, 0.13),
              transparent 28%
            ),
            radial-gradient(
              circle at 88% 78%,
              rgba(168, 135, 101, 0.08),
              transparent 30%
            )
          `,
        }}
      />

      {/* Decorative bronze line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A88765]/70 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-[84rem] px-4 sm:px-8 lg:px-12">
        {/* Main footer */}
        <div className="grid gap-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-12 xl:gap-16">
          {/* Brand and introduction */}
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <div className="leather-grain flex size-11 items-center justify-center rounded-xl border border-[#A88765]/30 bg-[#A88765]/10">
                <span className="font-display text-lg font-bold text-[#D8BD9C]">
                  {isAr ? "أ" : "A"}
                </span>
              </div>

              <div>
                <div className="font-display text-xl font-bold tracking-tight text-[#FCFBF9]">
                  {isAr ? "أحمد المدني" : "Ahmed Elmadani"}
                </div>

                <div className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A88765]">
                  {isAr ? "خدمات مالية ومحاسبية" : "Financial & Accounting Services"}
                </div>
              </div>
            </div>

            <p className="mt-6 max-w-[31rem] text-[13px] leading-[1.95] text-white/55">
              {t.footer.tagline[lang]}
            </p>

            {/* Location and VAT */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="leather-grain inline-flex items-center gap-2 rounded-full border border-[#A88765]/25 bg-[#A88765]/[0.07] px-3.5 py-2 text-[11px] font-semibold text-[#D8BD9C]">
                <MapPin className="size-3.5" />
                {isAr ? "الرياض، المملكة العربية السعودية" : "Riyadh, Saudi Arabia"}
              </span>

              <RouterLink
                to="/request-service"
                className="leather-grain group inline-flex items-center gap-2 rounded-full border border-[#A88765]/25 bg-[#A88765]/[0.07] px-3.5 py-2 text-[11px] font-semibold text-[#D8BD9C] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A88765]/60 hover:bg-[#A88765]/[0.14]"
                title={isAr ? "خدمات ضريبة القيمة المضافة" : "VAT Services"}
              >
                <img
                  src={vatLogo.url}
                  alt="VAT"
                  width={17}
                  height={17}
                  className="rounded-sm"
                  loading="lazy"
                  decoding="async"
                />

                <span>{isAr ? "خدمات ضريبة القيمة المضافة" : "VAT Services"}</span>

                <ArrowUpRight className="size-3 opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </RouterLink>
            </div>
          </div>

          {/* Two link columns. The nav groups that used to occupy three
              separate columns are merged into one ("التنقل"), leaving the
              second column free to carry resources plus the whole contact
              block — phone, email and the social icons, which moved down
              from the brand block above so every way to reach out lives in
              one place instead of being split across the footer. */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:contents">
            {/* Navigation — main pages and professional pages in one list */}
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-7 bg-[#A88765]/60" />

                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8A984]">
                  {isAr ? "التنقل" : "Navigate"}
                </div>
              </div>

              <ul className="flex flex-col gap-2.5">
                {[...mainLinks, ...professionalLinks].map((link) => (
                  <li key={link.to + ("hash" in link ? link.hash : "")}>{renderLink(link)}</li>
                ))}
              </ul>
            </div>

            {/* Resources and contact */}
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-7 bg-[#A88765]/60" />

                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8A984]">
                  {isAr ? "الموارد والتواصل" : "Resources & Contact"}
                </div>
              </div>

              <ul className="flex flex-col gap-2.5">
                {resourceLinks.map((link) => (
                  <li key={link.to}>{renderLink(link)}</li>
                ))}
                <li>
                  <CvDownloadLink
                    lang={lang}
                    className="group inline-flex items-center gap-2 text-[13px] leading-6 text-white/55 transition-colors duration-300 hover:text-[#E1C5A4]"
                    iconClassName="size-3.5 text-[#A88765]"
                  />
                </li>
              </ul>

              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <a
                  href="tel:+966560409811"
                  className="group flex items-center gap-3 text-[13px] text-[#D8BD9C] transition-colors duration-300 hover:text-[#FCFBF9]"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#A88765]/20 bg-[#A88765]/8">
                    <Phone className="size-3.5" />
                  </span>

                  {/* `whitespace-nowrap` keeps the number on one line: the
                      contact column is roughly half the viewport on mobile,
                      which was enough to break "+966 56 040 9811" mid-number. */}
                  <span
                    dir="ltr"
                    className="whitespace-nowrap text-[12px] tracking-wide sm:text-[13px]"
                  >
                    +966 56 040 9811
                  </span>
                </a>

                <a
                  href="mailto:elmadnim@gmail.com"
                  className="mt-4 block break-all text-[12px] text-white/45 transition-colors duration-300 hover:text-[#D8BD9C]"
                >
                  elmadnim@gmail.com
                </a>

                {/* Social channels */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {socialLinks.map((social) => {
                    const Icon = social.Icon;

                    const isExternal =
                      social.href.startsWith("http://") || social.href.startsWith("https://");

                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noreferrer" : undefined}
                        aria-label={social.label}
                        title={social.label}
                        className="group relative flex size-9 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/[0.025] text-white/50 transition-all duration-300 hover:-translate-y-1 hover:border-[#A88765]/55 hover:text-[#E1C5A4]"
                      >
                        {/* The channel's own colour, but only as a whisper on
                            hover — the resting state stays bronze/white so the
                            row reads as one calm set rather than a strip of
                            brand badges. */}
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-[0.16]"
                          style={{ backgroundColor: social.color }}
                        />
                        <Icon className="relative z-10 size-[15px] transition-transform duration-300 group-hover:scale-110" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.08]">
          <div className="flex flex-col items-center justify-between gap-4 py-5 text-center sm:flex-row sm:text-start">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-white/40 sm:justify-start">
              <span>{t.footer.rights[lang]}</span>

              <span className="hidden size-1 rounded-full bg-[#A88765]/45 sm:block" />

              <span>{t.footer.built[lang]}</span>
            </div>

            <a
              href="#home"
              className="group inline-flex items-center gap-2 text-[11px] font-semibold text-white/40 transition-colors duration-300 hover:text-[#D8BD9C]"
            >
              <span>{isAr ? "العودة إلى الأعلى" : "Back to top"}</span>

              <ArrowUpRight className="size-3.5 -rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* Phone controls stay in document flow; larger screens retain the launchers. */
const AIAssistant = lazy(() =>
  import("@/components/AIAssistant").then((m) => ({ default: m.AIAssistant })),
);

export function BottomActions({ lang }: { lang: Lang }) {
  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="flex flex-wrap items-center gap-3 border-t border-[#A88765]/25 bg-[#1C1B19] px-4 py-4 sm:contents">
      <FloatingSocial lang={lang} />
      <Suspense fallback={null}>
        <AIAssistant lang={lang} />
      </Suspense>
    </div>
  );
}

export function FloatingSocial({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-w-0 max-w-full sm:fixed sm:bottom-[18px] sm:left-[18px] sm:z-40" dir="ltr">
      <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-3">
        <motion.button
          type="button"
          onClick={() => {
            playClick();
            setOpen((v) => !v);
          }}
          onMouseEnter={playHover}
          aria-label={lang === "ar" ? (open ? "أغلق روابط التواصل" : "روابط التواصل") : (open ? "Close social menu" : "Open social menu")}
          aria-expanded={open}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="relative flex size-11 shrink-0 items-center justify-center rounded-full border border-[#A88765]/40 sm:size-14 bg-gradient-to-br from-[#4A3023] to-[#1C1B19] text-[#e9d9c3] shadow-2xl shadow-black/50"
        >
          <span
            className="absolute inset-0 rounded-full bg-[#A88765]/25 animate-ping opacity-60 motion-reduce:animate-none"
            aria-hidden
          />
          {open ? <X className="size-5 relative" /> : <Share2 className="size-5 relative" />}
        </motion.button>

        <AnimatePresence>
          {open && (
            <motion.div
              key="socials"
              initial={{ opacity: 0, x: -14, scale: 0.85 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -14, scale: 0.85 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-[#A88765]/30 sm:flex-nowrap sm:rounded-full bg-[#1C1B19]/90 p-2 backdrop-blur-xl shadow-2xl shadow-black/50"
            >
              {SOCIALS.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  aria-label={s.label}
                  title={s.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, type: "spring", stiffness: 240, damping: 20 }}
                  whileHover={{ scale: 1.15, rotate: -4 }}
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-white/[0.08] to-white/[0.02] shadow-lg"
                  style={{ color: s.color }}
                >
                  <s.Icon className="size-4" />
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
