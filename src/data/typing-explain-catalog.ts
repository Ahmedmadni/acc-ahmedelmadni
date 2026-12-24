import { IFRS_STANDARDS, standardPath } from "./ifrs-standards.ts";
import { IFRS_STANDARD_GUIDES } from "./ifrs-standard-guides.ts";
import { IFRS_STANDARD_REFERENCE_NOTES } from "./ifrs-standard-reference-notes.ts";
import {
  ias16RecognitionSheet,
  ias16SubsequentCostsSheet,
  ias16InitialMeasurementSheet,
} from "../components/library/dipifr-ias16-early.ts";
import { ias16CostModelSheet } from "../components/library/dipifr-ias16-cost-model.ts";
import { ias16RevaluationSheet } from "../components/library/dipifr-ias16-revaluation.ts";
import { ias16FinalSheets } from "../components/library/dipifr-ias16-final-sheets.ts";
import { ias16ExamLens } from "../components/library/dipifr-ias16-exam-lens.ts";
import { ias23CoreSheets } from "../components/library/dipifr-ias23-core-sheets.ts";
import {
  ias23EirSheet,
  ias23FxSheet,
  ias23ExcludedCostsSheet,
  ias23PostCapitalisationSheet,
} from "../components/library/dipifr-ias23-deep-dive.ts";
import {
  ias23TimingSheet,
  ias23SpecialCasesSheet,
  ias23DisclosureSheet,
  ias23CapstoneSheet,
} from "../components/library/dipifr-ias23-late.ts";
import { ias23ExamLens, ias23Working } from "../components/library/dipifr-ias23-exam-lens.ts";
import { CMA_PART1_BEGINNER_NOTES } from "./cma-part1-beginner-notes.ts";
import { CMA_PART2_BEGINNER_NOTES } from "./cma-part2-beginner-notes.ts";
import { CMA_TOPICS } from "./cma-topics.ts";
import type { Ias16StudySheet } from "../components/library/dipifr-ias16-sheet-schema.ts";

export type TypingExplainLanguage = "ar" | "en";
type Bi = Readonly<Record<TypingExplainLanguage, string>>;
export type ExplainCollection = "dipifr" | "ifrs" | "cma-1" | "cma-2";
export type ExplainParagraph = Readonly<{
  id: string;
  title: Bi;
  text: Bi;
  href: string;
  source:
    | "worksheet-why"
    | "worksheet-rule"
    | "working-explain"
    | "guide"
    | "reference-note"
    | "cma-original-idea";
  reference?: string;
}>;
export type ExplainTopic = Readonly<{
  id: string;
  collection: ExplainCollection;
  code: string;
  title: Bi;
  paragraphs: readonly ExplainParagraph[];
}>;
export const EXPLAIN_COLLECTIONS = [
  { id: "dipifr", title: { ar: "DipIFR — أوراق المعايير", en: "DipIFR — standard worksheets" } },
  { id: "ifrs", title: { ar: "مكتبة معايير IFRS / IAS", en: "IFRS / IAS standards library" } },
  {
    id: "cma-1",
    title: {
      ar: "CMA — الجزء الأول (شروح أصلية موجودة)",
      en: "CMA — Part 1 (existing original notes)",
    },
  },
  {
    id: "cma-2",
    title: {
      ar: "CMA — الجزء الثاني (شروح أصلية موجودة)",
      en: "CMA — Part 2 (existing original notes)",
    },
  },
] as const;
const pair = (ar: string, en: string): Bi => ({ ar, en });
const titled = (title: Bi, ar: string, en: string) =>
  pair(title.ar + " · " + ar, title.en + " · " + en);
const ias16 = [
  ias16RecognitionSheet,
  ias16SubsequentCostsSheet,
  ias16InitialMeasurementSheet,
  ias16CostModelSheet,
  ias16RevaluationSheet,
  ...ias16FinalSheets,
] as const;
const ias23 = [
  ias23CoreSheets[0],
  ias23ExcludedCostsSheet,
  ias23TimingSheet,
  ias23CoreSheets[1],
  ias23EirSheet,
  ias23FxSheet,
  ias23CoreSheets[2],
  ias23SpecialCasesSheet,
  ias23PostCapitalisationSheet,
  ias23DisclosureSheet,
  ias23CapstoneSheet,
] as const;

function worksheetParagraphs(code: string, sheets: readonly Ias16StudySheet[]): ExplainParagraph[] {
  return sheets.flatMap((sheet) => {
    const href = standardPath(code) + "#" + sheet.id;
    const lens = (code === "IAS 16" ? ias16ExamLens : ias23ExamLens)[sheet.id];
    const items: ExplainParagraph[] = [];
    if (lens)
      items.push({
        id: sheet.id + "-why",
        text: lens.why,
        title: titled(sheet.title, "لماذا؟", "Why?"),
        source: "worksheet-why",
        href,
      });
    if (code === "IAS 23") {
      (ias23Working[sheet.id] ?? []).forEach((working, index) => {
        items.push({
          id: sheet.id + "-explain-" + (index + 1),
          title: titled(sheet.title, "EXPLAIN " + (index + 1), "EXPLAIN " + (index + 1)),
          text: working.why,
          source: "working-explain",
          href,
          reference: sheet.cases[index]?.ref,
        });
      });
    }
    sheet.rules.forEach((rule, index) =>
      items.push({
        id: sheet.id + "-rule-" + (index + 1),
        title: titled(sheet.title, rule.title.ar, rule.title.en),
        text: rule.detail,
        source: "worksheet-rule",
        reference: rule.ref,
        href,
      }),
    );
    return items;
  });
}

/**
 * Use only the site's original public teaching prose. No official exam files,
 * imported question banks or locked mock-exam solutions are included. The
 * originating data is reused verbatim (not a second, drifting copy).
 */
const standardTopics: ExplainTopic[] = IFRS_STANDARDS.flatMap<ExplainTopic>((standard) => {
  const { code } = standard;
  const id = code.toLowerCase().replace(/\s+/g, "-");
  const title = pair(standard.titleAr, standard.titleEn);
  if (code === "IAS 16" || code === "IAS 23")
    return [
      {
        id,
        collection: "dipifr" as const,
        code,
        title,
        paragraphs: worksheetParagraphs(code, code === "IAS 16" ? ias16 : ias23),
      },
    ];
  const guide = IFRS_STANDARD_GUIDES[code];
  const reference = IFRS_STANDARD_REFERENCE_NOTES[code];
  const href = standardPath(code);
  const paragraphs: ExplainParagraph[] = [];
  if (guide) {
    paragraphs.push(
      {
        id: id + "-accounting",
        title: pair("المعالجة المحاسبية", "Accounting treatment"),
        text: guide.accounting,
        href,
        source: "guide",
      },
      {
        id: id + "-presentation",
        title: pair("العرض والإفصاح", "Presentation and disclosure"),
        text: guide.presentation,
        href,
        source: "guide",
      },
    );
  }
  reference?.keyRules.forEach((text, index) =>
    paragraphs.push({
      id: id + "-reference-" + (index + 1),
      title: pair("شرح القاعدة " + (index + 1), "Rule explanation " + (index + 1)),
      text,
      href,
      source: "reference-note",
    }),
  );
  return paragraphs.length ? [{ id, code, title, collection: "ifrs" as const, paragraphs }] : [];
})
  .map((topic) => {
    const seen = new Set<string>();
    return {
      ...topic,
      paragraphs: topic.paragraphs.filter(({ text }) => {
        const key = text.ar + "\n" + text.en;
        if (!text.ar.trim() || !text.en.trim() || seen.has(key)) return false;
        seen.add(key);
        return true;
      }),
    };
  })
  .sort((a, b) =>
    a.collection === b.collection
      ? a.code.localeCompare(b.code, "en", { numeric: true })
      : a.collection === "dipifr"
        ? -1
        : 1,
  );

// Reuse only the independently authored "idea" field, not any CMA question,
// third-party book, worked answer or question bank. No CMA content is changed.
const cmaTopics = new Map<string, ExplainTopic & { paragraphs: ExplainParagraph[] }>();
for (const topic of CMA_TOPICS) {
  const part = topic.part === "part-1" ? "cma-1" : "cma-2";
  const notes = part === "cma-1" ? CMA_PART1_BEGINNER_NOTES : CMA_PART2_BEGINNER_NOTES;
  const text = notes[topic.id]?.idea;
  if (!text?.ar.trim() || !text.en.trim()) continue;
  const unit = String(topic.studyUnit).replace(/^p2-/, "");
  const id = part + "-unit-" + unit;
  const group = cmaTopics.get(id) ?? {
    id,
    collection: part,
    code: "SU " + unit,
    title: pair("الوحدة " + unit, "Study unit " + unit),
    paragraphs: [],
  };
  if (group.paragraphs.some((item) => item.id === topic.id)) continue;
  group.paragraphs.push({
    id: topic.id,
    title: pair(topic.titleAr, topic.titleEn),
    text,
    href: "/library/cma",
    source: "cma-original-idea",
  });
  cmaTopics.set(id, group);
}
export const EXPLAIN_TOPICS: readonly ExplainTopic[] = [
  ...standardTopics,
  ...Array.from(cmaTopics.values()).sort(
    (a, b) =>
      a.collection.localeCompare(b.collection) ||
      a.code.localeCompare(b.code, "en", { numeric: true }),
  ),
];
export const EXPLAIN_COUNT = EXPLAIN_TOPICS.reduce(
  (sum, topic) => sum + topic.paragraphs.length,
  0,
);
