import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpLeft, ArrowUpRight, ChevronLeft, ChevronRight, Globe } from "lucide-react";
import { useMotionSafe } from "@/lib/motion";
import type { Lang } from "@/lib/i18n";
import { featuredProjects, type FeaturedProject } from "@/data/featured-projects";

const SHOT_W = 760;
const SHOT_H = 475; // 16:10

const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/** Fixed screenshot of each project, with a shimmer while it loads. */
function ProjectShot({ src, url, alt }: { src?: string; url: string; alt: string }) {
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(src ? "loading" : "failed");
  const imgRef = useRef<HTMLImageElement>(null);

  // Images can finish loading before hydration attaches onLoad.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setStatus("ready");
  }, []);

  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-surface/10">
      {status !== "ready" && (
        <div
          className={`absolute inset-0 ${status === "loading" ? "works-shimmer" : ""}`}
          aria-hidden="true"
        >
          {status === "failed" && (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-surface/60">
              <Globe className="size-6 text-brand" />
              <span className="font-mono text-[11px]" dir="ltr">
                {hostOf(url)}
              </span>
            </div>
          )}
        </div>
      )}
      {src && status !== "failed" && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={SHOT_W}
          height={SHOT_H}
          loading="lazy"
          decoding="async"
          draggable={false}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("failed")}
          className={`h-full w-full object-cover object-top transition-[opacity,transform] duration-700 ease-out group-hover:scale-110 motion-reduce:group-hover:scale-100 ${
            status === "ready" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}

function ProjectCard({ project, ar }: { project: FeaturedProject; ar: boolean }) {
  const title = ar ? project.titleAr : project.titleEn;
  const Arrow = ar ? ArrowUpLeft : ArrowUpRight;
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      dir={ar ? "rtl" : "ltr"}
      className="works-card group relative block w-[min(82vw,300px)] shrink-0 snap-start overflow-hidden rounded-lg border border-surface/12 bg-surface/[0.04] backdrop-blur-sm transition-[border-color,transform,box-shadow] duration-500 hover:border-brand/60 motion-safe:hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:w-[300px]"
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-surface/10 px-3 py-2">
        <span className="flex gap-1.5" dir="ltr" aria-hidden="true">
          <span className="size-2 rounded-full bg-window-close/70" />
          <span className="size-2 rounded-full bg-window-min/70" />
          <span className="size-2 rounded-full bg-window-max/70" />
        </span>
        <span className="truncate font-mono text-[10.5px] text-surface/50" dir="ltr">
          {hostOf(project.url)}
        </span>
      </div>
      <div className="relative">
        <ProjectShot
          src={project.shot}
          url={project.url}
          alt={ar ? `لقطة من موقع ${title}` : `Screenshot of ${title}`}
        />
        <span className="absolute start-3 top-3 rounded-full border border-brand/40 bg-ink/75 px-2.5 py-1 text-[11px] font-medium text-brand backdrop-blur-md">
          {ar ? project.categoryAr : project.categoryEn}
        </span>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/80 to-transparent" />
      </div>
      <div className="space-y-1.5 p-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[15px] font-semibold leading-7 text-surface-raised">
            {title}
          </h3>
          <Arrow
            className="mt-1 size-4 shrink-0 text-brand opacity-60 transition-opacity group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>
        <p className="line-clamp-2 text-[12.5px] leading-6 text-surface/65">
          {ar ? project.descAr : project.descEn}
        </p>
        <ul className="flex flex-wrap gap-1.5 pt-1" dir="ltr">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded border border-surface/10 px-2 py-0.5 font-mono text-[10.5px] text-surface/55"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </a>
  );
}

function ProjectRow({ items, ar, row }: { items: FeaturedProject[]; ar: boolean; row: number }) {
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const label = ar ? `صف المشاريع ${row}` : `Projects row ${row}`;
  const id = `project-rail-${row}`;

  const updateEdges = () => {
    const el = rail.current;
    if (!el) return;
    const offset = Math.abs(el.scrollLeft);
    const start = offset <= 2;
    const end = offset >= el.scrollWidth - el.clientWidth - 2;
    setEdges((current) =>
      current.start === start && current.end === end ? current : { start, end },
    );
  };

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    // A language change moves the reading edge. Recheck overflow on resize.
    el.scrollTo({ left: 0, behavior: "instant" });
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ar]);

  const move = (direction: -1 | 1) => {
    const el = rail.current;
    const card = el?.firstElementChild;
    if (!el || !card || (direction < 0 ? edges.start : edges.end)) return;
    const advance =
      card.getBoundingClientRect().width + (parseFloat(getComputedStyle(el).columnGap) || 0);
    el.scrollBy({
      left: direction * (ar ? -1 : 1) * advance,
      behavior: "auto",
    });
  };

  const Previous = ar ? ChevronRight : ChevronLeft;
  const Next = ar ? ChevronLeft : ChevronRight;
  const buttonClass =
    "inline-flex size-11 items-center justify-center rounded-full border border-brand/50 text-brand hover:bg-brand/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-disabled:opacity-45 aria-disabled:hover:bg-transparent";

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
      <div className="mb-1 flex items-center justify-between gap-4">
        <p className="text-xs text-surface/65 sm:text-sm">{label}</p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={ar ? `${label}: السابق` : `${label}: previous`}
            title={ar ? "السابق" : "Previous"}
            aria-controls={id}
            aria-disabled={edges.start}
            onClick={() => move(-1)}
            className={buttonClass}
          >
            <Previous className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            aria-label={ar ? `${label}: التالي` : `${label}: next`}
            title={ar ? "التالي" : "Next"}
            aria-controls={id}
            aria-disabled={edges.end}
            onClick={() => move(1)}
            className={buttonClass}
          >
            <Next className="size-5" aria-hidden />
          </button>
        </div>
      </div>
      <div
        className="works-rail rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        id={id}
        ref={rail}
        tabIndex={0}
        role="region"
        aria-label={label}
        onScroll={updateEdges}
        onKeyDown={(event) => {
          if (
            event.target !== event.currentTarget ||
            !["ArrowLeft", "ArrowRight"].includes(event.key)
          )
            return;
          event.preventDefault();
          move((event.key === "ArrowRight") !== ar ? 1 : -1);
        }}
      >
        {items.map((p) => (
          <ProjectCard key={p.url} project={p} ar={ar} />
        ))}
      </div>
    </div>
  );
}

export function FeaturedProjects({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const motionSafe = useMotionSafe();
  const rowA = featuredProjects.slice(0, 7);
  const rowB = featuredProjects.slice(7, 14);

  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      dir={ar ? "rtl" : "ltr"}
      className="overflow-hidden bg-ink py-16 text-surface-raised sm:py-20"
    >
      <motion.div
        initial={motionSafe.reduce ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={motionSafe.reveal}
        className="mx-auto mb-6 flex max-w-7xl flex-col gap-4 px-4 sm:px-8 lg:mb-8 lg:flex-row lg:items-end lg:justify-between lg:px-12"
      >
        <div>
          <p className="mb-3 flex items-center gap-3 text-sm font-medium text-brand">
            <PanelsIcon />
            {ar ? "معرض المشاريع" : "Project showcase"}
            <span className="font-mono text-xs text-surface/50" dir="ltr">
              {String(featuredProjects.length).padStart(2, "0")} PROJECTS
            </span>
          </p>
          <h2
            id="featured-projects-heading"
            className="font-display text-3xl leading-[1.55] sm:text-4xl"
          >
            {ar ? "أحدث الأعمال" : "Featured work"}
            <span className="block text-brand">
              {ar ? "من الفكرة إلى منتج حيّ." : "From idea to live product."}
            </span>
          </h2>
        </div>
        <p className="max-w-md text-base leading-8 text-surface/65">
          {ar
            ? "مواقع ومنصات وتطبيقات صمّمتها وطوّرتها بأسلوب الفايب كودينج، تجمع وضوح الواجهة ودقة المنطق خلفها."
            : "Websites, platforms and apps I designed and built with vibe coding—clear interfaces backed by precise logic."}
        </p>
      </motion.div>

      <div className="space-y-5">
        <motion.div
          initial={{ opacity: 0.78, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="motion-reduce:transform-none! motion-reduce:opacity-100!"
        >
          <ProjectRow items={rowA} ar={ar} row={1} />
        </motion.div>
        <ProjectRow items={rowB} ar={ar} row={2} />
      </div>
      <p className="mx-auto mt-4 max-w-7xl px-4 text-xs text-surface/65 sm:px-8 lg:px-12">
        {ar ? "اسحب أو استخدم الأسهم لاستعراض المزيد" : "Swipe or use the arrows to explore more"}
      </p>
    </section>
  );
}

function PanelsIcon() {
  return <Globe className="size-5 shrink-0" aria-hidden="true" />;
}
