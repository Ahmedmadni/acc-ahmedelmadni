import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, Search, Filter } from "lucide-react";
import { useSiteLang } from "@/lib/use-site-lang";
import { usePublicLibraryItems } from "@/lib/library/public-items";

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
    id: "qa-book-1",
    title: { ar: "ACCA — مواد الشهادة ونظام التقييم", en: "ACCA — مواد الشهادة ونظام التقييم" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «ACCA — مواد الشهادة ونظام التقييم» من مكتبة أحمد المدني (0.3 MB). العلم للتعلم.", en: "Arabic Q&A summary on ACCA — مواد الشهادة ونظام التقييم from Ahmed Elmadni's library (0.3 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%21%20ACCA_Subjects_and_Grading%20%D9%85%D8%AD%D8%AA%D9%88%D9%8A%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B4%D9%87%D8%A7%D8%AF%D8%A9%20%D9%83%D8%A7%D9%85%D9%84%D8%A9.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-2",
    title: { ar: "CPA EXAM", en: "CPA EXAM" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «CPA EXAM» من مكتبة أحمد المدني (0.3 MB). العلم للتعلم.", en: "Arabic Q&A summary on CPA EXAM from Ahmed Elmadni's library (0.3 MB). Learning for knowledge." },
    category: "CPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%21%20CPA%20EXAM.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-3",
    title: { ar: "02 - GloBE Commentaries (2026)", en: "02 - GloBE Commentaries (2026)" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «02 - GloBE Commentaries (2026)» من مكتبة أحمد المدني (4.5 MB). العلم للتعلم.", en: "Arabic Q&A summary on 02 - GloBE Commentaries (2026) from Ahmed Elmadni's library (4.5 MB). Learning for knowledge." },
    category: "ضرائب دولية وADIT",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/02%20-%20GloBE%20Commentaries%20%282026%29.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-4",
    title: { ar: "2024 • LEVEL 1 • VOLUME 1", en: "2024 • LEVEL 1 • VOLUME 1" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «2024 • LEVEL 1 • VOLUME 1» من مكتبة أحمد المدني (8.2 MB). العلم للتعلم.", en: "Arabic Q&A summary on 2024 • LEVEL 1 • VOLUME 1 from Ahmed Elmadni's library (8.2 MB). Learning for knowledge." },
    category: "CFA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/2024%20%E2%80%A2%20LEVEL%201%20%E2%80%A2%20VOLUME%201.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-5",
    title: { ar: "ACCA Management Accounting (MA) المحاسبة الإدارية", en: "ACCA Management Accounting (MA) المحاسبة الإدارية" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «ACCA Management Accounting (MA) المحاسبة الإدارية» من مكتبة أحمد المدني (7.3 MB). العلم للتعلم.", en: "Arabic Q&A summary on ACCA Management Accounting (MA) المحاسبة الإدارية from Ahmed Elmadni's library (7.3 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/ACCA%20Management%20Accounting%20%28MA%29%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B3%D8%A8%D8%A9%20%D8%A7%D9%84%D8%A5%D8%AF%D8%A7%D8%B1%D9%8A%D8%A9.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-6",
    title: { ar: "ACCA AFM — الإدارة المالية المتقدمة", en: "ACCA AFM — الإدارة المالية المتقدمة" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «ACCA AFM — الإدارة المالية المتقدمة» من مكتبة أحمد المدني (6.1 MB). العلم للتعلم.", en: "Arabic Q&A summary on ACCA AFM — الإدارة المالية المتقدمة from Ahmed Elmadni's library (6.1 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/ACCA_Advanced_Financial_Management_AFM.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-7",
    title: { ar: "ADIT PAPER 1 Principles of International Taxation", en: "ADIT PAPER 1 Principles of International Taxation" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «ADIT PAPER 1 Principles of International Taxation» من مكتبة أحمد المدني (3.0 MB). العلم للتعلم.", en: "Arabic Q&A summary on ADIT PAPER 1 Principles of International Taxation from Ahmed Elmadni's library (3.0 MB). Learning for knowledge." },
    category: "ضرائب دولية وADIT",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/ADIT%20PAPER%201%20Principles%20of%20International%20Taxation.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-8",
    title: { ar: "Acca FR", en: "Acca FR" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «Acca FR» من مكتبة أحمد المدني (1.8 MB). العلم للتعلم.", en: "Arabic Q&A summary on Acca FR from Ahmed Elmadni's library (1.8 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/Acca%20FR.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-9",
    title: { ar: "Advanced International Taxation (Thematic)", en: "Advanced International Taxation (Thematic)" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «Advanced International Taxation (Thematic)» من مكتبة أحمد المدني (7.5 MB). العلم للتعلم.", en: "Arabic Q&A summary on Advanced International Taxation (Thematic) from Ahmed Elmadni's library (7.5 MB). Learning for knowledge." },
    category: "ضرائب دولية وADIT",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/Advanced%20International%20Taxation%20%28Thematic%29.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-11",
    title: { ar: "BAR تحليل الأعمال وإعداد التقارير", en: "BAR تحليل الأعمال وإعداد التقارير" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «BAR تحليل الأعمال وإعداد التقارير» من مكتبة أحمد المدني (11.4 MB). العلم للتعلم.", en: "Arabic Q&A summary on BAR تحليل الأعمال وإعداد التقارير from Ahmed Elmadni's library (11.4 MB). Learning for knowledge." },
    category: "CPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/BAR%20%D8%AA%D8%AD%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%A3%D8%B9%D9%85%D8%A7%D9%84%20%D9%88%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%20%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-12",
    title: { ar: "Business and Technology (BT) الأعمال والتكنولوجيا - منسق", en: "Business and Technology (BT) الأعمال والتكنولوجيا - منسق" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «Business and Technology (BT) الأعمال والتكنولوجيا - منسق» من مكتبة أحمد المدني (11.5 MB). العلم للتعلم.", en: "Arabic Q&A summary on Business and Technology (BT) الأعمال والتكنولوجيا - منسق from Ahmed Elmadni's library (11.5 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/Business%20and%20Technology%20%28BT%29%20%D8%A7%D9%84%D8%A3%D8%B9%D9%85%D8%A7%D9%84%20%D9%88%D8%A7%D9%84%D8%AA%D9%83%D9%86%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7%20-%20%D9%85%D9%86%D8%B3%D9%82.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-13",
    title: { ar: "CPA AUDIT", en: "CPA AUDIT" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «CPA AUDIT» من مكتبة أحمد المدني (23.7 MB). العلم للتعلم.", en: "Arabic Q&A summary on CPA AUDIT from Ahmed Elmadni's library (23.7 MB). Learning for knowledge." },
    category: "CPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/CPA%20AUDIT.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-14",
    title: { ar: "CPA ISC مادة أنظمة المعلومات والضوابط", en: "CPA ISC مادة أنظمة المعلومات والضوابط" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «CPA ISC مادة أنظمة المعلومات والضوابط» من مكتبة أحمد المدني (7.7 MB). العلم للتعلم.", en: "Arabic Q&A summary on CPA ISC مادة أنظمة المعلومات والضوابط from Ahmed Elmadni's library (7.7 MB). Learning for knowledge." },
    category: "CPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/CPA%20ISC%20%D9%85%D8%A7%D8%AF%D8%A9%20%D8%A3%D9%86%D8%B8%D9%85%D8%A9%20%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA%20%D9%88%D8%A7%D9%84%D8%B6%D9%88%D8%A7%D8%A8%D8%B7.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-15",
    title: { ar: "CPA REG ضرائب وقانون الشركات", en: "CPA REG ضرائب وقانون الشركات" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «CPA REG ضرائب وقانون الشركات» من مكتبة أحمد المدني (11.4 MB). العلم للتعلم.", en: "Arabic Q&A summary on CPA REG ضرائب وقانون الشركات from Ahmed Elmadni's library (11.4 MB). Learning for knowledge." },
    category: "CPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/CPA%20REG%20%D8%B6%D8%B1%D8%A7%D8%A6%D8%A8%20%D9%88%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A7%D8%AA.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-16",
    title: { ar: "CPA Tax Compliance and Planning (TCP)", en: "CPA Tax Compliance and Planning (TCP)" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «CPA Tax Compliance and Planning (TCP)» من مكتبة أحمد المدني (6.6 MB). العلم للتعلم.", en: "Arabic Q&A summary on CPA Tax Compliance and Planning (TCP) from Ahmed Elmadni's library (6.6 MB). Learning for knowledge." },
    category: "CPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/CPA%20Tax%20Compliance%20and%20Planning%20%28TCP%29.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-17",
    title: { ar: "TRANSFER PRICING OPTION", en: "TRANSFER PRICING OPTION" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «TRANSFER PRICING OPTION» من مكتبة أحمد المدني (10.2 MB). العلم للتعلم.", en: "Arabic Q&A summary on TRANSFER PRICING OPTION from Ahmed Elmadni's library (10.2 MB). Learning for knowledge." },
    category: "ضرائب دولية وADIT",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/TRANSFER%20PRICING%20OPTION.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-18",
    title: { ar: "Tax Challenges Arising from the Digitalisation of the Economy", en: "Tax Challenges Arising from the Digitalisation of the Economy" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «Tax Challenges Arising from the Digitalisation of the Economy» من مكتبة أحمد المدني (3.8 MB). العلم للتعلم.", en: "Arabic Q&A summary on Tax Challenges Arising from the Digitalisation of the Economy from Ahmed Elmadni's library (3.8 MB). Learning for knowledge." },
    category: "ضرائب دولية وADIT",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/Tax%20Challenges%20Arising%20from%20the%20Digitalisation%20of%20the%20Economy%20.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-19",
    title: { ar: "المحاسبة الإدارية والحكومية Socpa", en: "المحاسبة الإدارية والحكومية Socpa" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «المحاسبة الإدارية والحكومية Socpa» من مكتبة أحمد المدني (3.1 MB). العلم للتعلم.", en: "Arabic Q&A summary on المحاسبة الإدارية والحكومية Socpa from Ahmed Elmadni's library (3.1 MB). Learning for knowledge." },
    category: "SOCPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B3%D8%A8%D8%A9%20%D8%A7%D9%84%D8%A5%D8%AF%D8%A7%D8%B1%D9%8A%D8%A9%20%D9%88%D8%A7%D9%84%D8%AD%D9%83%D9%88%D9%85%D9%8A%D8%A9%20Socpa.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-20",
    title: { ar: "س و ج  Performance Management (PM)", en: "س و ج  Performance Management (PM)" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «س و ج  Performance Management (PM)» من مكتبة أحمد المدني (20.5 MB). العلم للتعلم.", en: "Arabic Q&A summary on س و ج  Performance Management (PM) from Ahmed Elmadni's library (20.5 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%20%D9%88%20%D8%AC%20%20Performance%20Management%20%28PM%29.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-21",
    title: { ar: "س و ج  SBL", en: "س و ج  SBL" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «س و ج  SBL» من مكتبة أحمد المدني (11.3 MB). العلم للتعلم.", en: "Arabic Q&A summary on س و ج  SBL from Ahmed Elmadni's library (11.3 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%20%D9%88%20%D8%AC%20%20SBL.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-22",
    title: { ar: "س و ج  SBR", en: "س و ج  SBR" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «س و ج  SBR» من مكتبة أحمد المدني (12.4 MB). العلم للتعلم.", en: "Arabic Q&A summary on س و ج  SBR from Ahmed Elmadni's library (12.4 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%20%D9%88%20%D8%AC%20%20SBR.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-23",
    title: { ar: "س و ج  قانون الدخل", en: "س و ج  قانون الدخل" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «س و ج  قانون الدخل» من مكتبة أحمد المدني (3.5 MB). العلم للتعلم.", en: "Arabic Q&A summary on س و ج  قانون الدخل from Ahmed Elmadni's library (3.5 MB). Learning for knowledge." },
    category: "ضرائب دولية وADIT",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%20%D9%88%20%D8%AC%20%20%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%A7%D9%84%D8%AF%D8%AE%D9%84.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-24",
    title: { ar: "س و ج ACCA Audit AA & AAA", en: "س و ج ACCA Audit AA & AAA" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «س و ج ACCA Audit AA & AAA» من مكتبة أحمد المدني (17.3 MB). العلم للتعلم.", en: "Arabic Q&A summary on س و ج ACCA Audit AA & AAA from Ahmed Elmadni's library (17.3 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%20%D9%88%20%D8%AC%20ACCA%20Audit%20AA%20%26%20AAA.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-25",
    title: { ar: "س و ج ACCA Financial Accounting (FA)", en: "س و ج ACCA Financial Accounting (FA)" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «س و ج ACCA Financial Accounting (FA)» من مكتبة أحمد المدني (8.2 MB). العلم للتعلم.", en: "Arabic Q&A summary on س و ج ACCA Financial Accounting (FA) from Ahmed Elmadni's library (8.2 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%20%D9%88%20%D8%AC%20ACCA%20Financial%20Accounting%20%28FA%29.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-26",
    title: { ar: "س و ج ACCA LW", en: "س و ج ACCA LW" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «س و ج ACCA LW» من مكتبة أحمد المدني (5.9 MB). العلم للتعلم.", en: "Arabic Q&A summary on س و ج ACCA LW from Ahmed Elmadni's library (5.9 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%20%D9%88%20%D8%AC%20ACCA%20LW.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-27",
    title: { ar: "س و ج ACCA TAX", en: "س و ج ACCA TAX" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «س و ج ACCA TAX» من مكتبة أحمد المدني (20.2 MB). العلم للتعلم.", en: "Arabic Q&A summary on س و ج ACCA TAX from Ahmed Elmadni's library (20.2 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%20%D9%88%20%D8%AC%20ACCA%20TAX.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-28",
    title: { ar: "س و ج CMA", en: "س و ج CMA" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «س و ج CMA» من مكتبة أحمد المدني (16.5 MB). العلم للتعلم.", en: "Arabic Q&A summary on س و ج CMA from Ahmed Elmadni's library (16.5 MB). Learning for knowledge." },
    category: "CMA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%20%D9%88%20%D8%AC%20CMA.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-29",
    title: { ar: "س و ج FMAA", en: "س و ج FMAA" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «س و ج FMAA» من مكتبة أحمد المدني (4.7 MB). العلم للتعلم.", en: "Arabic Q&A summary on س و ج FMAA from Ahmed Elmadni's library (4.7 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%20%D9%88%20%D8%AC%20FMAA.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-30",
    title: { ar: "س و ج اجراءات ضريبية موحدة", en: "س و ج اجراءات ضريبية موحدة" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «س و ج اجراءات ضريبية موحدة» من مكتبة أحمد المدني (5.4 MB). العلم للتعلم.", en: "Arabic Q&A summary on س و ج اجراءات ضريبية موحدة from Ahmed Elmadni's library (5.4 MB). Learning for knowledge." },
    category: "ضرائب دولية وADIT",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%20%D9%88%20%D8%AC%20%D8%A7%D8%AC%D8%B1%D8%A7%D8%A1%D8%A7%D8%AA%20%D8%B6%D8%B1%D9%8A%D8%A8%D9%8A%D8%A9%20%D9%85%D9%88%D8%AD%D8%AF%D8%A9.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-31",
    title: { ar: "سؤال وجواب  FM متوسط HRP", en: "سؤال وجواب  FM متوسط HRP" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «سؤال وجواب  FM متوسط HRP» من مكتبة أحمد المدني (9.4 MB). العلم للتعلم.", en: "Arabic Q&A summary on سؤال وجواب  FM متوسط HRP from Ahmed Elmadni's library (9.4 MB). Learning for knowledge." },
    category: "ACCA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%D8%A4%D8%A7%D9%84%20%D9%88%D8%AC%D9%88%D8%A7%D8%A8%20%20FM%20%D9%85%D8%AA%D9%88%D8%B3%D8%B7%20HRP.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-32",
    title: { ar: "سؤال وجواب CIA المراجعة الداخلية", en: "سؤال وجواب CIA المراجعة الداخلية" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «سؤال وجواب CIA المراجعة الداخلية» من مكتبة أحمد المدني (12.0 MB). العلم للتعلم.", en: "Arabic Q&A summary on سؤال وجواب CIA المراجعة الداخلية from Ahmed Elmadni's library (12.0 MB). Learning for knowledge." },
    category: "CIA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%D8%A4%D8%A7%D9%84%20%D9%88%D8%AC%D9%88%D8%A7%D8%A8%20CIA%20%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20%D8%A7%D9%84%D8%AF%D8%A7%D8%AE%D9%84%D9%8A%D8%A9.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-33",
    title: { ar: "سؤال وجواب CPA FAR", en: "سؤال وجواب CPA FAR" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «سؤال وجواب CPA FAR» من مكتبة أحمد المدني (12.0 MB). العلم للتعلم.", en: "Arabic Q&A summary on سؤال وجواب CPA FAR from Ahmed Elmadni's library (12.0 MB). Learning for knowledge." },
    category: "CPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%D8%A4%D8%A7%D9%84%20%D9%88%D8%AC%D9%88%D8%A7%D8%A8%20CPA%20FAR.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-34",
    title: { ar: "سؤال وجواب معايير المحاسبة المصرية", en: "سؤال وجواب معايير المحاسبة المصرية" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «سؤال وجواب معايير المحاسبة المصرية» من مكتبة أحمد المدني (16.5 MB). العلم للتعلم.", en: "Arabic Q&A summary on سؤال وجواب معايير المحاسبة المصرية from Ahmed Elmadni's library (16.5 MB). Learning for knowledge." },
    category: "معايير محاسبة",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D8%B3%D8%A4%D8%A7%D9%84%20%D9%88%D8%AC%D9%88%D8%A7%D8%A8%20%D9%85%D8%B9%D8%A7%D9%8A%D9%8A%D8%B1%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B3%D8%A8%D8%A9%20%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A%D8%A9.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-35",
    title: { ar: "مادة الزكاة والضريبة Socpa", en: "مادة الزكاة والضريبة Socpa" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «مادة الزكاة والضريبة Socpa» من مكتبة أحمد المدني (3.7 MB). العلم للتعلم.", en: "Arabic Q&A summary on مادة الزكاة والضريبة Socpa from Ahmed Elmadni's library (3.7 MB). Learning for knowledge." },
    category: "SOCPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D9%85%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9%20%D9%88%D8%A7%D9%84%D8%B6%D8%B1%D9%8A%D8%A8%D8%A9%20Socpa.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-36",
    title: { ar: "مادة المحاسبة المالية Socpa", en: "مادة المحاسبة المالية Socpa" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «مادة المحاسبة المالية Socpa» من مكتبة أحمد المدني (11.2 MB). العلم للتعلم.", en: "Arabic Q&A summary on مادة المحاسبة المالية Socpa from Ahmed Elmadni's library (11.2 MB). Learning for knowledge." },
    category: "SOCPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D9%85%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B3%D8%A8%D8%A9%20%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%8A%D8%A9%20Socpa.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-37",
    title: { ar: "مادة المراجعة Socpa", en: "مادة المراجعة Socpa" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «مادة المراجعة Socpa» من مكتبة أحمد المدني (4.8 MB). العلم للتعلم.", en: "Arabic Q&A summary on مادة المراجعة Socpa from Ahmed Elmadni's library (4.8 MB). Learning for knowledge." },
    category: "SOCPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D9%85%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20Socpa.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-38",
    title: { ar: "مادة بيئة الاعمال Socpa", en: "مادة بيئة الاعمال Socpa" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «مادة بيئة الاعمال Socpa» من مكتبة أحمد المدني (8.6 MB). العلم للتعلم.", en: "Arabic Q&A summary on مادة بيئة الاعمال Socpa from Ahmed Elmadni's library (8.6 MB). Learning for knowledge." },
    category: "SOCPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D9%85%D8%A7%D8%AF%D8%A9%20%D8%A8%D9%8A%D8%A6%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B9%D9%85%D8%A7%D9%84%20Socpa.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "qa-book-39",
    title: { ar: "ملخص مادة الأنظمة التجارية Socpa", en: "ملخص مادة الأنظمة التجارية Socpa" },
    description: { ar: "ملخص سؤال وجواب بالعربية في «ملخص مادة الأنظمة التجارية Socpa» من مكتبة أحمد المدني (3.6 MB). العلم للتعلم.", en: "Arabic Q&A summary on ملخص مادة الأنظمة التجارية Socpa from Ahmed Elmadni's library (3.6 MB). Learning for knowledge." },
    category: "SOCPA",
    type: "PDF",
    free: true,
    lang: "AR",
    url: "https://archive.org/download/book_qa/%D9%85%D9%84%D8%AE%D8%B5%20%D9%85%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D8%A3%D9%86%D8%B8%D9%85%D8%A9%20%D8%A7%D9%84%D8%AA%D8%AC%D8%A7%D8%B1%D9%8A%D8%A9%20Socpa.pdf",
    publisher: "أحمد المدني",
  },
  {
    id: "ahmed-qa-summaries-archive",
    title: { ar: "ملخصات سؤال وجواب — نسخة أرشيف الإنترنت", en: "Q&A Summaries \u2014 Internet Archive Copy" },
    description: { ar: "نفس ملخصات سؤال وجواب (39 ملفًا) محفوظة على أرشيف الإنترنت للتحميل المباشر.", en: "The same Q&A summaries (39 files) preserved on the Internet Archive for direct download." },
    category: "الشهادات المهنية",
    type: "مرجع",
    free: true,
    lang: "AR",
    url: "https://archive.org/details/book_qa",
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
      ar: "المرجع الأكاديمي الأشهر للمحاسبة المتوسطة والمتقدمة — يُعتمد في CPA وCMA — السعر لدى الناشر",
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
      ar: "المرجع العالمي الأشهر في محاسبة التكاليف والإدارة — يُعتمد في CMA — السعر لدى الناشر",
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
      ar: "من أشهر كتب المحاسبة المالية الجامعية عالمياً — مثالي للأساسيات — السعر لدى الناشر",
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
      ar: "الدليل الرسمي للتحضير لاختبار CMA من Wiley — الجزءان الأول والثاني — السعر لدى الناشر",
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

  const dbBooks = usePublicLibraryItems("book");
  const books: Book[] = useMemo(
    () =>
      dbBooks
        ? dbBooks.map((b) => ({
            id: b.id,
            title: { ar: b.title_ar, en: b.title_en ?? b.title_ar },
            description: { ar: b.description_ar ?? "", en: b.description_en ?? b.description_ar ?? "" },
            category: b.category_slug,
            type: (b.tags?.[0] as Book["type"]) ?? "كتاب",
            free: b.is_free,
            lang: b.tags?.includes("EN") ? "EN" : "AR",
            url: b.url ?? "",
            publisher: b.provider ?? b.author ?? "",
          }))
        : BOOKS,
    [dbBooks],
  );
  const categories = useMemo(() => {
    const set = new Set<string>();
    books.forEach((b) => set.add(b.category));
    return ["all", ...Array.from(set)];
  }, [books]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((b) => {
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
  }, [books, query, cat, price]);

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
