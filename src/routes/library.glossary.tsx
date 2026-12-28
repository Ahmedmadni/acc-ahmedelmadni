import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Search } from "lucide-react";
import { useRef } from "react";
import { dipIfrGlossaries } from "@/components/library/DipIfrResources";
import { useLibLang } from "@/lib/library-language-context";
import {
  dipIfrStandardFilters,
  matchesDipIfrGlossaryQuery,
  parseDipIfrGlossarySearch,
} from "@/lib/dipifr-glossary-search";

export const Route = createFileRoute("/library/glossary")({
  validateSearch: parseDipIfrGlossarySearch,
  head: () => ({
    meta: [{ title: "فهرس المصطلحات | IFRS & IAS Terminology Index" }],
    links: [{ rel: "canonical", href: "https://ahmedelmadni.com/library/glossary" }],
  }),
  component: GlossaryPage,
});

const standards = [
  { code: "IAS 16", slug: "ias-16" },
  { code: "IAS 23", slug: "ias-23" },
  { code: "IFRS 15", slug: "ifrs-15" },
  { code: "IFRS 16", slug: "ifrs-16" },
  { code: "IFRS 3", slug: "ifrs-3" },
  { code: "IFRS 10", slug: "ifrs-10" },
  { code: "IFRS 9", slug: "ifrs-9" },
  { code: "IAS 32", slug: "ias-32" },
  { code: "IAS 12", slug: "ias-12" },
  { code: "IAS 36", slug: "ias-36" },
  { code: "IAS 38", slug: "ias-38" },
  { code: "IAS 2", slug: "ias-2" },
  { code: "IAS 28", slug: "ias-28" },
  { code: "IFRS 11", slug: "ifrs-11" },
  { code: "IAS 27", slug: "ias-27" },
  { code: "IFRS 12", slug: "ifrs-12" },
  { code: "IFRS 13", slug: "ifrs-13" },
  { code: "IAS 37", slug: "ias-37" },
  { code: "IAS 40", slug: "ias-40" },
  { code: "IAS 19", slug: "ias-19" },
  { code: "IFRS 2", slug: "ifrs-2" },
  { code: "IAS 21", slug: "ias-21" },
  { code: "IAS 20", slug: "ias-20" },
  { code: "IFRS 18", slug: "ifrs-18" },
  { code: "IAS 8", slug: "ias-8" },
  { code: "IAS 33", slug: "ias-33" },
  { code: "IFRS 5", slug: "ifrs-5" },
  { code: "IAS 10", slug: "ias-10" },
  { code: "IAS 24", slug: "ias-24" },
  { code: "IFRS 8", slug: "ifrs-8" },
  { code: "IFRS 19", slug: "ifrs-19" },
  { code: "IAS 41", slug: "ias-41" },
  { code: "IFRS 6", slug: "ifrs-6" },
  { code: "IFRS 7", slug: "ifrs-7" },
  { code: "IAS 7", slug: "ias-7" },
  { code: "IAS 1", slug: "ias-1" },
  { code: "IFRS 1", slug: "ifrs-1" },
  { code: "IAS 26", slug: "ias-26" },
  { code: "IAS 29", slug: "ias-29" },
  { code: "IFRS 14", slug: "ifrs-14" },
  { code: "IFRS 17", slug: "ifrs-17" },
  { code: "IFRS 20", slug: "ifrs-20" },
  { code: "IAS 34", slug: "ias-34" },
] as const;
const entries = standards.flatMap(({ code, slug }) =>
  dipIfrGlossaries[code].terms.map(([id, titleAr, titleEn, paragraph, definitionAr, definitionEn]) => ({
    id, code, slug, titleAr, titleEn, paragraph, definitionAr, definitionEn, href: dipIfrGlossaries[code].href,
  })),
);
const crossReferences = {
  "IFRS 13": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-13-fair-value-measurement/",
  "IAS 36": "https://www.ifrs.org/issued-standards/list-of-standards/ias-36-impairment-of-assets/",
  "IFRS 9": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/",
} as const;

function sourceLinks(item: (typeof entries)[number]) {
  return item.paragraph.split("؛").map((raw, index) => {
    const text = raw.trim();
    const cross = (Object.keys(crossReferences) as Array<keyof typeof crossReferences>)
      .find(code => text.startsWith(code + ":"));
    return cross
      ? { label: text, href: crossReferences[cross] }
      : { label: index === 0 ? item.code + " ¶ " + text : text, href: item.href };
  });
}

const inputClass = "min-h-11 min-w-0 w-full rounded-lg border border-[#A88765]/50 bg-[#191715] px-3 text-[#FCFBF9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const cardActionClass = "inline-flex min-h-11 max-w-full items-center rounded px-1 font-semibold text-[#634932] no-underline hover:bg-[#A88765]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const actionClass = "inline-flex min-h-11 items-center gap-2 rounded px-1 font-medium text-[#e5c39c] no-underline hover:bg-[#A88765]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

function GlossaryPage() {
  const lang = useLibLang();
  const ar = lang === "ar";
  const { q = "", standard } = Route.useSearch();
  const navigate = Route.useNavigate();
  const searchInput = useRef<HTMLInputElement>(null);
  const matches = entries.filter(item =>
    (!standard || item.slug === standard) &&
    matchesDipIfrGlossaryQuery(q, [item.titleAr, item.titleEn, item.definitionAr, item.definitionEn, item.code, item.code.replace(" ", "")]),
  );
  const count = new Intl.NumberFormat(ar ? "ar-SA" : "en-GB").format(matches.length);

  return (
    <section lang={lang} dir={ar ? "rtl" : "ltr"} aria-labelledby="library-glossary-title"
      className="mx-auto min-w-0 max-w-6xl space-y-4 px-4 py-5 sm:px-6">
      <header className="rounded-[1.75rem] border border-[#A88765]/35 bg-[#1C1B19] p-5 sm:p-7">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#A88765]/50 bg-[#A88765]/10"><BookOpen aria-hidden="true" className="size-5 text-[#d6b38f]" /></span>
          <h1 id="library-glossary-title" className="font-display text-3xl font-black leading-tight sm:text-4xl">{ar ? "فهرس المصطلحات" : "IFRS & IAS Terminology Index"}</h1>
        </div>
        <p className="mt-2">{ar ? "ابحث بالعربي أو الإنجليزي. اختر المعيار لتضييق النتائج، أو انتقل إلى المصطلح داخل صفحة شرحه." : "Search in Arabic or English. Select a standard to narrow the results, or open the term in its study page."}</p>
        {standard && <Link to="/library/standards/$standardSlug" params={{ standardSlug: standard }} hash="dipifr-glossary" className={actionClass}>
          {ar ? "ارجع لفهرس المصطلحات في صفحة المعيار" : "Open terminology links on the standard page"}
        </Link>}
      </header>
      <form aria-label={ar ? "البحث في فهرس المصطلحات" : "Search the terminology index"} onSubmit={event => event.preventDefault()}
        role="search" className="grid min-w-0 gap-3 rounded-2xl border border-[#A88765]/30 bg-[#1C1B19] p-4 sm:grid-cols-[2fr_1fr]">
        <label htmlFor="dipifr-glossary-query" className="block min-w-0">
          <span className="mb-1 flex items-center gap-2"><Search aria-hidden="true" className="size-4" />{ar ? "ابحث عن مصطلح" : "Search for a term"}</span>
          <input ref={searchInput} id="dipifr-glossary-query" type="search" dir="auto" value={q} maxLength={160} className={inputClass}
            onChange={event => { const value = event.currentTarget.value; void navigate({ search: { q: value || undefined, standard }, replace: true, resetScroll: false }); }} />
        </label>
        <label htmlFor="dipifr-glossary-standard" className="block min-w-0">
          <span className="mb-1 block">{ar ? "المعيار" : "Standard"}</span>
          <select id="dipifr-glossary-standard" value={standard ?? ""} className={inputClass}
            onChange={event => {
              const value = dipIfrStandardFilters.find(code => code === event.currentTarget.value);
              void navigate({ search: { q: q || undefined, standard: value }, replace: true, resetScroll: false });
            }}>
            <option value="">{ar ? "كل المعايير المتاحة" : "All available standards"}</option>
            {standards.map(({ code, slug }) => <option key={slug} value={slug}>{code}</option>)}
          </select>
        </label>
      </form>
      <p role="status" aria-atomic="true" className="font-semibold"
        data-glossary-count={matches.length}>{ar ? `عدد النتائج: ${count}` : `Results: ${count}`}</p>
      {matches.length === 0 && (
        <div className="rounded-2xl border border-[#A88765]/30 p-4">
          <p>{ar ? "لا توجد مصطلحات مطابقة. جرّب كلمة أخرى أو اختر جميع المعايير المتاحة." : "No terms match. Try a different word or select all available standards."}</p>
          <button type="button" className={actionClass} onClick={() => {
            searchInput.current?.focus();
            void navigate({ search: {}, replace: true, resetScroll: false });
          }}>{ar ? "إعادة ضبط البحث والتصفية" : "Reset search and filter"}</button>
        </div>
      )}
      {matches.length > 0 && <ul aria-label={ar ? "مدخلات فهرس المصطلحات" : "Terminology index entries"} className="grid min-w-0 items-start gap-3 sm:grid-cols-2">
        {matches.map(item => (
          <li key={item.slug + ":" + item.id} id={`glossary-${item.id}`}
            className="min-w-0 scroll-mt-20 overflow-hidden rounded-2xl border border-[#A88765]/35 bg-[#FCFBF9] text-[#1C1B19] [overflow-wrap:anywhere]">
            <h2 className="min-w-0 bg-[#1C1B19] px-4 py-3 font-bold text-[#F5F1EB]">
              <span className="flex min-w-0 items-start gap-2">
                <BookOpen aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#d6b38f]" />
                <span className="min-w-0"><bdi lang={lang}>{ar ? item.titleAr : item.titleEn}</bdi>{" · "}
                  <bdi lang={ar ? "en" : "ar"}>{ar ? item.titleEn : item.titleAr}</bdi></span>
              </span>
            </h2>
            <div className="min-w-0 p-4">
              <p lang={lang} dir={ar ? "rtl" : "ltr"} className="leading-7">{ar ? item.definitionAr : item.definitionEn}</p>
              <p lang={ar ? "en" : "ar"} dir={ar ? "ltr" : "rtl"} className="mt-2 border-t border-[#A88765]/30 pt-2 text-sm leading-6 text-[#5e5146]">{ar ? item.definitionEn : item.definitionAr}</p>
              <div className="mt-2 flex flex-wrap gap-x-4 border-t border-[#A88765]/30 pt-1 text-sm">
                {sourceLinks(item).map(source => <a key={source.label} href={source.href} className={cardActionClass}><bdi>{source.label}</bdi></a>)}
                <Link to="/library/standards/$standardSlug" params={{ standardSlug: item.slug }}
                  hash={`dipifr-term-${item.id}`} className={cardActionClass}
                  aria-label={ar ? `افتح المصطلح في الدرس: ${item.titleAr}` : `Open term in lesson: ${item.titleEn}`}>
                  {ar ? "افتح في الدرس" : "Open in lesson"}
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>}
    </section>
  );
}
