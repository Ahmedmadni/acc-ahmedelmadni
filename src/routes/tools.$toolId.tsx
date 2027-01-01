import { useSiteLang } from "@/lib/use-site-lang";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Home,
  Languages,
  Lightbulb,
  ListChecks,
  Printer,
  Link2,
  Share2,
  Sigma,
  Download,
  Loader2,
  Handshake,
} from "lucide-react";
import { CalculatorById } from "@/components/tools/Calculators";
import { exportToolReportPdf } from "@/lib/pdf-export";
import type { Lang } from "@/lib/i18n";
import { toast } from "sonner";

export const Route = createFileRoute("/tools/$toolId")({
  loader: async ({ params }) => {
    const { labelByCategory, toolById, TOOLS } = await import("@/lib/tools-registry");
    const tool = toolById(params.toolId);
    if (!tool) throw notFound();
    const related = TOOLS.filter((t) => t.category === tool.category && t.id !== tool.id).slice(0, 3);
    const categoryLabel = { ar: labelByCategory(tool.category, "ar"), en: labelByCategory(tool.category, "en") };
    return { tool, related, categoryLabel };
  },
  head: ({ loaderData, params }) => {
    const tool = loaderData?.tool;
    if (!tool) return { meta: [{ title: "Tool — Ahmed Elmadani" }] };
    const url = `https://ahmedelmadni.com/tools/${params.toolId}`;
    return {
      meta: [
        { title: `${tool.title.ar} | أدوات محاسبية` },
        { name: "description", content: tool.short.ar },
        { property: "og:title", content: `${tool.title.en} — Smart Accounting Tools` },
        { property: "og:description", content: tool.short.en },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: tool.title.en },
        { name: "twitter:description", content: tool.short.en },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "الرئيسية",
                item: "https://ahmedelmadni.com/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "الأدوات",
                item: "https://ahmedelmadni.com/tools",
              },
              { "@type": "ListItem", position: 3, name: tool.title.ar, item: url },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: `${tool.title.en} — ${tool.title.ar}`,
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web",
            url,
            description: tool.short.en,
            offers: { "@type": "Offer", price: "0", priceCurrency: "SAR" },
          }),
        },
      ],
    };
  },
  component: ToolDetailPage,
});

function InfoBlock({
  title,
  icon: Icon,
  items,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  items: string[];
}) {
  return (
    <div className="rounded-xl border border-[#A88765]/25 bg-[#FCFBF9] p-4">
      <h4 className="mb-2 inline-flex items-center gap-2 text-sm font-extrabold text-[#7c6045]">
        <Icon className="size-4" />
        {title}
      </h4>
      <ul className="space-y-1.5 text-sm text-[#6B6259]">
        {items.map((it, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#A88765]" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ToolDetailPage() {
  const { tool, related, categoryLabel } = Route.useLoaderData();
  const [lang, setLang] = useSiteLang();
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [printing, setPrinting] = useState(false);
  // Rendered only in the print-only header. Kept out of the initial render (and thus
  // out of the SSR/hydration diff) since "now" necessarily differs between server
  // render and client hydration — see the Performance rules in CLAUDE.md.
  const [generatedAt, setGeneratedAt] = useState("");
  useEffect(() => {
    setGeneratedAt(
      new Date().toLocaleString(lang === "ar" ? "ar-EG" : "en-US", { numberingSystem: "latn" }),
    );
  }, [lang]);

  const isRTL = lang === "ar";

  const onShare = async () => {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    const data = { title: tool.title[lang], text: tool.short[lang], url };
    const nav = window.navigator as Navigator & {
      share?: (d: ShareData) => Promise<void>;
      clipboard?: { writeText: (t: string) => Promise<void> };
    };
    try {
      if (nav.share) await nav.share(data);
      else if (nav.clipboard) await nav.clipboard.writeText(url);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      console.error("Share failed", error);
      toast.error(lang === "ar" ? "تعذرت مشاركة الرابط" : "Could not share the link");
    }
  };

  const onCopyLink = async () => {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    const nav = window.navigator as Navigator & {
      clipboard?: { writeText: (t: string) => Promise<void> };
    };
    try {
      if (nav.clipboard) {
        await nav.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } else {
        window.prompt(lang === "ar" ? "انسخ الرابط:" : "Copy link:", url);
      }
    } catch (error) {
      console.error("Copy link failed", error);
      toast.error(lang === "ar" ? "تعذر نسخ الرابط. حاول نسخه يدويًا." : "Could not copy the link. Please copy it manually.");
      window.prompt(lang === "ar" ? "انسخ الرابط:" : "Copy link:", url);
    }
  };

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="tool-print-page min-h-screen bg-[#151412] text-[#FCFBF9]"
    >
      <header className="sticky top-0 z-40 border-b border-[#A88765]/20 bg-[#151412]/85 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex h-16 w-[92%] max-w-6xl items-center justify-between gap-2">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 rounded-full border border-[#A88765]/40 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-[#c9a986] transition-all hover:bg-[#A88765]/15"
          >
            <ArrowLeft className="size-3.5" />
            {lang === "ar" ? "كل الأدوات" : "All tools"}
          </Link>
          <div className="hidden truncate text-sm font-extrabold tracking-wide text-[#c9a986] sm:block">
            {tool.title[lang]}
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              aria-label={lang === "ar" ? "الرئيسية" : "Home"}
              className="hidden items-center gap-1 rounded-full border border-[#A88765]/40 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-[#c9a986] transition-all hover:bg-[#A88765]/15 sm:inline-flex"
            >
              <Home className="size-3.5" />
            </Link>
            <button
              onClick={() => setLang((l) => (l === "ar" ? "en" : "ar"))}
              className="inline-flex items-center gap-2 rounded-full border border-[#A88765]/40 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-[#c9a986] transition-all hover:bg-[#A88765]/15"
            >
              <Languages className="size-3.5" />
              {lang === "ar" ? "EN" : "AR"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-[92%] max-w-6xl py-8 md:py-12">
        <div
          dir={lang === "ar" ? "rtl" : "ltr"}
          className="print-only mb-6 border-b-2 border-[#d7aa52] pb-4"
          style={{
            fontFamily:
              lang === "ar" ? "'Cairo', 'Tahoma', Arial, sans-serif" : "'Inter', Arial, sans-serif",
          }}
        >
          <div className="text-xs font-bold uppercase tracking-widest text-[#8a5a13]">
            Ahmed Elmadani — Smart Accounting Tools
          </div>
          <div className="mt-1 text-lg font-extrabold text-[#0b1220]">
            {tool.title.ar} · {tool.title.en}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            {tool.standard ? `${tool.standard.ar} · ${tool.standard.en} · ` : ""}
            {generatedAt}
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#A88765]/40 bg-[#A88765]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#c9a986]">
            {categoryLabel[lang]}
          </span>
          {tool.standard && (
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#D8D1C8]">
              {tool.standard[lang]}
            </span>
          )}
        </div>
        <h1 className="font-display bg-gradient-to-br from-[#e9d9c3] to-[#A88765] bg-clip-text text-2xl font-extrabold text-transparent md:text-4xl">
          {tool.title[lang]}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[var(--fg-soft)] md:text-base">
          {tool.short[lang]}
        </p>

        <div className="mt-4 flex flex-wrap gap-2 print:hidden">
          <button
            disabled={printing}
            onClick={async () => {
              setPrinting(true);
              try {
                if (document.fonts && document.fonts.ready) await document.fonts.ready;
                await new Promise((r) => setTimeout(r, 200));
                window.print();
              } catch (error) {
                console.error("Print failed", error);
                toast.error(lang === "ar" ? "تعذر فتح نافذة الطباعة" : "Couldn't open the print dialog");
              } finally {
                setPrinting(false);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#A88765]/40 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-[#c9a986] hover:bg-[#A88765]/10 disabled:opacity-60"
          >
            {printing ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <Printer className="size-3.5" />
            )}
            {lang === "ar" ? "طباعة التقرير" : "Print Report"}
          </button>
          <button
            disabled={exporting}
            onClick={async () => {
              setExporting(true);
              try {
                if (document.fonts && document.fonts.ready) await document.fonts.ready;
                await new Promise((r) => setTimeout(r, 200));
                await exportToolReportPdf({
                  elementId: "tool-report-capture",
                  title: tool.title,
                  standard: tool.standard,
                  about: tool.about,
                  lang,
                });
                toast.success(
                  lang === "ar"
                    ? "تم تجهيز تقرير PDF. تحقق من التنزيلات."
                    : "PDF report prepared. Check your downloads.",
                );
              } catch (err) {
                console.error("PDF export failed", err);
                toast.error(
                  lang === "ar" ? "تعذر تصدير تقرير PDF" : "Couldn't export the PDF report",
                  {
                    description:
                      lang === "ar"
                        ? "حاول مرة أخرى. إذا استمر الخطأ، استخدم خيار الطباعة."
                        : "Please retry, or use Print if the error continues.",
                  },
                );
              } finally {
                setExporting(false);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#A88765] bg-gradient-to-br from-[#c2a079] to-[#7c6045] px-3 py-1.5 text-xs font-bold text-[#1C1B19] hover:opacity-95 disabled:opacity-60"
          >
            {exporting ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <Download className="size-3.5" />
            )}
            {lang === "ar" ? "تحميل PDF" : "Download PDF"}
          </button>

          <button
            onClick={onCopyLink}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${copied ? "border-emerald-400/60 bg-emerald-400/10 text-emerald-200" : "border-[#A88765]/40 bg-white/[0.04] text-[#c9a986] hover:bg-[#A88765]/10"}`}
            title={
              lang === "ar" ? "نسخ رابط بقيم الأداة الحالية" : "Copy link with current tool values"
            }
          >
            <Link2 className="size-3.5" />
            {copied
              ? lang === "ar"
                ? "تم النسخ ✓"
                : "Copied ✓"
              : lang === "ar"
                ? "نسخ رابط القيم"
                : "Copy share link"}
          </button>
          <button
            onClick={onShare}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#A88765]/40 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-[#c9a986] hover:bg-[#A88765]/10"
          >
            <Share2 className="size-3.5" />
            {lang === "ar" ? "مشاركة" : "Share"}
          </button>
        </div>

        <div
          className={
            tool.id === "typing-test"
              ? "mt-8 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_360px]"
              : "mt-8 grid gap-6 lg:grid-cols-[1fr_360px]"
          }
        >
          <section
            id="tool-report-capture"
            dir={lang === "ar" ? "rtl" : "ltr"}
            lang={lang}
            style={{
              fontFamily:
                lang === "ar"
                  ? "'Cairo', 'Tahoma', Arial, sans-serif"
                  : "'Inter', Arial, sans-serif",
              textAlign: lang === "ar" ? "right" : "left",
            }}
            className={`rounded-2xl border border-[#d7aa52]/25 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-5 backdrop-blur-xl md:p-7 ${tool.id === "typing-test" ? "min-w-0" : ""}`}
          >
            <CalculatorById id={tool.id} lang={lang} />
          </section>

          <aside className="space-y-4">
            {tool.requestServiceId && (
              <div className="rounded-2xl border border-emerald-400/40 bg-gradient-to-br from-emerald-400/15 to-transparent p-5 backdrop-blur print:hidden">
                <h2 className="mb-1.5 inline-flex items-center gap-2 text-sm font-extrabold text-emerald-200">
                  <Handshake className="size-4" />
                  {lang === "ar" ? "تفضّل نتولى الأمر عنك؟" : "Prefer to have this done for you?"}
                </h2>
                <p className="mb-3 text-sm leading-relaxed text-[var(--fg-soft)]">
                  {lang === "ar"
                    ? "أرسل تفاصيل الخدمة المطلوبة للتواصل بشأن إعدادها ومراجعتها."
                    : "Share what you need so we can discuss preparing and reviewing it."}
                </p>
                <Link
                  to="/request-service"
                  search={{ service: tool.requestServiceId }}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-br from-[#c2a079] to-[#7c6045] px-4 py-2.5 text-xs font-black text-[#1C1B19] shadow-lg shadow-[#4A3023]/40 transition-transform hover:scale-105"
                >
                  {lang === "ar" ? "اطلب الخدمة الآن" : "Request the Service"}
                </Link>
              </div>
            )}
            <div className="rounded-2xl border border-[#A88765]/25 bg-[#FCFBF9] p-5">
              <h2 className="mb-2 inline-flex items-center gap-2 text-sm font-extrabold text-[#7c6045]">
                <BookOpen className="size-4" />
                {lang === "ar" ? "نبذة عن الأداة" : "About this tool"}
              </h2>
              <p className="text-sm leading-relaxed text-[#6B6259]">{tool.about[lang]}</p>
              {tool.formula && (
                <div className="mt-3 rounded-lg border border-[#A88765]/30 bg-[#F5F1EB] px-3 py-2 font-mono text-xs text-[#7c6045]">
                  <Sigma className="me-1 inline size-3.5" />
                  {tool.formula}
                </div>
              )}
            </div>

            <InfoBlock
              title={lang === "ar" ? "متى تستخدمها" : "When to use"}
              icon={ListChecks}
              items={tool.whenToUse[lang]}
            />
            <InfoBlock
              title={lang === "ar" ? "أخطاء شائعة" : "Common mistakes"}
              icon={AlertTriangle}
              items={tool.commonMistakes[lang]}
            />
            <InfoBlock
              title={lang === "ar" ? "نصائح احترافية" : "Pro tips"}
              icon={Lightbulb}
              items={tool.tips[lang]}
            />
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-base font-extrabold text-[#c9a986]">
              {lang === "ar" ? "أدوات ذات صلة" : "Related tools"}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to="/tools/$toolId"
                  params={{ toolId: r.id }}
                  className="block rounded-xl border border-[#A88765]/25 bg-[#FCFBF9] p-4 transition hover:border-[#A88765]/60 hover:shadow-lg"
                >
                  <div className="font-display text-sm font-bold text-[#1C1B19]">
                    {r.title[lang]}
                  </div>
                  <div className="mt-1 text-xs text-[#6B6259]">{r.short[lang]}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
