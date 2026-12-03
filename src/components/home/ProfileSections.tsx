import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState, lazy } from "react";
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import type { Transition, Variants } from "motion/react";
import { BarChart3, Briefcase, Plus, Wallet, Wrench } from "lucide-react";
import { useMotionSafe } from "@/lib/motion";
import { t, type Lang } from "@/lib/i18n";
import { playClick, playHover } from "@/lib/sound";
import type { SkillItem } from "@/components/home/SkillModal";

import { SOCIALS } from "@/components/home/SiteChrome";

/* ============= EXPERIENCE ============= */
export function Experience({ lang }: { lang: Lang }) {
  const { data } = useQuery({
    queryKey: ["public-experience"],
    queryFn: async () => {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data, error } = await supabase
        .from("experience_items")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data;
    },
  });

  // Fallback to hardcoded i18n content when DB is empty so the timeline
  // is always visible on the About page.
  const fallback = t.experience.items.map((it, i) => ({
    id: `fallback-exp-${i}`,
    role_ar: it.role.ar,
    role_en: it.role.en,
    company_ar: it.company.ar,
    company_en: it.company.en,
    company_logo_url: null,
    date_ar: it.date.ar,
    date_en: it.date.en,
    points_ar: it.points.ar,
    points_en: it.points.en,
  }));
  const items = data && data.length > 0 ? data : fallback;

  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 20%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  if (items.length === 0) return null;

  return (
    <section id="experience" className="py-14">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        <SectionTitle
          eyebrow={lang === "ar" ? "المسيرة المهنية" : "Career"}
          title={t.experience.title[lang]}
          sub={t.experience.sub[lang]}
        />
        <div ref={sectionRef} className="relative mt-16">
          {/* Static rail — thicker, dashed, tree-trunk look */}
          <div
            aria-hidden
            className="absolute top-0 bottom-0 hidden w-[3px] md:block md:left-1/2 md:-translate-x-1/2 rounded-full bg-[repeating-linear-gradient(to_bottom,rgba(168,135,101,0.35)_0_10px,transparent_10px_18px)]"
          />
          <div
            aria-hidden
            className="absolute top-0 bottom-0 w-[3px] md:hidden right-3 rtl:left-3 rtl:right-auto rounded-full bg-[repeating-linear-gradient(to_bottom,rgba(168,135,101,0.35)_0_10px,transparent_10px_18px)]"
          />
          {/* Scroll-driven gold progress trunk */}
          <motion.div
            aria-hidden
            style={{ height: lineHeight }}
            className="absolute top-0 hidden w-[3px] md:block md:left-1/2 md:-translate-x-1/2 rounded-full bg-gradient-to-b from-[#e8cfa8] via-[#A88765] to-[#4A3023] shadow-[0_0_22px_rgba(168,135,101,0.75)]"
          />
          <motion.div
            aria-hidden
            style={{ height: lineHeight }}
            className="absolute top-0 w-[3px] md:hidden right-3 rtl:left-3 rtl:right-auto rounded-full bg-gradient-to-b from-[#e8cfa8] via-[#A88765] to-[#4A3023] shadow-[0_0_22px_rgba(168,135,101,0.75)]"
          />
          <div className="space-y-16">
            {items.map((item, i) => (
              <TimelineItem key={item.id} item={item} index={i} lang={lang} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  item,
  index,
  lang,
}: {
  item: {
    role_ar: string;
    role_en: string;
    company_ar: string;
    company_en: string;
    company_logo_url: string | null;
    date_ar: string;
    date_en: string;
    points_ar: string[];
    points_en: string[];
  };
  index: number;
  lang: Lang;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const left = index % 2 === 0;
  const [revealed, setRevealed] = useState(false);
  const role = lang === "ar" ? item.role_ar : item.role_en;
  const company = lang === "ar" ? item.company_ar : item.company_en;
  const date = lang === "ar" ? item.date_ar : item.date_en;
  const points = lang === "ar" ? item.points_ar : item.points_en;

  // Scroll-driven card motion: subtle parallax + spring settle as user scrolls
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yCard = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -30]), {
    stiffness: 60,
    damping: 20,
  });
  const scaleDot = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.4, 1.4, 1.4, 0.9]);
  const glowDot = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [
      "0 0 0px rgba(168,135,101,0)",
      "0 0 24px rgba(168,135,101,0.9)",
      "0 0 24px rgba(168,135,101,0.9)",
      "0 0 0px rgba(168,135,101,0)",
    ],
  );

  return (
    <div ref={ref} className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2">
      {/* Horizontal branch connector — a small "twig" from the trunk to the card (desktop only). */}
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className={`pointer-events-none absolute top-1/2 hidden h-[3px] rounded-full bg-gradient-to-r from-[#A88765] to-[#A88765]/0 shadow-[0_0_10px_rgba(168,135,101,0.6)] md:block ${
          left ? "left-[calc(50%-56px)] w-14 origin-right rotate-180" : "left-1/2 w-14 origin-left"
        }`}
      />
      {/* Horizontal branch connector — mobile: from right spine into card. */}
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="pointer-events-none absolute top-6 right-4 h-[3px] w-8 origin-right rounded-full bg-gradient-to-l from-[#A88765] to-[#A88765]/0 md:hidden rtl:left-4 rtl:right-auto rtl:origin-left rtl:bg-gradient-to-r"
      />
      <motion.div
        style={{ scale: scaleDot, boxShadow: glowDot }}
        className="tl-dot absolute size-4 rounded-full bg-[#A88765] ring-4 ring-[#A88765]/20 md:left-1/2 md:-translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 right-1 rtl:left-1 rtl:right-auto md:right-auto md:rtl:left-auto"
      />
      <motion.div
        style={{ y: yCard }}
        initial={{ opacity: 0, x: left ? -50 : 50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7 }}
        className={`group rounded-3xl border border-[#A88765]/20 bg-[#1C1B19] p-6 sm:p-8 transition-all hover:border-[#A88765]/50 mr-10 md:mr-0 rtl:ml-10 rtl:mr-0 md:rtl:ml-0 ${left ? "md:col-start-1" : "md:col-start-2"}`}
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#A88765]/15 px-3 py-1 text-xs font-bold text-[#c9a986]">
          <Briefcase className="size-3.5" />
          {date}
        </div>
        <h3 className="text-xl font-extrabold" style={{ color: "var(--fg)" }}>
          {role}
        </h3>
        <button
          type="button"
          onClick={() => setRevealed((v) => !v)}
          className={`mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#A88765] transition-all duration-500 ${revealed ? "" : "blur-[6px] saturate-50 hover:blur-0 hover:saturate-100 focus:blur-0"}`}
          title={
            lang === "ar"
              ? "اسم الشركة مخفي حفاظًا على الخصوصية — اضغط للإظهار"
              : "Company name hidden for privacy — tap to reveal"
          }
        >
          {company}
        </button>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed" style={{ color: "var(--fg-soft)" }}>
          {points.map((p, j) => (
            <motion.li
              key={j}
              initial={{ opacity: 0, x: left ? -12 : 12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + j * 0.08 }}
              className="flex gap-2"
            >
              <span className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-[#A88765]" />
              <span>{p}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>
      <motion.div
        style={{ y: yCard }}
        initial={{ opacity: 0, scale: 0.7, rotate: left ? 10 : -10 }}
        animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.2, type: "spring" }}
        className={`hidden md:flex items-center justify-center ${left ? "md:col-start-2" : "md:col-start-1 md:row-start-1"}`}
      >
        <LogoBadge logoUrl={item.company_logo_url} name={company} />
      </motion.div>
      <div className="md:hidden mr-10 rtl:ml-10 rtl:mr-0">
        <LogoBadge logoUrl={item.company_logo_url} name={company} compact />
      </div>
    </div>
  );
}

function LogoBadge({
  logoUrl,
  name,
  compact = false,
}: {
  logoUrl: string | null;
  name: string;
  compact?: boolean;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotate: 1 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="group relative"
    >
      <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#A88765]/25 via-transparent to-[#4A3023]/20 blur-2xl opacity-50 group-hover:opacity-80 transition-opacity" />
      <div
        className={`relative flex flex-col items-center justify-center gap-3 rounded-3xl border border-[#A88765]/30 bg-[#1C1B19] shadow-2xl ${compact ? "p-4" : "p-6"}`}
      >
        <div
          className={`relative flex items-center justify-center rounded-2xl bg-white p-4 shadow-inner overflow-hidden ${compact ? "size-24" : "size-36"}`}
        >
          {logoUrl ? (
            <motion.img
              src={logoUrl}
              alt=""
              aria-hidden
              className="max-h-full max-w-full object-contain blur-md saturate-50 transition-all duration-500 group-hover:blur-0 group-hover:saturate-100 drop-shadow-[0_4px_12px_rgba(28,27,25,0.35)]"
            />
          ) : (
            <Briefcase className="size-8 text-[#1C1B19]/30" />
          )}
          <div className="absolute inset-0 rounded-2xl ring-1 ring-[#A88765]/30" />
        </div>
        <div className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#A88765] blur-[5px] select-none transition-all duration-500 group-hover:blur-0">
          {name}
        </div>
      </div>
    </motion.div>
  );
}

/* ============= SKILLS (interactive) ============= */
export function Skills({ lang, onOpen }: { lang: Lang; onOpen: (s: SkillItem) => void }) {
  const [active, setActive] = useState(0);
  const groupIcons = [BarChart3, Wallet, Wrench];
  const { reduce } = useMotionSafe();

  const groupsQ = useQuery({
    queryKey: ["public-skill-groups"],
    queryFn: async () => {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data, error } = await supabase
        .from("skill_groups")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data;
    },
  });
  const itemsQ = useQuery({
    queryKey: ["public-skill-items"],
    queryFn: async () => {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data, error } = await supabase
        .from("skill_items")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data;
    },
  });
  const dbGroups = groupsQ.data ?? [];
  const dbItems = itemsQ.data ?? [];
  const isLoading = groupsQ.isLoading || itemsQ.isLoading;

  // Fallback to hardcoded content from i18n when DB has no published groups
  const fallbackGroups = t.skills.groups.map((g, gi) => ({
    id: `fallback-g-${gi}`,
    heading_ar: g.h.ar,
    heading_en: g.h.en,
  }));
  const fallbackItems = t.skills.groups.flatMap((g, gi) =>
    g.items.map((it, ii) => ({
      id: `fallback-i-${gi}-${ii}`,
      group_id: `fallback-g-${gi}`,
      name_ar: it.ar,
      name_en: it.en,
      level: it.level,
      desc_ar: it.desc.ar,
      desc_en: it.desc.en,
      tools: it.tools,
      kpis_ar: it.kpis.ar,
      kpis_en: it.kpis.en,
    })),
  );

  const useFallback = dbGroups.length === 0;
  const groups = useFallback ? fallbackGroups : dbGroups;
  const items = useFallback ? fallbackItems : dbItems;
  const activeGroup = groups[active];
  const activeItems = activeGroup ? items.filter((i) => i.group_id === activeGroup.id) : [];

  if (isLoading && dbGroups.length === 0 && !useFallback) return null;

  return (
    <section id="skills" className="relative bg-[#FCFBF9] py-14">
      <div
        aria-hidden
        className="absolute inset-x-0 top-10 mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-[#A88765]/50 to-transparent"
      />
      <div className="w-full px-4 sm:px-8 lg:px-16">
        <SectionTitle
          eyebrow={lang === "ar" ? "المهارات" : "Skills"}
          title={t.skills.title[lang]}
          sub={t.skills.sub[lang]}
          theme="light"
        />

        {activeGroup && (
          <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
            <div className="flex flex-row gap-3 overflow-x-auto lg:flex-col">
              {groups.map((g, i) => {
                const Icon = groupIcons[i % groupIcons.length];
                const isActive = i === active;
                return (
                  <button
                    key={g.id}
                    onClick={() => {
                      setActive(i);
                      playClick();
                    }}
                    onMouseEnter={playHover}
                    aria-pressed={isActive}
                    className={`group relative flex w-full shrink-0 items-center gap-3 overflow-hidden rounded-2xl border px-4 py-4 text-start transition-colors ${
                      isActive
                        ? "border-[#A88765]"
                        : "border-[#E3DDD5] bg-[#F5F1EB] hover:border-[#A88765]/40"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-active-tab"
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-br from-[#A88765]/15 to-transparent shadow-[0_10px_30px_-12px_rgba(168,135,101,0.35)]"
                        transition={
                          reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 28 }
                        }
                      />
                    )}
                    <span
                      className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-xl ${
                        isActive
                          ? "bg-gradient-to-br from-[#c2a079] to-[#7c6045] text-[#1C1B19]"
                          : "bg-[#A88765]/10 text-[#A88765]"
                      }`}
                    >
                      <Icon className="size-5" />
                    </span>
                    <div className="relative z-10 flex-1">
                      <div className="text-[10px] uppercase tracking-[0.25em] text-[#8a8078]">
                        {String(i + 1).padStart(2, "0")} /{" "}
                        {groups.length.toString().padStart(2, "0")}
                      </div>
                      <div
                        className={`text-sm font-extrabold ${isActive ? "bg-gradient-to-br from-[#A88765] to-[#4A3023] bg-clip-text text-transparent" : "text-[#1C1B19]"}`}
                      >
                        {lang === "ar" ? g.heading_ar : g.heading_en}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeGroup.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl border border-[#E3DDD5] bg-[#F5F1EB] p-6 sm:p-8"
            >
              <div className="relative">
                <div className="mb-6 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-[0.4em] text-[#A88765]">
                      {lang === "ar" ? "المجموعة" : "Group"}
                    </div>
                    <h3 className="mt-1 font-display text-3xl font-extrabold text-[#1C1B19] sm:text-4xl">
                      {lang === "ar" ? activeGroup.heading_ar : activeGroup.heading_en}
                    </h3>
                  </div>
                  <div className="font-mono text-5xl font-black text-[#A88765]/25 sm:text-6xl">
                    0{active + 1}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {activeItems.map((it, j) => (
                    <motion.button
                      key={it.id}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.35, delay: j * 0.05 }}
                      onMouseEnter={playHover}
                      onClick={() => {
                        playClick();
                        onOpen(it);
                      }}
                      className="group relative overflow-hidden rounded-2xl border border-[#E3DDD5] bg-[#FCFBF9] p-4 text-start transition-all hover:-translate-y-0.5 hover:border-[#A88765] hover:bg-[#A88765]/[0.06]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-bold text-[#1C1B19]">
                          {lang === "ar" ? it.name_ar : it.name_en}
                        </span>
                        <span className="font-mono text-xs text-[#A88765]">{it.level}%</span>
                      </div>
                      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#E3DDD5]">
                        <motion.div
                          initial={reduce ? { width: `${it.level}%` } : { width: 0 }}
                          whileInView={{ width: `${it.level}%` }}
                          viewport={{ once: true }}
                          transition={
                            reduce ? { duration: 0 } : { duration: 1.1, delay: 0.1 + j * 0.05 }
                          }
                          className="h-full rounded-full bg-gradient-to-r from-[#c2a079] to-[#7c6045]"
                        />
                      </div>
                      <div className="mt-2 flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#A88765]/80 opacity-0 transition-opacity group-hover:opacity-100">
                        <Plus className="size-3" />
                        {lang === "ar" ? "اضغط للتفاصيل" : "Tap for details"}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ============= CONTACT ============= */

/** Spring used for every entrance/hover/tap in the mascot grid — one physics
 *  recipe shared by both card sizes so the row reads as a single system
 *  rather than two differently-tuned animations sitting next to each other. */
const mascotSpring: Transition = { type: "spring", stiffness: 260, damping: 20, mass: 0.7 };

const mascotCardVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: mascotSpring },
};
// `reduce` can flip true a tick after first paint (once the media-query
// check resolves), which briefly renders with `mascotCardVariants` first.
// If this static variant left `y`/`scale` unmentioned, Framer Motion would
// leave them wherever that first render put them (its "hidden" pose) rather
// than resetting them — so they're pinned to identity here explicitly.
const mascotCardVariantsStatic: Variants = {
  hidden: { opacity: 0, y: 0, scale: 1 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.2 } },
};

/**
 * A single Contact mascot card, in one of two sizes:
 *  - `"lg"` — the three direct channels (phone / WhatsApp / email): a
 *    featured tile with the mascot, the channel name, and the actual
 *    number/address, so it reads as its own small CTA rather than an icon.
 *  - `"sm"` — the social platforms: a compact bubble, icon-first, with the
 *    label appearing on hover/focus instead of taking up permanent space.
 * One component covers both so the pointer-follow, bob loop, and entrance
 * spring stay a single implementation instead of being duplicated per size.
 */
function ContactMascotCard({
  s,
  i,
  size,
  reduce,
  parallaxActive,
}: {
  s: (typeof SOCIALS)[number];
  i: number;
  size: "lg" | "sm";
  reduce: boolean;
  parallaxActive: boolean;
}) {
  const isLg = size === "lg";
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springOpts = { stiffness: 300, damping: 22, mass: 0.4 };
  const followRange = isLg ? 6 : 4;
  const mascotX = useSpring(useTransform(rawX, [-1, 1], [-followRange, followRange]), springOpts);
  const mascotY = useSpring(useTransform(rawY, [-1, 1], [-followRange, followRange]), springOpts);

  const onPointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    rawY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };
  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const mascotSize = isLg ? 84 : 52;

  return (
    <motion.a
      href={s.href}
      target={s.href.startsWith("http") ? "_blank" : undefined}
      rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={s.label}
      title={s.label}
      onMouseEnter={playHover}
      onClick={playClick}
      onPointerMove={parallaxActive ? onPointerMove : undefined}
      onPointerLeave={parallaxActive ? onPointerLeave : undefined}
      variants={reduce ? mascotCardVariantsStatic : mascotCardVariants}
      whileHover={reduce ? undefined : isLg ? { y: -6, scale: 1.02 } : { y: -4, scale: 1.08 }}
      whileTap={reduce ? undefined : { scale: 0.96 }}
      transition={mascotSpring}
      className={
        isLg
          ? "group relative flex items-center gap-4 overflow-hidden rounded-[1.75rem] border border-[#A88765]/25 bg-white/[0.045] p-4 text-start backdrop-blur-sm transition-colors hover:border-[#A88765]/60 sm:p-5"
          : "group relative flex flex-col items-center justify-center gap-1.5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] py-3 backdrop-blur-sm transition-colors hover:border-[#A88765]/50"
      }
    >
      <span
        aria-hidden
        className={
          isLg
            ? "pointer-events-none absolute -end-6 -top-6 size-24 rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
            : "pointer-events-none absolute inset-x-3 top-2 h-8 rounded-full opacity-40 blur-xl transition-opacity duration-500 group-hover:opacity-70"
        }
        style={{ background: s.color }}
      />
      <motion.div
        className="relative shrink-0"
        style={parallaxActive ? { x: mascotX, y: mascotY } : undefined}
      >
        <motion.img
          src={s.mascot}
          alt=""
          aria-hidden
          width={mascotSize}
          height={mascotSize}
          loading="lazy"
          decoding="async"
          className="relative w-auto object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
          style={{ height: mascotSize, width: mascotSize }}
          animate={reduce ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 3 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
      {isLg ? (
        <span className="relative min-w-0 flex-1">
          <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#d8bd9c]">
            {s.label}
          </span>
          <span className="mt-1 block truncate text-[13px] font-semibold text-[#FCFBF9]" dir="ltr">
            {s.value}
          </span>
        </span>
      ) : (
        <span className="relative text-[10px] font-bold leading-tight text-[#FCFBF9]/80 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          {s.label}
        </span>
      )}
    </motion.a>
  );
}

export function Contact({
  lang,
  embedded = false,
}: {
  lang: Lang;
  /** When true, skip the outer `<section>`/background — used by `/contact`,
   *  which wraps this together with the request form in one shared section
   *  so the two read as a single block instead of two stacked ones. The
   *  homepage keeps rendering this standalone (`embedded` defaults to
   *  false), so its own `id="contact"` anchor and background are untouched. */
  embedded?: boolean;
}) {
  const ar = lang === "ar";
  const m = useMotionSafe();

  // Fine-pointer devices only (Phase M5/P2) — same capability gate used for
  // the Hero parallax, checked once here rather than per mascot card.
  const [pointerCapable, setPointerCapable] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setPointerCapable(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPointerCapable(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  const mascotParallaxActive = pointerCapable && !m.reduce;
  const primarySocials = SOCIALS.slice(0, 3);
  const secondarySocials = SOCIALS.slice(3);

  const body = (
    <div className="mx-auto w-full max-w-[80rem] px-4 sm:px-8 lg:px-12">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={m.staggerParent}
        className="max-w-3xl"
      >
        <motion.p
          variants={m.staggerChild}
          className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#d8bd9c]"
        >
          {ar ? "تواصل" : "Contact"}
        </motion.p>
        <motion.h2
          variants={m.staggerChild}
          className="font-display mt-3 text-[2rem] font-bold leading-[1.3] text-[#FCFBF9] sm:text-[2.6rem] lg:text-[3.1rem]"
        >
          {t.contact.title[lang]}
        </motion.h2>
        <motion.p
          variants={m.staggerChild}
          className="mt-4 max-w-xl text-[15px] leading-[1.95] text-white/70 sm:text-[16px]"
        >
          {t.contact.sub[lang]}
        </motion.p>
      </motion.div>

      {/* Channels — direct lines first (their own featured row, name + actual
          number/address), the social platforms after as a lighter secondary
          row. Nested stagger: this block and each row both carry
          `staggerParent`, so the cards fan in card-by-card rather than as
          one block, without the two rows needing separate scroll triggers. */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={m.staggerParent}
        className="mt-7 sm:mt-8"
      >
        <motion.div variants={m.staggerParent} className="grid gap-3 sm:grid-cols-3">
          {primarySocials.map((s, i) => (
            <ContactMascotCard
              key={s.label}
              s={s}
              i={i}
              size="lg"
              reduce={m.reduce}
              parallaxActive={mascotParallaxActive}
            />
          ))}
        </motion.div>
        <motion.div
          variants={m.staggerParent}
          className="mt-3 grid grid-cols-4 gap-2.5 sm:w-fit sm:grid-cols-4"
        >
          {secondarySocials.map((s, i) => (
            <ContactMascotCard
              key={s.label}
              s={s}
              i={i + primarySocials.length}
              size="sm"
              reduce={m.reduce}
              parallaxActive={mascotParallaxActive}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );

  if (embedded) return body;

  return (
    <section
      id="contact"
      className="leather-grain relative overflow-hidden bg-[#4A3023] py-20 sm:py-24 lg:py-28"
    >
      {body}
    </section>
  );
}

/* ============= SECTION TITLE ============= */
function SectionTitle({
  eyebrow,
  title,
  sub,
  theme = "dark",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  theme?: "dark" | "light";
}) {
  const light = theme === "light";
  const m = useMotionSafe();
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={m.staggerParent}
      className="title-bar"
    >
      <motion.div
        variants={m.staggerChild}
        className="mb-2 text-xs font-bold uppercase tracking-[0.4em] text-[#A88765]"
      >
        — {eyebrow}
      </motion.div>
      <motion.h2
        variants={m.staggerChild}
        className="font-display text-4xl font-extrabold sm:text-5xl"
        style={{ color: light ? "#1C1B19" : "var(--fg)" }}
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          variants={m.staggerChild}
          className="mt-3 text-base"
          style={{ color: light ? "#6B6259" : "var(--fg-soft)" }}
        >
          {sub}
        </motion.p>
      )}
    </motion.div>
  );
}

