import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  Clock,
  Calendar,
  User,
  ChevronLeft,
  Twitter,
  Linkedin,
  Link as LinkIcon,
  MessageCircle,
  Printer,
  Loader2,
  Bookmark,
  Star,
  ExternalLink,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { KnowledgeShell } from "@/components/knowledge/KnowledgeShell";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { toast } from "sonner";
import { useSiteLang } from "@/lib/use-site-lang";

type Section = { heading: string; paragraphs?: string[]; body?: string };

function sectionParagraphs(s: Section): string[] {
  if (Array.isArray(s.paragraphs) && s.paragraphs.length) return s.paragraphs;
  if (typeof s.body === "string" && s.body.trim())
    return s.body
      .split(/\n{2,}|\r\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
  return [];
}
type FaqItem = { q: string; a: string };
// AI-generated articles store this field as `title`; legacy SQL-seeded
// articles store it as `label` — accept either.
type Ref = { label?: string; title?: string; url: string };

export const Route = createFileRoute("/knowledge/$categorySlug/$articleSlug")({
  loader: async ({ params }) => {
    const { supabase: loaderClient } = await import("@/integrations/supabase/client");
    const { data } = await loaderClient
      .from("kb_articles")
      .select("title_ar, excerpt_ar, featured_image, published_at, updated_at, faq")
      .eq("slug", params.articleSlug)
      .maybeSingle();
    return { meta: data };
  },

  head: ({ params, loaderData }) => {
    const url = `https://ahmedelmadni.com/knowledge/${params.categorySlug}/${params.articleSlug}`;
    const a = loaderData?.meta;
    const title = a?.title_ar ?? params.articleSlug;
    const description = a?.excerpt_ar ?? "مقال في المكتبة المحاسبية لأحمد المدني.";
    const image = a?.featured_image as string | undefined;
    const faqList = (a?.faq as FaqItem[] | undefined) ?? [];

    const scripts: Array<{ type: string; children: string }> = [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          image: image ? [image] : undefined,
          datePublished: a?.published_at ?? undefined,
          dateModified: a?.updated_at ?? a?.published_at ?? undefined,
          author: {
            "@type": "Person",
            name: "Ahmed Elmadani",
            url: "https://ahmedelmadni.com/",
          },
          publisher: {
            "@type": "Person",
            name: "Ahmed Elmadani",
            url: "https://ahmedelmadni.com/",
          },
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
        }),
      },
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
              name: "المكتبة",
              item: "https://ahmedelmadni.com/knowledge",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: params.categorySlug,
              item: `https://ahmedelmadni.com/knowledge/${params.categorySlug}`,
            },
            { "@type": "ListItem", position: 4, name: title, item: url },
          ],
        }),
      },
    ];

    if (faqList.length) {
      scripts.push({
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqList.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      });
    }

    return {
      meta: [
        { title: `${title} | المكتبة المحاسبية` },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        ...(image ? [{ property: "og:image", content: image }] : []),
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        ...(image ? [{ name: "twitter:image", content: image }] : []),
        ...(a?.published_at
          ? [{ property: "article:published_time", content: a.published_at }]
          : []),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts,
    };
  },
  component: ArticlePage,
});

function slugifyHeading(s: string, i: number) {
  return `h-${i}-${s.replace(/\s+/g, "-").slice(0, 40)}`;
}

/**
 * Renders `**bold**` spans inline. Article content stores plain text with
 * light markdown-style emphasis (source articles use `**term**` to flag key
 * terms within a callout) — there was no parser for it before, so it was
 * rendering as literal asterisks.
 */
function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

type ParsedListItem = { marker: "number" | "bullet"; number?: string; text: string };

/** Strips a leading `1. ` or `* ` marker so numbered/bulleted paragraphs can
 * get their own layout instead of rendering as a flat block of text with a
 * literal digit or asterisk at the front. */
function parseListItem(p: string): ParsedListItem | null {
  const numbered = p.match(/^(\d+)\.\s+(.*)$/s);
  if (numbered) return { marker: "number", number: numbered[1], text: numbered[2] };
  const bulleted = p.match(/^[*•-]\s+(.*)$/s);
  if (bulleted) return { marker: "bullet", text: bulleted[1] };
  return null;
}

/** Recommendation-style sections ("التوصيات العملية" and variants) get a
 * highlighted card instead of blending into the flow of plain paragraphs —
 * they're the section a reader is meant to act on. */
function isRecommendationsHeading(heading: string) {
  return heading.includes("توصي");
}

function ArticlePage() {
  const { categorySlug, articleSlug } = Route.useParams();
  const [lang] = useSiteLang();
  const en = lang === "en";
  const pick = (ar?: string | null, e?: string | null) => (en && e ? e : (ar ?? ""));
  const qc = useQueryClient();

  const cat = useQuery({
    queryKey: ["kb-cat", categorySlug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("kb_categories")
        .select("*")
        .eq("slug", categorySlug)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const article = useQuery({
    queryKey: ["kb-article", articleSlug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("kb_articles")
        .select("*")
        .eq("slug", articleSlug)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const related = useQuery({
    queryKey: ["kb-related", article.data?.id, article.data?.category_id],
    enabled: !!article.data?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("kb_articles")
        .select("id,slug,title_ar,title_en,featured_image,reading_minutes,keywords,category_id")
        .neq("id", article.data!.id)
        .limit(6);
      if (error) throw error;
      const own = article.data!.keywords ?? [];
      return (data ?? [])
        .map((a) => {
          const overlap = (a.keywords ?? []).filter((k) => own.includes(k)).length;
          const sameCat = a.category_id === article.data!.category_id ? 2 : 0;
          return { a, score: overlap + sameCat };
        })
        .sort((x, y) => y.score - x.score)
        .slice(0, 3)
        .map((x) => x.a);
    },
  });

  const internalLinks = useQuery({
    queryKey: ["kb-internal-links", article.data?.id],
    enabled: !!article.data?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("kb_internal_links")
        .select("anchor_text, target_article_id")
        .eq("article_id", article.data!.id);
      if (error) throw error;
      const ids = (data ?? []).map((l) => l.target_article_id);
      if (!ids.length) return [];
      const { data: targets } = await supabase
        .from("kb_articles")
        .select("id, slug, title_ar, title_en, category_id")
        .in("id", ids);
      const byId = new Map((targets ?? []).map((t) => [t.id, t]));
      return (data ?? [])
        .map((l) => ({ anchor: l.anchor_text, target: byId.get(l.target_article_id) }))
        .filter((x) => x.target);
    },
  });

  // kb_ratings RLS only allows reading your own row (by design, for privacy),
  // so the public average/count comes from a SECURITY DEFINER RPC instead of
  // selecting raw rows.
  const ratingSummary = useQuery({
    queryKey: ["kb-rating-summary", article.data?.id],
    enabled: !!article.data?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .rpc("get_article_rating_summary", { p_article_id: article.data!.id })
        .single();
      if (error) throw error;
      return data as { avg_rating: number; rating_count: number };
    },
  });

  const [user, setUser] = useState<{ id: string } | null>(null);
  const [printing, setPrinting] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user ? { id: data.user.id } : null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) =>
      setUser(s?.user ? { id: s.user.id } : null),
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  const bookmarked = useQuery({
    queryKey: ["kb-bookmark", article.data?.id, user?.id],
    enabled: !!article.data?.id && !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("kb_bookmarks")
        .select("id")
        .eq("article_id", article.data!.id)
        .eq("user_id", user!.id)
        .maybeSingle();
      if (error) throw error;
      return !!data;
    },
  });

  const myRatingQuery = useQuery({
    queryKey: ["kb-my-rating", article.data?.id, user?.id],
    enabled: !!article.data?.id && !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("kb_ratings")
        .select("rating")
        .eq("article_id", article.data!.id)
        .eq("user_id", user!.id)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const sections = ((en && article.data?.content_en ? article.data.content_en : article.data?.content_ar) as Section[] | undefined) ?? [];
  const faq = ((en && article.data?.faq_en ? article.data.faq_en : article.data?.faq) as FaqItem[] | undefined) ?? [];
  const refs = (article.data?.references as Ref[] | undefined) ?? [];

  const avg = ratingSummary.data?.avg_rating ?? 0;
  const ratingCount = ratingSummary.data?.rating_count ?? 0;
  const myRating = myRatingQuery.data?.rating ?? 0;

  const router = useRouter();
  const url =
    typeof window !== "undefined"
      ? window.location.href
      : `https://example.com${router.state.location.pathname}`;

  async function copyLink() {
    await navigator.clipboard.writeText(url);
    toast.success("تم نسخ الرابط");
  }
  function share(net: "tw" | "li" | "wa") {
    const t = encodeURIComponent(article.data?.title_ar ?? "");
    const u = encodeURIComponent(url);
    const map = {
      tw: `https://twitter.com/intent/tweet?text=${t}&url=${u}`,
      li: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
      wa: `https://wa.me/?text=${t}%20${u}`,
    };
    window.open(map[net], "_blank", "noopener");
  }

  async function requireAuth(action: string) {
    if (user) return true;
    toast.message("سجّل الدخول للمتابعة", {
      description: `يتطلب ${action} تسجيل الدخول.`,
      action: { label: "تسجيل دخول", onClick: () => router.navigate({ to: "/auth" }) },
    });
    return false;
  }

  async function rate(value: number) {
    if (!article.data) return;
    if (!(await requireAuth("التقييم"))) return;
    const { error } = await supabase
      .from("kb_ratings")
      .upsert(
        { article_id: article.data.id, user_id: user!.id, rating: value },
        { onConflict: "article_id,user_id" },
      );
    if (error) toast.error("تعذر حفظ التقييم");
    else {
      toast.success("شكراً لتقييمك");
      qc.invalidateQueries({ queryKey: ["kb-rating-summary", article.data.id] });
      qc.invalidateQueries({ queryKey: ["kb-my-rating", article.data.id, user?.id] });
    }
  }

  async function toggleBookmark() {
    if (!article.data) return;
    if (!(await requireAuth("الحفظ"))) return;
    if (bookmarked.data) {
      const { error } = await supabase
        .from("kb_bookmarks")
        .delete()
        .eq("article_id", article.data.id)
        .eq("user_id", user!.id);
      if (error) toast.error("تعذر إزالة الحفظ");
      else toast.success("تمت الإزالة من المحفوظات");
    } else {
      const { error } = await supabase
        .from("kb_bookmarks")
        .insert({ article_id: article.data.id, user_id: user!.id });
      if (error) toast.error("تعذر الحفظ");
      else toast.success("تم الحفظ");
    }
    qc.invalidateQueries({ queryKey: ["kb-bookmark", article.data.id, user?.id] });
  }

  async function printPdf() {
    setPrinting(true);
    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      await new Promise((r) => setTimeout(r, 200));
      window.print();
    } finally {
      setPrinting(false);
    }
  }

  if (!article.data) {
    return (
      <KnowledgeShell>
        <div className="mx-auto max-w-3xl px-4 py-20 text-center text-[#D8D1C8]">
          {article.isLoading ? "جاري التحميل..." : "المقال غير موجود."}
        </div>
      </KnowledgeShell>
    );
  }

  const a = article.data;
  const publishedDate = new Date(a.published_at);
  const updatedDate = new Date(a.updated_at);

  // JSON-LD
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title_ar,
    description: a.excerpt_ar,
    image: a.featured_image,
    datePublished: a.published_at,
    dateModified: a.updated_at,
    author: { "@type": "Person", name: a.author_name },
    publisher: { "@type": "Organization", name: "أحمد المدني — المكتبة المحاسبية" },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "المكتبة", item: "/knowledge" },
      {
        "@type": "ListItem",
        position: 2,
        name: cat.data?.name_ar ?? categorySlug,
        item: `/knowledge/${categorySlug}`,
      },
      { "@type": "ListItem", position: 3, name: a.title_ar },
    ],
  };
  const faqLd = faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <KnowledgeShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      <article className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 print:max-w-full print:px-0">
        {/* breadcrumb */}
        <nav className="mb-4 flex flex-wrap items-center gap-1 text-xs text-[#D8D1C8]">
          <Link to="/knowledge" className="hover:text-[#c9a986]">
            {en ? "Library" : "المكتبة"}
          </Link>
          <ChevronLeft className="size-3" />
          <Link
            to="/knowledge/$categorySlug"
            params={{ categorySlug }}
            className="hover:text-[#c9a986]"
          >
            {pick(cat.data?.name_ar, cat.data?.name_en) || categorySlug}
          </Link>
          <ChevronLeft className="size-3" />
          <span className="text-[#FCFBF9]">{pick(a.title_ar, a.title_en)}</span>
        </nav>

        {/* Header */}
        <header className="overflow-hidden rounded-3xl border border-[#A88765]/25 bg-[#1C1B19]">
          {a.featured_image && (
            <img
              src={a.featured_image}
              alt={pick(a.title_ar, a.title_en)}
              loading="eager"
              fetchPriority="high"
              className="h-56 w-full object-cover sm:h-72"
            />
          )}
          <div className="p-6 sm:p-8">
            <h1 className="font-display text-2xl font-extrabold leading-snug text-[#FCFBF9] sm:text-4xl">
              {pick(a.title_ar, a.title_en)}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#D8D1C8] sm:text-base">
              {pick(a.excerpt_ar, a.excerpt_en)}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#D8D1C8]">
              <span className="inline-flex items-center gap-1.5">
                <User className="size-3.5 text-[#c9a986]" /> {a.author_name}
                {a.author_title ? ` · ${a.author_title}` : ""}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-3.5 text-[#c9a986]" />
                نُشر {publishedDate.toLocaleDateString("ar-SA")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-3.5 text-[#c9a986]" />
                آخر تحديث {updatedDate.toLocaleDateString("ar-SA")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5 text-[#c9a986]" /> {a.reading_minutes} دقائق قراءة
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="size-3.5 fill-[#c9a986] text-[#c9a986]" />
                {avg ? avg.toFixed(1) : "—"} ({ratingCount})
              </span>
            </div>
          </div>
        </header>

        {/* Toolbar */}
        <div className="sticky top-14 z-20 my-4 flex flex-wrap items-center gap-2 rounded-2xl border border-[#A88765]/20 bg-[#1C1B19]/85 px-4 py-2 backdrop-blur print:hidden">
          <ToolBtn onClick={() => share("tw")} icon={<Twitter className="size-3.5" />} label="X" />
          <ToolBtn
            onClick={() => share("li")}
            icon={<Linkedin className="size-3.5" />}
            label="LinkedIn"
          />
          <ToolBtn
            onClick={() => share("wa")}
            icon={<MessageCircle className="size-3.5" />}
            label="WhatsApp"
          />
          <ToolBtn onClick={copyLink} icon={<LinkIcon className="size-3.5" />} label="نسخ" />
          <div className="mx-1 h-5 w-px bg-white/10" />
          <ToolBtn
            onClick={toggleBookmark}
            icon={
              <Bookmark
                className={`size-3.5 ${bookmarked.data ? "fill-[#c9a986] text-[#c9a986]" : ""}`}
              />
            }
            label={bookmarked.data ? "محفوظ" : "حفظ"}
          />
          <ToolBtn
            onClick={printPdf}
            disabled={printing}
            icon={
              printing ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Printer className="size-3.5" />
              )
            }
            label="طباعة / PDF"
          />
          <div className="mx-1 h-5 w-px bg-white/10" />
          <div className="flex items-center gap-0.5" aria-label="قيّم المقال">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => rate(n)}
                className="rounded p-0.5 transition-colors hover:bg-white/5"
                aria-label={`${n} نجوم`}
              >
                <Star
                  className={`size-4 ${n <= myRating ? "fill-[#c9a986] text-[#c9a986]" : "text-white/40"}`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Body grid */}
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* TOC sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-32 rounded-2xl border border-[#A88765]/20 bg-[#F5F1EB] p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#7c6045]">
                {en ? "Contents" : "المحتويات"}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {sections.map((s, i) => (
                  <li key={i}>
                    <a
                      href={`#${slugifyHeading(s.heading, i)}`}
                      className="block rounded px-2 py-1 text-[#4a453e] transition-colors hover:bg-[#A88765]/10 hover:text-[#7c6045]"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
                {faq.length > 0 && (
                  <li>
                    <a
                      href="#faq"
                      className="block rounded px-2 py-1 text-[#4a453e] transition-colors hover:bg-[#A88765]/10 hover:text-[#7c6045]"
                    >
                      {en ? "FAQ" : "الأسئلة الشائعة"}
                    </a>
                  </li>
                )}
                {refs.length > 0 && (
                  <li>
                    <a
                      href="#refs"
                      className="block rounded px-2 py-1 text-[#4a453e] transition-colors hover:bg-[#A88765]/10 hover:text-[#7c6045]"
                    >
                      {en ? "References" : "المراجع"}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </aside>

          {/* Article content */}
          <div className="article-body min-w-0 rounded-3xl border border-[#A88765]/20 bg-[#FCFBF9] p-6 leading-loose text-[#1C1B19] sm:p-8">
            {sections.map((s, i) => {
              const recommendations = isRecommendationsHeading(s.heading);
              const paragraphs = sectionParagraphs(s);
              const items = paragraphs.map(parseListItem);
              // Only treat the section as a list if every paragraph parsed as
              // one — a mix would mean the numbering is incidental text, not
              // a real list.
              const isList = items.length > 0 && items.every((it): it is ParsedListItem => !!it);

              return (
                <section
                  key={i}
                  className={`mb-8 scroll-mt-32 ${recommendations ? "rounded-xl border border-[#A88765]/30 bg-[#F5F1EB] p-6" : ""}`}
                  id={slugifyHeading(s.heading, i)}
                >
                  <h2 className="mb-3 font-display text-2xl font-bold text-[#1C1B19]">
                    {s.heading}
                  </h2>
                  {isList ? (
                    <ul className="space-y-3">
                      {items.map((it, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span
                            aria-hidden
                            className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#A88765]/15 text-[12px] font-bold text-[#7c6045]"
                          >
                            {it!.marker === "number" ? it!.number : "•"}
                          </span>
                          <span className="text-[15px] leading-loose text-[#2e2a25]">
                            {renderInline(it!.text)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    paragraphs.map((p, j) => (
                      <p key={j} className="mb-3 text-[15px] leading-loose text-[#2e2a25]">
                        {renderInline(p)}
                      </p>
                    ))
                  )}
                </section>
              );
            })}

            {/* FAQ */}
            {faq.length > 0 && (
              <section id="faq" className="mb-10 scroll-mt-32">
                <h2 className="mb-4 font-display text-2xl font-bold text-[#1C1B19]">
                  {en ? "Frequently asked questions" : "الأسئلة الشائعة"}
                </h2>
                <Accordion
                  type="multiple"
                  className="rounded-2xl border border-[#A88765]/20 bg-[#F5F1EB] px-4"
                >
                  {faq.map((f, i) => (
                    <AccordionItem key={i} value={`f-${i}`} className="border-[#A88765]/15">
                      <AccordionTrigger className="text-start text-[#1C1B19]">
                        {f.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-[#6B6259]">{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            )}

            {/* Service CTA */}
            <section className="mb-10 flex flex-col items-start gap-4 rounded-2xl border border-[#A88765]/20 bg-[#F5F1EB] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-[#1C1B19]">
                  {en ? "Need help applying this to your business?" : "تحتاج مساعدة في تطبيق هذا على منشأتك؟"}
                </h2>
                <p className="mt-1 text-sm text-[#6B6259]">
                  {en ? "Request a consultation or accounting service — I'll contact you personally." : "اطلب استشارة أو خدمة محاسبية مباشرة — سأتواصل معك شخصيًا."}
                </p>
              </div>
              <Link
                to="/request-service"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-br from-[#c2a079] to-[#7c6045] px-5 py-2.5 text-sm font-bold text-[#1C1B19] transition-transform hover:scale-[1.03]"
              >
                <MessageCircle className="size-4" />
                اطلب خدمة
              </Link>
            </section>

            {/* References */}
            {refs.length > 0 && (
              <section id="refs" className="mb-10 scroll-mt-32">
                <h2 className="mb-4 font-display text-2xl font-bold text-[#1C1B19]">المراجع</h2>
                <ul className="space-y-2">
                  {refs.map((r, i) => (
                    <li key={i}>
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-[#7c6045] hover:underline"
                      >
                        <ExternalLink className="size-3.5" /> {r.label ?? r.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Internal links (automatic) */}
            {(internalLinks.data?.length ?? 0) > 0 && (
              <section className="mb-10">
                <h2 className="mb-4 font-display text-2xl font-bold text-[#1C1B19]">
                  {en ? "Internal links" : "روابط داخلية"}
                </h2>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {internalLinks.data!.map((l, i) => (
                    <li key={i}>
                      <Link
                        to="/knowledge/$categorySlug/$articleSlug"
                        params={{
                          categorySlug,
                          articleSlug: l.target!.slug,
                        }}
                        className="block rounded-xl border border-[#A88765]/20 bg-[#F5F1EB] px-4 py-3 text-sm text-[#1C1B19] transition-colors hover:border-[#A88765]/50 hover:text-[#7c6045]"
                      >
                        {l.anchor || pick(l.target!.title_ar, l.target!.title_en)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Related */}
            {(related.data?.length ?? 0) > 0 && (
              <section className="mb-12">
                <h2 className="mb-4 font-display text-2xl font-bold text-[#1C1B19]">
                  {en ? "Related articles" : "مقالات ذات صلة"}
                </h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  {related.data!.map((r) => (
                    <Link
                      key={r.id}
                      to="/knowledge/$categorySlug/$articleSlug"
                      params={{
                        categorySlug: cat.data?.id === r.category_id ? categorySlug : categorySlug,
                        articleSlug: r.slug,
                      }}
                      className="group overflow-hidden rounded-2xl border border-[#A88765]/20 bg-[#F5F1EB] transition-all hover:border-[#A88765]/50 hover:shadow-lg"
                    >
                      {r.featured_image && (
                        <img
                          src={r.featured_image}
                          alt={pick(r.title_ar, r.title_en)}
                          loading="lazy"
                          className="h-28 w-full object-cover"
                        />
                      )}
                      <div className="p-3">
                        <h4 className="line-clamp-2 font-display text-sm font-bold text-[#1C1B19] group-hover:text-[#7c6045]">
                          {pick(r.title_ar, r.title_en)}
                        </h4>
                        <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#8a8078]">
                          <Clock className="size-3" /> {r.reading_minutes} د
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </article>
    </KnowledgeShell>
  );
}

function ToolBtn({
  onClick,
  icon,
  label,
  disabled,
}: {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center gap-1.5 rounded-full border border-[#A88765]/30 bg-white/[0.04] px-3 py-1.5 text-[11px] font-bold text-[#c9a986] transition-all hover:bg-[#A88765]/15 disabled:opacity-60"
    >
      {icon}
      {label}
    </button>
  );
}
