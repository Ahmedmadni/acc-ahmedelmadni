import type { DipIfrMockPaper, MockQuestion, MockQuestionSolution } from "./dipifr-mock-types";
import { canonicalStandard } from "./dipifr-mock-links.ts";

export type KitEntry = {
  id: string; number: number; title: string; group: string; standards: string[]; complete: boolean;
  printedPage: number; sourcePages: string[]; answerPages: string[]; marks?: number;
};
export type PracticeSlot = {
  id: string; title: string; label: string; standards: string[]; marks: number;
  paper?: DipIfrMockPaper; loadSolutions?: () => Promise<MockQuestionSolution[]>; missing?: string;
};
export function originalPracticeSlots(paper: DipIfrMockPaper, loadSolutions?: () => Promise<MockQuestionSolution[]>): PracticeSlot[] {
  return paper.questions.map(question => ({
    id: `${paper.id}-practice-${question.id}`, title: question.title,
    label: `النموذج ${paper.number} · سؤال ${question.number}`,
    standards: question.standards, marks: question.parts.reduce((n, part) => n + part.marks, 0),
    paper: { ...paper, id: `${paper.id}-practice-${question.id}`, questions: [question] }, loadSolutions,
  }));
}
export function sourcePracticeSlot(entry: KitEntry, config: { prefix: string; label: string; edition: NonNullable<MockQuestion["sourceScan"]>["edition"]; available: ReadonlySet<string> }): PracticeSlot {
  const id = `dipifr-${config.prefix}-${entry.id.toLowerCase()}`;
  const label = `${config.label} · ${entry.id}`;
  const marks = entry.marks ?? 25;
  if (!entry.complete) return { id, title: entry.title, label, standards: entry.standards, marks, missing: "صفحة السؤال ناقصة في الملف المرفق؛ غير متاح للتقديم." };
  if (!config.available.has(entry.id)) return { id, title: entry.title, label, standards: entry.standards, marks, missing: "لم تكتمل مطابقة نص السؤال بنص الإجابة من المصدر؛ لا يمكن بدء المحاولة بعد." };
  const question: MockQuestion = {
    id: "q1", number: entry.number, title: entry.title, standards: entry.standards,
    exhibits: [], parts: [{ id: "q1a", label: "Required", marks, requirement: "Answer the requirements exactly as printed in the source question." }],
    sourceScan: { label: config.label, reference: `صفحة المصدر ${entry.printedPage}`, edition: config.edition, entryId: entry.id },
  };
  const paper: DipIfrMockPaper = { id, number: entry.number, title: { ar: label, en: entry.title }, session: entry.group, durationMinutes: Math.round(marks * 1.95), questions: [question] };
  return { id, title: entry.title, label, standards: entry.standards, marks, paper };
}
export function practiceMatches(slot: PracticeSlot, standard: string): boolean {
  return standard === "all" || slot.standards.some(code => canonicalStandard(code) === canonicalStandard(standard));
}
export function practiceOptions(slots: PracticeSlot[]): string[] {
  return [...new Set(slots.flatMap(slot => slot.standards.map(canonicalStandard)))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
}

// Filtering never truncates the searchable catalogue; the view chooses how
// many results to render. User-facing titles, source IDs and standards are searchable.
export function practiceSearch(slots: readonly PracticeSlot[], query: string): PracticeSlot[] {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [...slots];
  return slots.filter(slot => {
    const searchable = [slot.id, slot.title, slot.label, ...slot.standards].join(" ").toLocaleLowerCase();
    return words.every(word => searchable.includes(word));
  });
}
export const PRACTICE_PAGE_SIZE = 24;
