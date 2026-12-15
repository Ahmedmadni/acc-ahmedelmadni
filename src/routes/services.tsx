import { createFileRoute } from "@tanstack/react-router";
import { normalizeServiceId } from "@/lib/service-search";
import { useState } from "react";
import { motion } from "motion/react";
import { BadgeCheck } from "lucide-react";
import { SubPageShell } from "@/components/SubPageShell";
import { RequestService } from "@/components/home/RequestService";
import type { Lang } from "@/lib/i18n";
import { useMotionSafe } from "@/lib/motion";
import {
  SERVICE_CATEGORIES,
  SERVICES_CATALOG,
  type ServiceCategoryId,
  type ServiceEntry,
} from "@/lib/services-catalog";
import { playClick, playHover } from "@/lib/sound";
import { usePublicLibraryItems } from "@/lib/library/public-items";
import { useMemo } from "react";

export const Route = createFileRoute("/services")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => ({
    service: normalizeServiceId(search.service),
  }),
  head: () => ({
    meta: [
      { title: "الخدمات | أحمد المدني - محاسب أول" },
      {
        name: "description",
        content:
          "خدمات محاسبية واستشارات مالية: تقارير مالية، محاسبة تكاليف، إقرارات زكوية وضريبية، Power BI والمزيد — اطلب خدمتك مباشرة.",
      },
      { property: "og:title", content: "الخدمات | أحمد المدني" },
      { property: "og:description", content: "تصفّح الخدمات المحاسبية واطلب خدمتك في نفس الصفحة." },
      { property: "og:url", content: "https://ahmedelmadni.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://ahmedelmadni.com/services" }],
  }),
  component: ServicesRoute,
});

function ServicesRoute() {
  const { service } = Route.useSearch();
  return (
    <SubPageShell>{(lang) => <ServicesPage lang={lang} initialService={service} />}</SubPageShell>
  );
}

function ServiceCard({
  s,
  lang,
  active,
  onRequest,
  variants,
}: {
  s: ServiceEntry;
  lang: Lang;
  active: boolean;
  onRequest: () => void;
  variants?: import("motion/react").Variants;
}) {
  const Icon = s.icon;
  return (
    <motion.div
      variants={variants}
      className={`dark-motif group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-all ${
        active
          ? "border-[#A88765] bg-[#A88765]/[0.08] shadow-[0_18px_50px_-24px_rgba(168,135,101,0.4)]"
          : "border-[#A88765]/15 bg-[#1C1B19] hover:border-[#A88765]/50"
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex size-11 items-center justify-center rounded-xl border border-[#A88765]/20 bg-white/[0.04] text-[#A88765] transition-transform duration-500 group-hover:scale-110">
          <Icon className="size-5" />
        </span>
        {s.badgeAr && (
          <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
            ★ {lang === "ar" ? s.badgeAr : s.badgeEn}
          </span>
        )}
      </div>
      <h3
        className="font-display text-sm font-extrabold leading-tight"
        style={{ color: "var(--fg)" }}
      >
        {lang === "ar" ? s.titleAr : s.titleEn}
      </h3>
      <p className="mt-1.5 flex-1 text-xs leading-relaxed text-white/55">
        {lang === "ar" ? s.descAr : s.descEn}
      </p>
      <button
        type="button"
        onClick={() => {
          playClick();
          onRequest();
        }}
        onMouseEnter={playHover}
        className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-br from-[#c2a079] to-[#7c6045] px-4 py-2 text-xs font-bold text-[#1C1B19] transition-transform hover:scale-[1.03]"
      >
        {lang === "ar" ? "اطلب الخدمة" : "Request service"}
        <span aria-hidden>{lang === "ar" ? "←" : "→"}</span>
      </button>
    </motion.div>
  );
}

function ServicesPage({ lang, initialService }: { lang: Lang; initialService?: string }) {
  const [category, setCategory] = useState<ServiceCategoryId | "all">("all");
  const [selected, setSelected] = useState<string | undefined>(initialService);
  const m = useMotionSafe();

  const dbServices = usePublicLibraryItems("service");
  const catalog = useMemo(() => {
    if (!dbServices) return SERVICES_CATALOG;
    const byId = new Map(dbServices.map((d) => [d.tags?.[0], d]));
    const known = SERVICES_CATALOG.filter((s) => byId.has(s.id)).map((s) => {
      const d = byId.get(s.id)!;
      return { ...s, titleAr: d.title_ar, titleEn: d.title_en ?? s.titleEn, descAr: d.description_ar ?? s.descAr, descEn: d.description_en ?? s.descEn, category: (d.category_slug as ServiceCategoryId) ?? s.category };
    });
    const extra = dbServices.filter((d) => !SERVICES_CATALOG.some((s) => s.id === d.tags?.[0]));
    return [...known, ...extra.map((d) => ({ ...SERVICES_CATALOG[0], id: d.tags?.[0] ?? d.id, titleAr: d.title_ar, titleEn: d.title_en ?? d.title_ar, descAr: d.description_ar ?? "", descEn: d.description_en ?? "", category: d.category_slug as ServiceCategoryId }))];
  }, [dbServices]);
  const filtered = category === "all" ? catalog : catalog.filter((s) => s.category === category);

  const requestService = (id: string) => {
    setSelected(id);
    // Let the state update flush, then bring the form into view.
    requestAnimationFrame(() => {
      document
        .getElementById("service-form")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <section className="relative py-10">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A88765]/40 bg-[#A88765]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#c9a986]">
            <BadgeCheck className="size-3" />
            {lang === "ar" ? "خدماتي الاحترافية" : "Professional Services"}
          </span>
          <h1
            className="font-display mt-3 text-3xl font-extrabold md:text-4xl"
            style={{ color: "var(--fg)" }}
          >
            {lang === "ar" ? "الخدمات المحاسبية والمالية" : "Accounting & Finance Services"}
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm" style={{ color: "var(--fg-soft)" }}>
            {lang === "ar"
              ? "اختر الخدمة التي تحتاجها، ثم اطلبها مباشرة من النموذج في نفس الصفحة."
              : "Pick the service you need, then request it right from the form on this page."}
          </p>
        </motion.div>

        {/* Category filter */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {SERVICE_CATEGORIES.map((c) => {
            const isActive = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  playClick();
                  setCategory(c.id);
                }}
                onMouseEnter={playHover}
                className={`rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                  isActive
                    ? "border-[#A88765] bg-gradient-to-br from-[#c2a079] to-[#7c6045] text-[#1C1B19]"
                    : "border-[#A88765]/20 bg-white/[0.03] text-[#c9a986] hover:border-[#A88765]/50"
                }`}
              >
                {lang === "ar" ? c.ar : c.en}
              </button>
            );
          })}
        </div>

        {/* Cards + request form */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_minmax(360px,440px)]">
          <motion.div
            key={category}
            initial="hidden"
            animate="visible"
            variants={m.staggerParent}
            className="grid content-start gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {filtered.map((s) => (
              <ServiceCard
                key={s.id}
                s={s}
                lang={lang}
                active={selected === s.id}
                onRequest={() => requestService(s.id)}
                variants={m.staggerChild}
              />
            ))}
          </motion.div>

          <div id="service-form" className="lg:sticky lg:top-24 lg:self-start">
            <RequestService lang={lang} serviceFromUrl={selected} embedded />
          </div>
        </div>
      </div>
    </section>
  );
}
