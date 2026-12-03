import { useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Lang } from "@/lib/i18n";
import { useMotionSafe } from "@/lib/motion";
import { SOFTWARE_CATEGORY_LABELS, SOFTWARE_ECOSYSTEM } from "@/lib/software-catalog";

export function SoftwareEcosystem({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const m = useMotionSafe();
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const Previous = ar ? ArrowRight : ArrowLeft;
  const Next = ar ? ArrowLeft : ArrowRight;

  const navigate = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    const distance = track.clientWidth * (ar ? -1 : 1) * direction;
    track.scrollBy({ left: distance, behavior: m.reduce ? "instant" : "smooth" });
  };

  const updateActive = () => {
    const track = trackRef.current;
    if (!track) return;
    const bounds = track.getBoundingClientRect();
    let closest = 0;
    let distance = Infinity;
    Array.from(track.children).forEach((child, index) => {
      const rect = child.getBoundingClientRect();
      const delta = Math.abs(ar ? bounds.right - rect.right : rect.left - bounds.left);
      if (delta < distance) {
        closest = index;
        distance = delta;
      }
    });
    setActive(closest);
  };

  return (
    <section
      id="software"
      dir={ar ? "rtl" : "ltr"}
      className="relative bg-surface-raised py-10 text-ink sm:py-12 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[80rem] px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={m.reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={m.reveal}
          className="flex flex-wrap items-end justify-between gap-5"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-brand-strong">
              {ar ? "الأنظمة والبرامج" : "Systems & Software"}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-relaxed sm:text-3xl">
              {ar ? "أعمل على مجموعة متنوعة من الأنظمة" : "I work across a range of platforms"}
            </h2>
            <p className="mt-3 text-sm leading-7 text-ink-muted">
              {ar
                ? "أعمل على مجموعة متنوعة من الأنظمة والبرامج المحاسبية وأنظمة ERP، مع القدرة على إدارة الدورة المحاسبية وإعداد التقارير والتحليلات المالية."
                : "I work across a range of accounting platforms and ERP systems, managing full accounting cycles alongside financial reporting and analysis."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate(-1)}
              aria-label={ar ? "البرامج السابقة" : "Previous platforms"}
              title={ar ? "البرامج السابقة" : "Previous platforms"}
              aria-controls="software-track"
            >
              <Previous className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate(1)}
              aria-label={ar ? "البرامج التالية" : "Next platforms"}
              title={ar ? "البرامج التالية" : "Next platforms"}
              aria-controls="software-track"
            >
              <Next className="size-4" />
            </Button>
          </div>
        </motion.div>
        <ul
          ref={trackRef}
          id="software-track"
          aria-label={ar ? "البرامج المحاسبية" : "Accounting platforms"}
          tabIndex={0}
          onScroll={updateActive}
          className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand [scrollbar-width:thin] sm:mt-8"
        >
          {SOFTWARE_ECOSYSTEM.map((software, index) => (
            <li
              key={software.id}
              className="flex min-h-60 w-[82%] shrink-0 snap-start flex-col justify-between rounded-lg border border-hairline bg-surface p-5 sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3 text-xs text-ink-muted">
                  <span className="text-brand-strong">
                    {SOFTWARE_CATEGORY_LABELS[software.category][lang]}
                  </span>
                  <span className="font-mono" dir="ltr">
                    {String(index + 1).padStart(2, "0")} / {SOFTWARE_ECOSYSTEM.length}
                  </span>
                </div>
                <div className="mt-5 flex items-center gap-4">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-md border border-hairline bg-surface-raised p-2">
                    {software.logo ? (
                      <img
                        src={software.logo}
                        alt={`${ar ? (software.nameAr ?? software.name) : software.name} logo`}
                        className="size-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <span className="text-xl font-bold text-brand-strong">{software.mark}</span>
                    )}
                  </div>
                  <h3 className="min-w-0 break-words font-display text-lg font-bold leading-7">
                    {ar ? (software.nameAr ?? software.name) : software.name}
                  </h3>
                </div>
              </div>
              <p className="mt-5 text-xs leading-6 text-ink-muted">
                {ar
                  ? "أستخدم هذا النظام ضمن بيئة العمل المحاسبية والتشغيلية حسب طبيعة النشاط."
                  : "Used across accounting and operational workflows to fit the business."}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
          <span>
            {ar
              ? "دورة محاسبية كاملة · تقارير وتحليل"
              : "Full accounting cycle · Reporting & analysis"}
          </span>
          <span className="font-mono" dir="ltr">
            {String(active + 1).padStart(2, "0")} / {SOFTWARE_ECOSYSTEM.length}
          </span>
        </div>
      </div>
    </section>
  );
}
