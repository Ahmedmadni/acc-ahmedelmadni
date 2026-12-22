import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpLeft, MapPin } from "lucide-react";
import { Link as RouterLink } from "@tanstack/react-router";
import { t, type Lang } from "@/lib/i18n";
import { EASE, springSoft, useMotionSafe } from "@/lib/motion";
import { playClick, playHover } from "@/lib/sound";
import portraitImg from "@/assets/ahmed-portrait-charcoal-likeness.webp";

/** Native aspect ratio of the cropped portrait asset (w/h) — the frame below
 * is positioned as a percentage of this exact box, so it lines up with the
 * figure's shoulders at every breakpoint. */
const PORTRAIT_RATIO = 608 / 1088;

/** An elongated, chamfered-corner octagon — the "specific geometric shape"
 * standing in for a plain rectangle. Drawn once and reused for both the
 * behind-figure and in-front-of-figure passes (see `PortraitTilt`). */
const OCTAGON_PATH = "M16,0 L84,0 L100,10 L100,90 L84,100 L16,100 L0,90 L0,10 Z";

/** Compact bilingual editorial layout: statement and specialties beside the
 * portrait, with a separate full-width metrics band. Keep document flow on
 * narrow screens and retain only the portrait's optional pointer tilt. */
const EXPERTISE: { ar: string; en: string }[] = [
  { ar: "التقارير المالية", en: "Financial Reporting" },
  { ar: "محاسبة التكاليف", en: "Cost Accounting" },
  { ar: "تحليل المشاريع المالي", en: "Project Financial Analysis" },
  { ar: "الزكاة والضريبة", en: "Tax & Zakat Compliance" },
  { ar: "القوائم المالية", en: "Financial Statements" },
  { ar: "أنظمة ERP والمحاسبة", en: "ERP & Accounting Systems" },
];

/** Per-element fade-up with its own delay/distance — avoids a uniform stagger. */
function fadeUp(reduce: boolean, delay: number, distance = 16, duration = 0.5) {
  return {
    hidden: { opacity: 0, y: reduce ? 0 : distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduce ? { duration: 0.2 } : { duration, ease: EASE.out, delay },
    },
  };
}

/** Expertise chips: alternating x-offset by index, tween (no bounce), own timing. */
function expertiseItemVariants(reduce: boolean) {
  return {
    hidden: (i: number) => ({
      opacity: 0,
      y: reduce ? 0 : 14,
      x: reduce ? 0 : i % 2 === 0 ? -6 : 6,
    }),
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      x: 0,
      transition: reduce ? { duration: 0.2 } : { duration: 0.42, ease: EASE.out, delay: i * 0.05 },
    }),
  };
}

/** Stat figures: a slightly stronger entrance (scale + rise), its own beat. */
function statVariants(reduce: boolean, delay: number) {
  return {
    hidden: { opacity: 0, y: reduce ? 0 : 16, scale: reduce ? 1 : 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: reduce ? { duration: 0.2 } : { duration: 0.5, ease: EASE.emphasis, delay },
    },
  };
}

export function AboutMe({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const m = useMotionSafe();
  const labelRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: labelRef, offset: ["start 94%", "start 75%"] });
  const [pointerCapable, setPointerCapable] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setPointerCapable(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPointerCapable(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <section
      id="about-me"
      dir={ar ? "rtl" : "ltr"}
      aria-labelledby="about-me-title"
      className="relative overflow-hidden bg-[#F6F4F0] py-10 sm:py-12 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[80rem] px-4 sm:px-8 lg:px-12">
        <div
          data-about-layout="intro"
          className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14"
        >
          <motion.div
            initial={m.reduce ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="min-w-0 lg:col-span-8"
          >
            <motion.p
              ref={labelRef}
              variants={fadeUp(m.reduce, 0, 8, 0.4)}
              className="inline-flex flex-col items-start gap-1.5 text-[13px] font-bold text-[#76543F]"
            >
              {t.about.title[lang]}
              <motion.span
                aria-hidden="true"
                data-about-scroll-rule
                className="h-0.5 w-9 rounded-full bg-[#A88765] motion-reduce:transform-none! max-lg:transform-none!"
                style={{
                  scaleX: scrollYProgress,
                  transformOrigin: ar ? "right" : "left",
                }}
              />
            </motion.p>
            <motion.h2
              id="about-me-title"
              variants={fadeUp(m.reduce, 0.08, 14, 0.5)}
              className="font-display mt-3 max-w-[44rem] text-[clamp(1.65rem,1.3rem_+_1.45vw,2.65rem)] font-bold leading-[1.35] text-[#1C1B19] [text-wrap:balance]"
            >
              {ar
                ? "محاسب، محلل مالي، وشريك في اتخاذ القرار"
                : "Accountant, financial analyst, and a partner in your decisions"}
            </motion.h2>
            <motion.p
              variants={fadeUp(m.reduce, 0.15, 10, 0.45)}
              className="mt-3 max-w-[44rem] text-[15px] leading-[1.85] text-[#5c564e] sm:text-[16px]"
            >
              {t.about.body[lang]}
            </motion.p>
            <motion.div
              variants={fadeUp(m.reduce, 0.22, 8, 0.4)}
              className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <div className="flex min-w-0 items-center gap-2 text-[13px] text-[#5c564e]">
                <MapPin aria-hidden className="size-4 shrink-0 text-[#76543F]" />
                {t.hero.location[lang]}
              </div>
              <RouterLink
                to="/about"
                onMouseEnter={playHover}
                onClick={playClick}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#A88765]/50 bg-white px-5 py-2 text-[14px] font-semibold text-[#1C1B19] transition-colors hover:border-[#76543F] hover:bg-[#A88765]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#76543F]"
              >
                {ar ? "تعرّف عليّ أكثر" : "More about me"}
                <ArrowUpLeft aria-hidden className="size-4 shrink-0 text-[#76543F] ltr:rotate-90" />
              </RouterLink>
            </motion.div>

            <motion.ul
              data-about-layout="expertise"
              initial={m.reduce ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              aria-label={ar ? "مجالات الخبرة" : "Areas of expertise"}
              className="mt-5 grid list-none grid-cols-2 gap-2 sm:grid-cols-3 lg:mt-6"
            >
              {EXPERTISE.map((e, i) => (
                <motion.li
                  key={e.en}
                  custom={i}
                  variants={expertiseItemVariants(m.reduce)}
                  className="flex min-w-0 items-center gap-2 rounded-lg border border-[#E3DED7] bg-white/80 px-3 py-2.5"
                >
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-[#A88765]" />
                  <span className="text-[13px] font-semibold leading-snug text-[#1C1B19]">
                    {ar ? e.ar : e.en}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
          <div data-about-layout="portrait" className="flex min-w-0 justify-center lg:col-span-4">
            <PortraitTilt reduce={m.reduce} pointerCapable={pointerCapable} lang={lang} />
          </div>
        </div>

        <motion.dl
          data-about-layout="stats"
          initial={m.reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-6 grid grid-cols-2 gap-x-3 gap-y-4 border-t border-[#DCD5CC] pt-5 text-center sm:mt-8 sm:grid-cols-4 sm:gap-4"
        >
          {t.stats.map((s, i) => (
            <motion.div key={s.en} variants={statVariants(m.reduce, i * 0.06)} className="min-w-0">
              <dt className="text-[12px] leading-snug text-[#5c564e] sm:text-[13px]">{s[lang]}</dt>
              <dd className="mt-1">
                <StatCounter
                  value={s.v}
                  reduce={m.reduce}
                  className="font-display block text-[1.6rem] font-bold leading-[1.3] tabular-nums text-[#76543F] sm:text-[2rem]"
                />
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

/**
 * The portrait: a hairline geometric frame (a chamfered octagon, not a plain
 * rectangle) traces around the figure instead of sitting inside a filled
 * card. The same outline is drawn twice — once *behind* the figure, so it
 * reads as a frame the head rises clear of at the top (visible only where
 * the cutout doesn't cover it), and once more, clipped to just its bottom
 * edge, *in front* of the figure, so that segment crosses over the lower
 * crop like a belt line. The photo itself fades out (mask-image) right at
 * that same crossing point, turning the source photo's abrupt mid-thigh cut
 * into a deliberate dissolve instead of a hard edge. A pointer-driven 3D
 * tilt (fine-pointer + motion-safe only) moves the whole card as one plane —
 * rotateY follows horizontal cursor position, rotateX follows vertical, both
 * sprung for a smooth settle rather than snapping. A small glare highlight
 * tracks the cursor for the "premium card" read.
 */
function PortraitTilt({
  reduce,
  pointerCapable,
  lang,
}: {
  reduce: boolean;
  pointerCapable: boolean;
  lang: Lang;
}) {
  const ar = lang === "ar";
  const tiltActive = pointerCapable && !reduce;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const tiltSpring = { stiffness: 120, damping: 16, mass: 0.6 };
  const rotateY = useSpring(useTransform(rawX, [-1, 1], [-5, 5]), tiltSpring);
  const rotateX = useSpring(useTransform(rawY, [-1, 1], [4, -4]), tiltSpring);
  const glareX = useTransform(rawX, [-1, 1], [15, 85]);
  const glareY = useTransform(rawY, [-1, 1], [15, 85]);
  const glareBg = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(420px circle at ${x}% ${y}%, rgba(255,255,255,0.35), transparent 55%)`,
  );

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    rawY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };
  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 24 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: reduce ? 0.3 : 0.8, ease: EASE.emphasis, delay: 0.12 }}
      className="relative w-full max-w-[10.5rem] sm:max-w-[13rem] lg:max-w-[15rem] xl:max-w-[16rem]"
      style={{ perspective: 1200 }}
    >
      {/* Ambient bronze glow behind the whole card */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(168,135,101,0.16),transparent_72%)] blur-2xl"
      />

      <motion.div
        onPointerMove={tiltActive ? onPointerMove : undefined}
        onPointerLeave={tiltActive ? onPointerLeave : undefined}
        whileHover={reduce ? undefined : { scale: 1.015 }}
        transition={springSoft}
        style={{
          aspectRatio: PORTRAIT_RATIO,
          rotateX: tiltActive ? rotateX : 0,
          rotateY: tiltActive ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full"
      >
        {/* Frame, pass 1 — sits BEHIND the figure, starting right at
            shoulder height so the head clears its top edge entirely and
            reads against open space, not against the frame. Fully
            transparent: only the hairline stroke exists, no fill. */}
        <div aria-hidden className="absolute inset-x-[9%] z-0" style={{ top: "21%", bottom: "5%" }}>
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
            className="h-full w-full"
          >
            <path
              d={OCTAGON_PATH}
              stroke="#A88765"
              strokeWidth={1.5}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        <img
          src={portraitImg}
          alt={ar ? "أحمد المدني" : "Ahmed Elmadani"}
          width={608}
          height={1088}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 z-10 h-full w-full object-contain drop-shadow-[0_26px_34px_rgba(28,27,25,0.25)]"
          style={{
            maskImage: "linear-gradient(to bottom, #000 82%, transparent 98%)",
            WebkitMaskImage: "linear-gradient(to bottom, #000 82%, transparent 98%)",
          }}
        />

        {/* Frame, pass 2 — the identical outline again, clipped to just its
            bottom edge and corners, layered IN FRONT of the figure so that
            segment crosses the lower crop like a belt line — the same
            outline reading as behind the figure at the shoulders and in
            front of it at the hem is what gives the shape real depth. */}
        <div
          aria-hidden
          className="absolute inset-x-[9%] z-20"
          style={{ top: "21%", bottom: "5%", clipPath: "inset(76% 0% 0% 0%)" }}
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
            className="h-full w-full"
          >
            <path
              d={OCTAGON_PATH}
              stroke="#A88765"
              strokeWidth={1.5}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        {/* Cursor-tracking glare — purely decorative, so it's excluded from
            the accessibility tree and never intercepts pointer events. */}
        {tiltActive && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-30"
            style={{ background: glareBg, mixBlendMode: "overlay" }}
          />
        )}

        {/* Availability chip — the one accent on the composition; the
            stats band in the text column already carries the numbers, so
            this stays to a single, real status line rather than adding a
            second badge. */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: reduce ? 0.2 : 0.5, ease: EASE.out, delay: 0.5 }}
          className="absolute inset-x-0 bottom-0 z-30 mx-auto flex w-fit items-center gap-2 rounded-full border border-[#E3DED7] bg-white/95 px-3.5 py-2 text-[12px] font-semibold text-[#1C1B19] shadow-[0_10px_30px_-12px_rgba(28,27,25,0.35)] backdrop-blur"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-emerald-500/60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          {ar ? "متاح للعمل" : "Available for work"}
        </motion.div>
      </motion.div>

      {/* Grounding shadow beneath the whole card — reads as contact with the
          surface instead of a card floating with nothing beneath it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-3 left-1/2 h-8 w-2/3 -translate-x-1/2 rounded-full bg-[#1C1B19]/15 blur-xl"
      />
    </motion.div>
  );
}

/**
 * Count-up of a real figure ("5+", "13", "100%", "50+"). Animates the numeric
 * part once when it scrolls into view; under reduced motion it shows the final
 * value immediately. Never invents or inflates a value.
 */
function StatCounter({
  value,
  reduce,
  className,
}: {
  value: string;
  reduce: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2, margin: "0px 0px -10% 0px" });
  const match = value.match(/\d+/);
  const target = match ? parseInt(match[0], 10) : 0;
  const prefix = match ? value.slice(0, match.index) : "";
  const suffix = match ? value.slice((match.index ?? 0) + match[0].length) : "";
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!target) return;
    if (reduce) {
      setN(target);
      return;
    }
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1200;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, reduce]);

  return (
    <span ref={ref} className={className}>
      {/* Isolate the figure as LTR so "5+" / "50+" / "100%" keep their sign on
          the correct side inside the RTL layout (otherwise it renders "+5"). */}
      <span dir="ltr" style={{ unicodeBidi: "isolate" }}>
        {target && !reduce ? `${prefix}${n}${suffix}` : value}
      </span>
    </span>
  );
}
