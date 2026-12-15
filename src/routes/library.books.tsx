import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, Search, Filter } from "lucide-react";
import { useSiteLang } from "@/lib/use-site-lang";

export const Route = createFileRoute("/library/books")({
  head: () => ({
    meta: [
      { title: "كتب ومراجع المحاسبة | Accounting Books & References — Ahmed Elmadani" },
      {
        name: "description",
        content: "مراجع محاسبية رسمية وموثوقة: IFRS، ZATCA، Kieso، Horngren وغيرها.",
      },
      { property: "og:url", content: "https://ahmedelmadni.com/library/books" },
    ],
    links: [{ rel: "canonical", href: "https://ahmedelmadni.com/library/books" }],
  }),
  component: BooksPage,
});

type Book = {
  id: string;
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  category: string;
  type: "PDF" | "Excel" | "كتاب" | "مرجع";
  free: boolean;
  lang: "AR" | "EN";
  url: string;
  publisher: string;
};

const BOOKS: Book[] = [
  {
    id: "ahmed-qa-summaries-drive",
    title: { ar: "ملخصات سؤال وجواب — ACCA وCPA وSOCPA وCIA وCMA وADIT", en: "Q&A Summaries \u2014 ACCA, CPA, SOCPA, CIA, CMA & ADIT" },
    description: { ar: "ملخصات أحمد المدني بصيغة سؤال وجواب لمواد الشهادات المهنية، بالعربية. العلم للتعلم، لا لمجرد وضع اسم الشهادة بجانب الاسم.", en: "Ahmed Elmadni's Arabic Q&A summaries for professional certificate subjects. Learning for knowledge, not merely for the letters after a name." },
    category: "شهادات مهنية",
    type: "مرجع",
    free: true,
    lang: "AR",
    url: "https://drive.google.com/drive/folders/19U-r6U3uUysTLfBwB2uXYjvmUnjyk8y-",
    publisher: "أحمد المدني",
  },
  {
    id: "ahmed-qa-summaries-archive",
    title: { ar: "ملخصات سؤال وجواب — نسخة أرشيف الإنترنت", en: "Q&A Summaries \u2014 Internet Archive Copy" },
    description: { ar: "نفس ملخصات سؤال وجواب (39 ملفًا) محفوظة على أرشيف الإنترنت للتحميل المباشر.", en: "The same Q&A summaries (39 files) preserved on the Internet Archive for direct download." },
    category: "شهادات مهنية",
    type: "مرجع",
    free: true,
    lang: "AR",
    url: "https://archive.org/details/book_qa",
    publisher: "أحمد المدني",
  },
  {
    id: "socpa-materials-drive",
    title: { ar: "كل مواد SOCPA — ملخصات ومواد الزمالة", en: "All SOCPA Materials \u2014 Fellowship Summaries" },
    description: { ar: "مواد زمالة الهيئة السعودية للمراجعين والمحاسبين: محاسبة مالية، مراجعة، زكاة وضريبة، أنظمة تجارية وبيئة أعمال.", en: "Saudi SOCPA fellowship materials: financial accounting, auditing, zakat and tax, commercial law and business environment." },
    category: "SOCPA",
    type: "مرجع",
    free: true,
    lang: "AR",
    url: "https://drive.google.com/drive/folders/1TB7M3kVFW5AwJOGJOY4Zq_XAFyzm5ft8",
    publisher: "أحمد المدني",
  },
  {
    id: "laws-standards-drive",
    title: { ar: "كل القوانين والمعايير — مكتبة مرجعية", en: "All Laws & Standards \u2014 Reference Library" },
    description: { ar: "مجموعة القوانين والأنظمة والمعايير المحاسبية والضريبية المرجعية.", en: "A reference collection of accounting and tax laws, regulations and standards." },
    category: "قوانين ومعايير",
    type: "مرجع",
    free: true,
    lang: "AR",
    url: "https://drive.google.com/drive/folders/1VsvB-u7BGm_WY0o3bpwYFvErIENdWKTQ",
    publisher: "أحمد المدني",
  },
  {
    id: "laws-standards-full-download",
    title: { ar: "كل القوانين — ملف واحد للتحميل المباشر", en: "All Laws \u2014 Single Direct Download" },
    description: { ar: "المجموعة الكاملة للقوانين في ملف واحد (نحو 1.8 جيجابايت).", en: "The complete laws collection in a single file (about 1.8 GB)." },
    category: "قوانين ومعايير",
    type: "مرجع",
    free: true,
    lang: "AR",
    url: "https://drive.google.com/file/d/10bEkFNj4ttpCQ9XZRz8XS3JdnlqzQnVi/view?usp=drive_link",
    publisher: "أحمد المدني",
  },
  {
    id: "ifrs-standards",
    title: { ar: "معايير IFRS — قائمة المعايير الرسمية", en: "IFRS Standards — Official List of Standards" },
    description: {
      ar: "النص الرسمي لمعايير IFRS الصادر عن مجلس معايير المحاسبة الدولية IASB",
      en: "Official IFRS standards issued by the IASB",
    },
    category: "IFRS",
    type: "مرجع",
    free: true,
    lang: "EN",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/",
    publisher: "IASB",
  },
  {
    id: "zatca-vat-guide",
    title: {
      ar: "دليل ضريبة القيمة المضافة — هيئة زاتكا الرسمي",
      en: "VAT Guide — Official ZATCA",
    },
    description: {
      ar: "الدليل الإرشادي الرسمي لتطبيق ضريبة القيمة المضافة في المملكة العربية السعودية",
      en: "Official guide for VAT implementation in Saudi Arabia",
    },
    category: "الضرائب والزكاة",
    type: "مرجع",
    free: true,
    lang: "AR",
    url: "https://zatca.gov.sa/ar/VAT/Pages/VAT-Guide.aspx",
    publisher: "ZATCA",
  },
  {
    id: "zatca-zakat-guide",
    title: {
      ar: "دليل الإقرار الزكوي السنوي — هيئة زاتكا",
      en: "Annual Zakat Return Guide — ZATCA",
    },
    description: {
      ar: "الدليل الرسمي لإعداد الإقرار الزكوي السنوي وحساب وعاء الزكاة",
      en: "Official guide for preparing the annual zakat return",
    },
    category: "الضرائب والزكاة",
    type: "مرجع",
    free: true,
    lang: "AR",
    url: "https://zatca.gov.sa/ar/Zakat/Pages/default.aspx",
    publisher: "ZATCA",
  },
  {
    id: "kieso-intermediate",
    title: {
      ar: "Intermediate Accounting — Kieso, Weygandt, Warfield",
      en: "Intermediate Accounting — Kieso",
    },
    description: {
      ar: "المرجع الأكاديمي الأشهر للمحاسبة المتوسطة والمتقدمة — يُعتمد في CPA وCMA",
      en: "The world's leading intermediate accounting textbook — used in CPA and CMA prep",
    },
    category: "الشهادات المهنية",
    type: "كتاب",
    free: false,
    lang: "EN",
    url: "https://www.wileyplus.com/accounting/intermediate-accounting-19th-edition-eprof23641/",
    publisher: "Wiley",
  },
  {
    id: "horngren-cost",
    title: { ar: "Cost Accounting — Horngren", en: "Cost Accounting: A Managerial Emphasis" },
    description: {
      ar: "المرجع العالمي الأشهر في محاسبة التكاليف والإدارة — يُعتمد في CMA",
      en: "The world's leading cost accounting textbook — used in CMA prep",
    },
    category: "التقارير والتحليل",
    type: "كتاب",
    free: false,
    lang: "EN",
    url: "https://www.pearson.com/en-us/subject-catalog/p/cost-accounting-a-managerial-emphasis/P200000005907",
    publisher: "Pearson",
  },
  {
    id: "warren-financial",
    title: {
      ar: "Financial Accounting — Warren, Reeve, Duchac",
      en: "Financial Accounting — Warren",
    },
    description: {
      ar: "من أشهر كتب المحاسبة المالية الجامعية عالمياً — مثالي للأساسيات",
      en: "One of the most popular financial accounting textbooks worldwide",
    },
    category: "الأساسيات",
    type: "كتاب",
    free: false,
    lang: "EN",
    url: "https://www.cengage.ca/c/isbn/9780357539842/?filterBy=Higher-Education",
    publisher: "Cengage",
  },
  {
    id: "wiley-cma",
    title: { ar: "CMA Exam Review — Wiley CMAexcel", en: "Wiley CMAexcel Learning System" },
    description: {
      ar: "الدليل الرسمي للتحضير لاختبار CMA من Wiley — الجزءان الأول والثاني",
      en: "Official CMA exam prep guide from Wiley — Parts 1 and 2",
    },
    category: "الشهادات المهنية",
    type: "كتاب",
    free: false,
    lang: "EN",
    url: "https://www.wiley.com/en-us/WileyPLUS+for+CMA+Exam+Review-p-9781119772583",
    publisher: "Wiley",
  },
  {
    id: "excel-templates",
    title: { ar: "نماذج Excel جاهزة للمحاسبين", en: "Ready-made Excel Templates for Accountants" },
    description: {
      ar: "مجموعة نماذج Excel جاهزة: إهلاك، تسوية بنكية، VAT، ميزانية تشغيلية — للتحميل المباشر",
      en: "Ready-made Excel templates: depreciation, bank reconciliation, VAT, operating budget",
    },
    category: "البرامج والأدوات",
    type: "Excel",
    free: true,
    lang: "AR",
    url: "https://wa.me/966560409811?text=أريد الحصول على نماذج Excel للمحاسبين",
    publisher: "أحمد المدني",
  },
  {
    id: "ias-16-guide",
    title: {
      ar: "دليل تطبيق IAS 16 — الأصول الثابتة",
      en: "IAS 16 Application Guide — Fixed Assets",
    },
    description: {
      ar: "شرح تطبيقي لمعيار IAS 16 مع أمثلة على الاعتراف والإهلاك وإلغاء الاعتراف",
      en: "Practical guide to IAS 16 with recognition, depreciation, and derecognition examples",
    },
    category: "IFRS",
    type: "PDF",
    free: true,
    lang: "EN",
    url: "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2023/issued/part-a/ias-16-property-plant-and-equipment.pdf",
    publisher: "IASB",
  },
  {
    id: "ifrs-16-leases",
    title: { ar: "دليل تطبيق IFRS 16 — الإيجارات", en: "IFRS 16 Application Guide — Leases" },
    description: {
      ar: "الدليل التطبيقي الرسمي لمعيار IFRS 16 الإيجارات مع نماذج الجداول والمعالجة المحاسبية",
      en: "Official application guide for IFRS 16 Leases with schedules and accounting treatment",
    },
    category: "IFRS",
    type: "PDF",
    free: true,
    lang: "EN",
    url: "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2023/issued/part-a/ifrs-16-leases.pdf",
    publisher: "IASB",
  },
  {
    id: "socpa-quality-standards",
    title: { ar: "معايير الجودة المعتمدة — SOCPA", en: "Approved Quality Standards — SOCPA" },
    description: {
      ar: "وثيقة اعتماد معايير الجودة الدولية للتطبيق في المملكة والترجمة العربية المعتمدة من الهيئة السعودية للمراجعين والمحاسبين",
      en: "Endorsement document and approved Arabic translation of international quality management standards by SOCPA",
    },
    category: "المراجعة والتدقيق",
    type: "مرجع",
    free: true,
    lang: "AR",
    url: "https://socpa.org.sa/Socpa/Professional-standards/Quality-standards/3002.aspx",
    publisher: "SOCPA",
  },
  {
    id: "socpa-ethics-code",
    title: { ar: "الميثاق الدولي لسلوك وآداب المهنة — SOCPA", en: "IESBA Code of Ethics — SOCPA" },
    description: {
      ar: "وثيقة اعتماد الميثاق الدولي لسلوك وآداب المهنة للتطبيق في المملكة وترجمته العربية المعتمدة",
      en: "Endorsement document and approved Arabic translation of the IESBA Code of Ethics for Saudi Arabia",
    },
    category: "المراجعة والتدقيق",
    type: "مرجع",
    free: true,
    lang: "AR",
    url: "https://socpa.org.sa/ethics",
    publisher: "SOCPA",
  },
  {
    id: "socpa-ifrs-endorsement",
    title: { ar: "وثيقة اعتماد المعايير الدولية للتقرير المالي في السعودية", en: "IFRS Endorsement Document for Saudi Arabia" },
    description: {
      ar: "وثيقة اعتماد المعايير الدولية للتقرير المالي للتطبيق في المملكة الصادرة عن الهيئة السعودية للمراجعين والمحاسبين",
      en: "SOCPA document endorsing IFRS for adoption in Saudi Arabia",
    },
    category: "IFRS",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://socpa.org.sa/SOCPA/files/3d/3d34a947-ca98-40f2-a48f-6d013140740a.pdf",
    publisher: "SOCPA",
  },

];

const typeIcon = (t: Book["type"]) => (t === "PDF" ? "📄" : t === "Excel" ? "📊" : t === "مرجع" ? "🔗" : "📖");

function BooksPage() {
  const [lang] = useSiteLang();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("all");
  const [price, setPrice] = useState<"all" | "free" | "paid">("all");

  const categories = useMemo(() => {
    const set = new Set<string>();
    BOOKS.forEach((b) => set.add(b.category));
    return ["all", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOKS.filter((b) => {
      if (cat !== "all" && b.category !== cat) return false;
      if (price === "free" && !b.free) return false;
      if (price === "paid" && b.free) return false;
      if (q) {
        const hay =
          `${b.title.ar} ${b.title.en} ${b.description.ar} ${b.description.en} ${b.publisher}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, cat, price]);

  return (
    <section className="relative py-10">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        {/* Filters */}
        <div className="rounded-3xl border border-[#A88765]/20 bg-[#1C1B19] p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-[#c9a986]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "ar" ? "ابحث في الكتب والمراجع..." : "Search books & references..."
                }
                className="w-full rounded-full border border-[#A88765]/20 bg-[#24211E] py-3 ps-11 pe-4 text-sm text-[#FCFBF9] placeholder:text-[#8a8078] outline-none focus:border-[#A88765]/60"
              />
            </div>
            <div className="relative lg:w-64">
              <Filter className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-[#c9a986]" />
              <select
                value={cat}
                onChange={(e) => setCat(e.target.value)}
                className="w-full appearance-none rounded-full border border-[#A88765]/30 bg-[#24211E] py-3 ps-11 pe-9 text-sm font-semibold text-[#FCFBF9] outline-none"
              >
                {categories.map((c) => (
                  <option key={c} value={c} className="bg-[#1C1B19]">
                    {c === "all" ? (lang === "ar" ? "كل التصنيفات" : "All categories") : c}
                  </option>
                ))}
              </select>
            </div>
            <select
              value={price}
              onChange={(e) => setPrice(e.target.value as "all" | "free" | "paid")}
              className="rounded-full border border-[#A88765]/20 bg-[#24211E] px-3 py-2 text-xs font-semibold text-[#FCFBF9]"
            >
              <option value="all" className="bg-[#1C1B19]">
                {lang === "ar" ? "الكل" : "All"}
              </option>
              <option value="free" className="bg-[#1C1B19]">
                {lang === "ar" ? "مجاني" : "Free"}
              </option>
              <option value="paid" className="bg-[#1C1B19]">
                {lang === "ar" ? "مدفوع" : "Paid"}
              </option>
            </select>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((book, i) => (
            <motion.article
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(i, 8) * 0.04 }}
              className="group flex flex-col rounded-3xl border-2 border-[#A88765]/25 bg-[#FCFBF9] p-5 transition-all hover:-translate-y-1 hover:border-[#A88765]/60 hover:shadow-[0_20px_50px_-24px_rgba(168,135,101,0.35)]"
            >
              {/* Top badges row */}
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#A88765]/12 px-2 py-0.5 text-[#7c6045] border border-[#A88765]/40">
                  {typeIcon(book.type)} {book.type}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 ${book.free ? "bg-emerald-500/12 text-emerald-700 border border-emerald-500/30" : "bg-[#A88765]/15 text-[#7c6045] border border-[#A88765]/40"}`}
                >
                  {book.free
                    ? lang === "ar"
                      ? "مجاني"
                      : "Free"
                    : lang === "ar"
                      ? "مدفوع"
                      : "Paid"}
                </span>
                <span className="rounded-full bg-[#F5F1EB] border border-[#A88765]/20 px-2 py-0.5 text-[#6B6259]">
                  {book.lang}
                </span>
                <span className="rounded-full bg-[#F5F1EB] border border-[#A88765]/20 px-2 py-0.5 text-[#6B6259]">
                  {book.publisher}
                </span>
              </div>

              <h3 className="mt-3 font-display text-sm font-extrabold leading-snug text-[#1C1B19]">
                {book.title[lang]}
              </h3>
              <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-[#6B6259]">
                {book.description[lang]}
              </p>

              <div className="mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-[#A88765]/12 px-2.5 py-1 text-[10px] font-bold text-[#7c6045]">
                {book.category}
              </div>

              <a
                href={book.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#A88765]/40 px-3 py-2 text-xs font-bold text-[#7c6045] hover:bg-[#A88765]/10 transition-all"
              >
                {lang === "ar" ? "اذهب للمصدر" : "Go to source"}
                <ExternalLink className="size-3" />
              </a>
            </motion.article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-[#A88765]/20 bg-[#F5F1EB] p-10 text-center text-sm text-[#6B6259]">
            {lang === "ar" ? "لا توجد نتائج مطابقة." : "No results match your filters."}
          </div>
        )}
      </div>
    </section>
  );
}
