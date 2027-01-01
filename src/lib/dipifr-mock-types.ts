/** A paper contains questions only. Solutions are a separately loaded module. */
export type Bilingual = { ar: string; en: string };
export type MockQuestion = {
  id: string;
  number: number;
  title: string;
  standards: string[];
  sourceScan?: { label: string; reference: string; edition: "bpp-2024-25" | "bpp-2026-27" | "acca-2013-22"; entryId: string; };
  exhibits: {
    title: string;
    paragraphs?: string[];
    table?: { headers: string[]; rows: string[][] };
  }[];
  parts: { id: string; label: string; marks: number; requirement: string; enrichment?: Bilingual }[];
};
export type DipIfrMockPaper = {
  id: string;
  number: number;
  title: Bilingual;
  session: string;
  durationMinutes: number;
  questions: MockQuestion[];
};
export type MockQuestionSolution = {
  questionId: string;
  parts: {
    partId: string;
    show: Bilingual[];
    tables?: { title: Bilingual; headers: Bilingual[]; rows: Bilingual[][] }[];
    explain: Bilingual[];
    marking: { id: string; marks: number; text: Bilingual }[];
    traps: Bilingual[];
  }[];
  links: { standard: string; href: string; title: Bilingual }[];
};
