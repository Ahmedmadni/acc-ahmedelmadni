import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import {
  SOFTWARE_CATEGORY_LABELS,
  SOFTWARE_ECOSYSTEM,
  type SoftwareEntry,
} from "@/lib/software-catalog";

// Keep a short editorial set in the sticky track. The full catalog stays below.
const highlightedIds = new Set(["oracle", "odoo", "al-shamel", "power-bi"]);
const highlights = SOFTWARE_ECOSYSTEM.filter(({ id }) => highlightedIds.has(id));

export function SoftwareEcosystem({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const sectionRef = useRef<HTMLDivElement>(null);
  const catalogRef = useRef<HTMLDetailsElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const cardCount = highlights.length;

  const activeIndex = useTransform(scrollYProgress, [0, 1], [0, cardCount - 1]);

  const [activeCard, setActiveCard] = useState(0);

  useMotionValueEvent(activeIndex, "change", (value) => {
    const nextIndex = Math.max(0, Math.min(cardCount - 1, Math.round(value)));

    setActiveCard(nextIndex);
  });

  const showCatalog = () => {
    const catalog = catalogRef.current;
    if (!catalog) return;
    catalog.open = true;
    catalog.querySelector("summary")?.focus({ preventScroll: true });
    catalog.scrollIntoView({ block: "start", behavior: "instant" });
  };

  return (
    <section
      id="software"
      dir={ar ? "rtl" : "ltr"}
      aria-label={ar ? "الأنظمة والبرامج" : "Systems & Software"}
      className="relative z-10 bg-[#F5F2ED] lg:rounded-t-[2.5rem] lg:shadow-[0_-24px_60px_-30px_rgba(15,14,13,0.35)]"
    >
      {/* Native vertical document flow on small screens and for reduced motion. */}
      <div
        data-software-static
        className="software-static mx-auto w-full max-w-[80rem] px-4 py-10 sm:px-8"
      >
        <SoftwareList lang={lang} intro />
      </div>
      <div data-software-scroll-track className="software-motion-only relative overflow-x-clip">
        <div
          ref={sectionRef}
          className="relative mx-auto min-h-[280svh] w-full max-w-[90rem] px-4 sm:px-8 lg:px-12"
        >
          <div data-software-sticky className="sticky top-0 flex min-h-svh items-center py-10">
            <div className="grid w-full items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-16">
              {/* LEFT — STACKED SOFTWARE CARDS */}
              <div
                className="relative order-2 h-[22rem] sm:h-[30rem] lg:order-1 lg:col-span-7 lg:h-[min(34rem,74svh)]"
                aria-hidden="true"
              >
                {highlights.map((software, index) => (
                  <StackedSoftwareCard
                    key={software.id}
                    software={software}
                    index={index}
                    total={cardCount}
                    scrollProgress={activeIndex}
                    isActive={index === activeCard}
                    ar={ar}
                  />
                ))}
              </div>

              {/* RIGHT — FIXED BROWN CARD */}
              <div className="relative order-1 lg:order-2 lg:col-span-5">
                <FeatureCard ar={ar} activeCard={activeCard} showCatalog={showCatalog} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <details
        ref={catalogRef}
        id="software-catalog"
        data-software-catalog
        className="software-motion-only group mx-auto max-w-[80rem] scroll-mt-24 px-4 pb-12 sm:px-8 lg:px-12"
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-xl border border-[#A88765]/45 bg-[#FCFBF9] px-5 py-3 font-semibold text-[#4A3023] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#76543F] [&::-webkit-details-marker]:hidden">
          <span>
            {ar ? "عرض كل الأنظمة" : "View all systems"} ({SOFTWARE_ECOSYSTEM.length})
          </span>
          <ChevronDown aria-hidden className="size-5 shrink-0 group-open:rotate-180" />
        </summary>
        <SoftwareList lang={lang} />
      </details>
    </section>
  );
}

function SoftwareList({ lang, intro }: { lang: Lang; intro?: boolean }) {
  const ar = lang === "ar";
  return (
    <div>
      {intro && (
        <>
          <p className="text-xs font-semibold text-[#7C6045]">
            {ar ? "الأنظمة والبرامج" : "Systems & Software"}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#1C1B19]">
            {ar ? "أعمل على مجموعة متنوعة من الأنظمة" : "I work across a range of platforms"}
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#746E67]">
            {ar
              ? "أعمل على مجموعة متنوعة من الأنظمة والبرامج المحاسبية وأنظمة ERP، مع القدرة على إدارة الدورة المحاسبية وإعداد التقارير والتحليلات المالية."
              : "I work across a range of accounting platforms and ERP systems, managing full accounting cycles alongside financial reporting and analysis."}
          </p>
        </>
      )}
      <ul
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        aria-label={ar ? "البرامج المحاسبية" : "Accounting platforms"}
      >
        {SOFTWARE_ECOSYSTEM.map((software, index) => (
          <li
            key={software.id}
            data-software-id={software.id}
            className="min-w-0 rounded-[1.5rem] border border-[#E3DDD5] bg-[#FCFBF9] p-5"
          >
            <div className="flex justify-between gap-3 text-xs text-[#7C6045]">
              <span>{SOFTWARE_CATEGORY_LABELS[software.category][lang]}</span>
              <span dir="ltr" className="font-mono">
                {String(index + 1).padStart(2, "0")} / {SOFTWARE_ECOSYSTEM.length}
              </span>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-[#E3DDD5] bg-white p-2">
                {software.logo ? (
                  <img
                    src={software.logo}
                    alt=""
                    className="size-full object-contain"
                    loading="lazy"
                  />
                ) : (
                  <span className="font-display text-xl font-bold text-[#4A3023]">
                    {software.mark}
                  </span>
                )}
              </div>
              <h3 className="min-w-0 break-words font-display text-xl font-bold text-[#1C1B19]">
                {ar ? (software.nameAr ?? software.name) : software.name}
              </h3>
            </div>
            <p className="mt-4 text-xs leading-6 text-[#746E67]">
              {ar
                ? "أستخدم هذا النظام ضمن بيئة العمل المحاسبية والتشغيلية حسب طبيعة النشاط."
                : "Used across accounting and operational workflows to fit the business."}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StackedSoftwareCard({
  software,
  index,
  total,
  scrollProgress,
  isActive,
  ar,
}: {
  software: SoftwareEntry;
  index: number;
  total: number;
  scrollProgress: MotionValue<number>;
  isActive: boolean;
  ar: boolean;
}) {
  const position = useTransform(scrollProgress, (progress) => progress - index);

  const y = useTransform(position, (value) => {
    if (value > 0) {
      return -Math.min(value * 95, 190);
    }

    return Math.min(Math.abs(value) * 26, 105);
  });

  const scale = useTransform(position, (value) => {
    if (value > 0) {
      return Math.max(1 - value * 0.035, 0.93);
    }

    return Math.max(1 - Math.abs(value) * 0.055, 0.78);
  });

  const rotate = useTransform(position, (value) => {
    if (value > 0) {
      return Math.max(value * -1.5, -4);
    }

    return Math.min(Math.abs(value) * 0.6, 2);
  });

  // Neighbors are plain card backs. The front card itself is always opaque.
  const backingOpacity = useTransform(position, (value) => Math.max(0, 1 - Math.abs(value) * 0.55));

  const category = ar
    ? SOFTWARE_CATEGORY_LABELS[software.category].ar
    : SOFTWARE_CATEGORY_LABELS[software.category].en;

  const label = ar && software.nameAr ? software.nameAr : software.name;

  return (
    <motion.div
      style={{
        y,
        scale,
        opacity: isActive ? 1 : backingOpacity,
        rotate,
        zIndex: isActive ? total + 1 : total - index,
      }}
      data-software-id={software.id}
      data-software-front={isActive ? "true" : undefined}
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div className="group relative flex h-[22rem] w-[90%] max-w-[40rem] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-[#E3DDD5] bg-[#FCFBF9] p-5 shadow-[0_30px_80px_-40px_rgba(74,48,35,0.55)] transition-shadow duration-500 hover:shadow-[0_40px_100px_-40px_rgba(74,48,35,0.7)] sm:h-[28rem] sm:w-[86%] sm:rounded-[2rem] sm:p-8 lg:h-full lg:p-9">
        {isActive && (
          <>
            {/* Background index */}
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-8 -end-2 font-display text-[9rem] font-bold leading-none text-[#4A3023]/[0.045] sm:text-[13rem]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="relative z-10">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full border border-[#A88765]/30 bg-[#A88765]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#7C6045]">
                  {category}
                </span>

                <span dir="ltr" className="font-mono text-[12px] text-[#8A8078]">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-10 flex items-center gap-5 sm:gap-6">
                {/* Logo tile. `object-contain` plus a fixed square tile keeps wildly
                different source aspect ratios optically consistent — nothing is
                cropped or stretched, and the padding stops wide wordmarks from
                touching the edges. Sized to stay a step below the name so the
                name remains the loudest thing in the card. */}
                <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#E3DDD5] bg-white p-2.5 shadow-sm sm:size-28 sm:p-3.5 lg:size-32">
                  {software.logo ? (
                    <img
                      src={software.logo}
                      alt=""
                      className="size-full object-contain"
                      loading="lazy"
                    />
                  ) : (
                    <span className="font-display text-2xl font-bold text-[#4A3023] sm:text-4xl">
                      {software.mark}
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A88765]">
                    {ar ? "نظام / برنامج" : "System / Software"}
                  </p>

                  {/* `truncate` brings `overflow: hidden`, so the line box has to
                  be tall enough to hold the glyphs or it shaves their tops —
                  at 48px the ink measures 56px, so leading must clear ~1.17.
                  Font size steps down on mobile (and the logo tile shrinks
                  above) so longer names like "Zoho Books" or "Power BI" fit
                  within the available width instead of being clipped by
                  `truncate` — verified live: those names were being cut off
                  mid-word on a 390px viewport before this fix. */}
                  <h3 className="font-display mt-2 break-words text-[1.7rem] font-bold leading-[1.25] tracking-tight text-[#1C1B19] sm:text-[2.35rem] lg:text-[3rem]">
                    {label}
                  </h3>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8 flex items-end justify-between gap-5">
              <p className="max-w-sm text-[14px] leading-8 text-[#746E67]">
                {ar
                  ? "أستخدم هذا النظام ضمن بيئة العمل المحاسبية والتشغيلية حسب طبيعة النشاط واحتياجات المنشأة."
                  : "Used across accounting and operational workflows according to the business environment and reporting needs."}
              </p>

              <span
                aria-hidden
                className="hidden size-12 shrink-0 items-center justify-center rounded-full border border-[#A88765]/40 text-[#7C6045] transition-transform duration-500 group-hover:rotate-45 sm:flex"
              >
                ↗
              </span>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}

function FeatureCard({
  ar,
  activeCard,
  showCatalog,
}: {
  ar: boolean;
  activeCard: number;
  showCatalog: () => void;
}) {
  const activeSoftware = highlights[activeCard];

  const activeName = ar && activeSoftware.nameAr ? activeSoftware.nameAr : activeSoftware.name;

  const activeCategory = ar
    ? SOFTWARE_CATEGORY_LABELS[activeSoftware.category].ar
    : SOFTWARE_CATEGORY_LABELS[activeSoftware.category].en;

  return (
    <div
      data-software-active={activeCard}
      data-software-active-id={activeSoftware.id}
      className="leather-grain relative mx-auto min-h-[22rem] w-full max-w-[31rem] overflow-hidden rounded-[1.5rem] bg-[#4A3023] p-5 shadow-[0_35px_90px_-35px_rgba(28,27,25,0.65)] sm:min-h-[28rem] sm:rounded-[2rem] sm:p-8 lg:min-h-[min(34rem,74svh)] lg:p-8"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-12 -end-8 font-display text-[10rem] font-bold leading-none text-white/[0.05] sm:text-[14rem]"
      >
        ERP
      </span>

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D8BD9C]">
            {ar ? "الأنظمة والبرامج" : "Systems & Software"}
          </h2>

          <p className="mt-3 font-mono text-[12px] text-[#D8BD9C]/70">
            <bdi dir="ltr">
              {String(activeCard + 1).padStart(2, "0")} /{" "}
              {String(highlights.length).padStart(2, "0")}
            </bdi>
          </p>

          <div className="my-6">
            <div className="flex items-center gap-4 sm:gap-5">
              {/* Same tile treatment as the stacked cards, one size down so the
                  two panels stay in proportion side by side. */}
              <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/[0.08] p-2.5 sm:size-24 sm:p-3.5 lg:size-28">
                {activeSoftware.logo ? (
                  <img src={activeSoftware.logo} alt="" className="size-full object-contain" />
                ) : (
                  <span className="font-display text-2xl font-bold text-[#E9D9C3] sm:text-4xl">
                    {activeSoftware.mark}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D8BD9C]">
                  {activeCategory}
                </p>

                <h3 className="font-display mt-2 break-words text-[1.5rem] font-bold leading-[1.25] text-[#FCFBF9] sm:text-[2.1rem] lg:text-[2.6rem]">
                  {activeName}
                </h3>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-4 h-px bg-white/15" />

          <p className="max-w-md text-[14px] leading-8 text-[#E9D9C3]">
            {ar
              ? "أعمل على مجموعة متنوعة من الأنظمة والبرامج المحاسبية وأنظمة ERP، مع القدرة على إدارة الدورة المحاسبية وإعداد التقارير والتحليلات المالية."
              : "I work across a range of accounting platforms and ERP systems, managing full accounting cycles alongside financial reporting and analysis."}
          </p>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <span className="rounded-full border border-[#A88765]/40 bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-semibold text-[#E9D9C3]">
              {ar ? "دورة محاسبية كاملة" : "Full accounting cycle"}
            </span>

            <span className="rounded-full border border-[#A88765]/40 bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-semibold text-[#E9D9C3]">
              {ar ? "تقارير وتحليل" : "Reporting & analysis"}
            </span>
          </div>
          <button
            type="button"
            aria-controls="software-catalog"
            onClick={showCatalog}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D8BD9C]/60 px-4 text-sm font-semibold text-[#FCFBF9] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9D9C3]"
          >
            {ar ? "عرض كل الأنظمة" : "View all systems"}
            <ChevronDown aria-hidden className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
