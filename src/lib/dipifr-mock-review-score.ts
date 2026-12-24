import type { Attempt } from "./dipifr-mock-engine";
import type { Bilingual, DipIfrMockPaper, MockQuestionSolution } from "./dipifr-mock-types";
import { getStandardBySlug, standardSlug, standardPath } from "../data/ifrs-standards.ts";

type Mark = MockQuestionSolution["parts"][number]["marking"][number];
type Lesson = MockQuestionSolution["links"][number];
type Missed = { questionId: string; questionNumber: number; partId: string; markId: string; marks: number; text: Bilingual };
type StandardGroup = { standard: string; missed: number; points: Missed[]; links: Lesson[] };
type PaperMapping = Record<string, string | string[]>;

/**
 * Primary standard(s) assessed by each rubric criterion, manually audited
 * against the actual English marking wording. Mixed criteria are kept in one
 * combined group so no marks are double-counted.
 */
const maps: Record<number, PaperMapping> = {
  1: {
    q1a: ["IFRS 3","IFRS 3","IFRS 3","IFRS 3","IAS 36","IFRS 10","IAS 16","IFRS 10 / IAS 2","IFRS 10","IFRS 10","IAS 36 / IFRS 10","IFRS 10","IFRS 10","IAS 16","IFRS 3 / IFRS 10","IAS 2 / IFRS 10","IFRS 10","IFRS 18","IFRS 10","IFRS 10","IFRS 18","IFRS 10","IFRS 18"],
    q2a:"IFRS 15",q2b:"IAS 37",q2c:"IESBA Code",q3a:"IFRS 16",q3b:"IFRS 16",q3c:"IFRS 16",q3d:["IFRS 16","IFRS 18","IFRS 16"],
    q4a:"IAS 12",q4b:"IFRS 5",q4c:["IAS 10","IAS 10","IFRS 9","IFRS 9","IAS 10","IAS 10","IAS 10"],
  },
  2: {
    q1a:["IFRS 10","IFRS 10","IFRS 10","IAS 16","IFRS 10","IAS 2 / IFRS 10","IFRS 10","IFRS 10","IAS 28","IFRS 10","IFRS 18","IFRS 18","IFRS 10"],
    q2a:"IFRS 2",q2b:"IAS 38",q2c:"IESBA Code",q3a:["IAS 21","IAS 21","IAS 21","IAS 16","IAS 21"],q3b:"IAS 21",q3c:"IAS 21",
    q4a:"IFRS 8",q4b:"IFRS 13",q4c:["IAS 40","IAS 40","IAS 40","IAS 16","IAS 40"],
  },
  3: {
    q1a:["IFRS 3 / IFRS 10","IFRS 3","IFRS 3 / IAS 12","IFRS 3","IAS 16 / IAS 12","IFRS 10","IFRS 3","IFRS 10","IFRS 10 / IFRS 18"],
    q2a:"IAS 19",q2b:"IFRS 15",q2c:"IESBA Code",q3a:"IAS 37",q3b:"IAS 37",q3c:"IAS 37",q3d:"IAS 37",
    q4a:["IFRS 11","IFRS 11","IFRS 11","IAS 28"],q4b:"IAS 33",q4c:"IFRS 18",
  },
  4: {
    q1a:["IFRS 10","IFRS 10 / IAS 36","IFRS 10 / IAS 36","IFRS 10 / IFRS 9","IFRS 10","IFRS 10 / IFRS 18","IFRS 18","IFRS 10"],
    q2a:"IFRS 9",q2b:"IAS 16",q2c:"IESBA Code",q3a:"IAS 12",q3b:"IAS 12",q3c:"IAS 12",
    q4a:"IAS 7",q4b:"IAS 24",q4c:"IAS 20",
  },
  5: {
    q1a:["IFRS 3 / IAS 21","IFRS 3","IAS 21","IAS 16 / IAS 21","IAS 21","IFRS 10","IAS 21","IAS 21","IFRS 10","IFRS 10 / IAS 21","IFRS 10 / IAS 16","IAS 21","IAS 21","IFRS 18 / IFRS 10"],
    q2a:["IFRS 15 / IFRS 16","IFRS 16","IFRS 16","IFRS 16","IFRS 16","IFRS 16"],q2b:"IAS 23",q2c:"IESBA Code",
    q3a:"IAS 32 / IFRS 9",q3b:"IFRS 9",q3c:["IFRS 9","IFRS 9","IFRS 9","IFRS 7"],
    q4a:"IAS 36",q4b:"IAS 38",q4c:["IAS 41","IAS 41","IAS 2 / IAS 41","IAS 16 / IAS 41 / IAS 2"],
  },
  6: {
    q1a:["IFRS 3","IFRS 3","IFRS 3","IFRS 3","IFRS 3 / IAS 2","IFRS 3 / IFRS 10","IFRS 3 / IFRS 10","IFRS 3 / IFRS 10","IFRS 3 / IFRS 10","IFRS 10 / IAS 16","IFRS 10 / IAS 2","IFRS 10","IFRS 10","IFRS 10","IFRS 3 / IAS 37","IFRS 10"],
    q2a:"IAS 8",q2b:"IAS 2",q2c:"IESBA Code",q3a:"IFRS 6",q3b:"IFRS 6 / IAS 36",q3c:"IFRS 6 / IAS 16 / IAS 38",
    q4a:"IFRS 19",q4b:"IFRS for SMEs",q4c:"IFRS S1 / IFRS S2",
  },
  9: {
    q1a:["IFRS 3","IFRS 10","IFRS 10","IAS 16 / IFRS 18","IFRS 5","IFRS 10","IAS 16 / IFRS 10","IFRS 10"],
    q2a:"IFRS 15",q2b:"IAS 20",q2c:"IESBA Code",q3a:"IAS 19",q3b:"IAS 19",q3c:"IAS 19",
    q4a:"IFRS 8",q4b:"IAS 38 / IAS 36",q4c:"Conceptual Framework",
  },
  7: {
    q1a:["IFRS 3","IAS 16","IFRS 10","IFRS 10","IFRS 10","IFRS 10 / IAS 32","IFRS 10","IFRS 10","IAS 32 / IFRS 10","IFRS 10","IFRS 18"],
    q2a:"IAS 16 / IAS 37",q2b:"IAS 19",q2c:"IESBA Code",q3a:"IFRS 16",q3b:"IFRS 16 / IFRS 9",q3c:"IFRS 16 / IAS 16",
    q4a:"IAS 33",q4b:"IAS 24",q4c:"IFRS 12 / IFRS 10",
  },
  8: {
    q1a:["IFRS 3","IFRS 3 / IFRS 9","IFRS 3","IFRS 3","IAS 38 / IFRS 10","IFRS 10 / IFRS 9","IFRS 10","IFRS 10","IFRS 10 / IFRS 18"],
    q2a:"IFRS 2",q2b:"IAS 40 / IAS 16",q2c:"IESBA Code",q3a:"IAS 36 / IAS 16",q3b:"IAS 36 / IAS 38",q4a:"IFRS 13",q4b:"IAS 10",q4c:"IAS 27 / IAS 28 / IFRS 10",
  },
  10: {
    q1a:["IFRS 10","IFRS 3 / IAS 37","IFRS 3","IFRS 10","IFRS 11 / IAS 28","IFRS 10 / IAS 28","IFRS 10","IFRS 10"],
    q2a:"IFRS 9",q2b:"IAS 41 / IAS 16 / IAS 2 / IAS 20",q2c:"IESBA Code",q3a:"IFRS 15",q3b:"IFRS 15",q3c:"IFRS 15",
    q4a:"IFRS 18 / IAS 16 / IFRS 9",q4b:"IAS 23",q4c:"IAS 21",
  },
  11: {
    q1a:["IFRS 3","IFRS 3","IFRS 3","IFRS 10 / IAS 2","IFRS 10 / IAS 2","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IAS 16 / IAS 37","IFRS 10 / IAS 2","IAS 37","IFRS 10","IFRS 10","IFRS 10 / IFRS 18"],
    q2a:"IFRS 15",q2b:"IAS 16",q2c:"IESBA Code",q3a:"IFRS 9",q3b:"IFRS 9",q3c:"IFRS 9",
    q4a:"IAS 20",q4b:"IFRS 8",q4c:"IAS 10 / IAS 2",
  },
  12: {
    q1a:["IFRS 10","IFRS 10","IFRS 3 / IAS 38","IFRS 10","IFRS 10","IAS 28","IFRS 10 / IFRS 18","IFRS 10 / IFRS 18","IFRS 18","IFRS 18","IFRS 10"],
    q2a:"IAS 12",q2b:"IFRS 2",q2c:"IESBA Code",q3a:"IFRS 3 / IFRS 10 / IAS 38",q3b:"IFRS 3 / IAS 38",q3c:"IFRS 3 / IAS 16",
    q4a:"IFRS 13",q4b:"IAS 24",q4c:"IAS 8 / IAS 37",
  },
  13: {
    q1a:["IFRS 3", "IFRS 3", "IAS 16", "IFRS 10", "IAS 36", "IAS 36", "IAS 36", "IAS 28", "IAS 28", "IAS 28", "IAS 28 / IAS 36", "IFRS 10", "IFRS 10", "IFRS 10 / IAS 28 / IAS 36", "IFRS 10", "IFRS 10 / IAS 36", "IFRS 18", "IFRS 18", "IFRS 18", "IFRS 10 / IFRS 18"],
    q2a:"IFRS 16",q2b:"IAS 37 / IAS 36",q2c:"IESBA Code",q3a:"IAS 38 / IAS 36",q3b:"IAS 38 / IFRS 3 / IAS 36",
    q4a:"IFRS 11 / IAS 28",q4b:"IAS 33",q4c:"IAS 36",
  },
  14: {
    q1a:["IFRS 3", "IFRS 3", "IFRS 3", "IFRS 10", "IFRS 10", "IAS 12 / IAS 16", "IFRS 10 / IAS 16", "IFRS 9", "IAS 32", "IAS 32", "IAS 32", "IAS 32", "IFRS 10", "IFRS 10", "IFRS 10", "IFRS 18 / IFRS 10", "IFRS 18", "IFRS 18", "IFRS 10", "IFRS 18"],
    q2a:"IFRS 15",q2b:"IAS 23",q2c:"IESBA Code",q3a:"IAS 40 / IAS 16",q3b:"IAS 40 / IAS 16",q3c:"IAS 40 / IFRS 16",q3d:"IAS 40",
    q4a:"IAS 2",q4b:"IFRS 5 / IAS 2",q4c:"IAS 21",
  },
  15: {
    q1a:["IFRS 3", "IFRS 3", "IFRS 3", "IFRS 3", "IFRS 3", "IFRS 3", "IAS 16", "IFRS 10", "IFRS 10", "IFRS 10", "IFRS 10 / IFRS 3", "IFRS 11", "IFRS 11", "IFRS 11", "IFRS 11", "IFRS 10", "IFRS 10", "IFRS 18", "IFRS 18", "IFRS 18", "IFRS 10 / IFRS 18"],
    q2a:"IAS 19",q2b:"IFRS 9",q2c:"IESBA Code",q3a:"IFRS 18",q3b:"IFRS 18",q3c:"IFRS 18",
    q4a:"IFRS 6 / IAS 8 / IAS 36",q4b:"IAS 27 / IAS 36",q4c:"IFRS S1 / IFRS S2",
  },
  16: {
    q1a:["IFRS 3", "IFRS 3", "IFRS 3 / IFRS 9", "IFRS 3 / IFRS 9", "IFRS 3", "IFRS 3 / IAS 2", "IFRS 3 / IAS 12", "IFRS 3", "IFRS 3", "IFRS 3", "IFRS 3 / IAS 2", "IAS 12", "IFRS 10", "IFRS 10", "IFRS 10", "IFRS 10", "IFRS 10 / IAS 2", "IFRS 10", "IFRS 10", "IFRS 10", "IFRS 10 / IAS 2", "IFRS 10", "IFRS 10 / IAS 12", "IFRS 10 / IFRS 18"],
    q2a:["IFRS 15","IFRS 15","IFRS 15","IFRS 15","IFRS 15","IFRS 15","IFRS 15","IFRS 15","IAS 37 / IFRS 15"],q2b:"IAS 2",q2c:"IESBA Code",
    q3a:["IAS 23","IAS 23","IAS 23","IAS 23","IAS 23","IAS 23 / IAS 16","IAS 16","IAS 16"],q3b:"IAS 23",q3c:"IAS 23",
    q4a:"IFRS 19",q4b:"IAS 24",q4c:["IFRS 5","IFRS 5","IFRS 5","IFRS 5 / IAS 16","IFRS 5","IAS 16","IAS 16","IFRS 5 / IAS 16","IFRS 5"],
  },
  17: {
    q1a:["IFRS 10", "IFRS 10", "IFRS 10", "IFRS 10", "IFRS 10", "IFRS 10", "IAS 2 / IFRS 3", "IAS 16", "IFRS 10 / IFRS 3", "IFRS 10", "IFRS 10", "IFRS 10 / IAS 23", "IAS 23", "IAS 23", "IAS 23 / IAS 16", "IFRS 10", "IAS 2 / IFRS 10", "IFRS 10 / IAS 16", "IFRS 18", "IFRS 18", "IAS 23 / IFRS 18", "IFRS 18", "IFRS 10 / IFRS 18", "IFRS 18", "IFRS 10"],
    q2a:"IAS 12",q2b:"IFRS 2",q2c:"IESBA Code",q3a:"IFRS 16",q3b:"IFRS 16",q3c:"IFRS 16",
    q4a:["IAS 20 / IFRS 9","IFRS 9","IAS 20","IAS 20 / IFRS 9","IFRS 9","IAS 16","IAS 20","IAS 20 / IFRS 9 / IAS 16","IAS 20 / IFRS 9"],q4b:"IAS 33",q4c:"IFRS 13",
  },
  18: {
    q1a:["IFRS 3","IFRS 3","IFRS 3","IFRS 3","IFRS 3","IAS 16","IFRS 10","IFRS 10","IFRS 10","IAS 28","IAS 28","IAS 28 / IAS 16","IAS 28","IAS 28","IAS 28","IAS 28","IFRS 10","IFRS 10","IFRS 10 / IAS 2","IFRS 10","IFRS 10","IAS 16","IFRS 10","IFRS 18 / IFRS 10"],
    q2a:["IFRS 9","IFRS 9","IFRS 9 / IFRS 18","IFRS 9","IFRS 9","IFRS 9"],q2b:["IAS 21","IAS 21","IAS 21","IAS 21","IAS 21 / IAS 40","IAS 21 / IAS 40","IAS 21 / IAS 40"],q2c:"IESBA Code",
    q3a:"IFRS 2",q3b:"IFRS 2",q3c:"IFRS 2",
    q4a:["IAS 16","IAS 16 / IAS 8","IAS 16","IAS 16"],q4b:"IAS 37",q4c:"IFRS S1 / IFRS S2",
  },

  19: {
    q1a:["IAS 16", "IFRS 10", "IFRS 10", "IFRS 3 / IAS 16", "IAS 12", "IFRS 10", "IFRS 5", "IFRS 5", "IFRS 5", "IFRS 10 / IFRS 5", "IFRS 10 / IFRS 3", "IFRS 5 / IFRS 18", "IFRS 18", "IFRS 18", "IFRS 18", "IAS 12 / IFRS 5", "IFRS 18 / IFRS 5", "IFRS 10", "IFRS 10", "IFRS 9", "IAS 12 / IAS 16", "IFRS 9 / IAS 16 / IFRS 18", "IFRS 10", "IFRS 18", "IFRS 10"],
    q2a:"IAS 38",q2b:"IFRS 15",q2c:["IESBA Code","IESBA Code","IAS 24","IESBA Code","IESBA Code"],
    q3a:"IAS 33",q3b:"IAS 33",q3c:"IAS 33",
    q4a:"IAS 36",q4b:"IFRS 8",q4c:"IFRS for SMEs / IAS 23",
  },
  20: {
    q1a:["IFRS 10", "IFRS 3", "IFRS 3", "IFRS 3", "IFRS 3 / IAS 16", "IFRS 3 / IAS 38", "IFRS 3 / IAS 37", "IFRS 3", "IFRS 3", "IFRS 3", "IFRS 3", "IAS 16", "IAS 38", "IFRS 3 / IAS 37", "IFRS 3", "IFRS 10", "IFRS 10", "IFRS 10", "IFRS 10 / IAS 2", "IFRS 10", "IFRS 10", "IFRS 10", "IFRS 10 / IAS 16 / IAS 38", "IFRS 10 / IAS 2", "IFRS 10"],
    q2a:"IFRS 9",q2b:["IAS 41","IAS 41","IAS 41","IAS 41 / IAS 2","IAS 2","IAS 2","IAS 41 / IAS 2","IAS 41"],q2c:"IESBA Code",
    q3a:"IFRS 15",q3b:"IFRS 15",q3c:"IFRS 15",
    q4a:"IFRS 13",q4b:"IAS 8 / IAS 16",q4c:["IFRS 18","IFRS 18","IFRS 9 / IAS 16","IFRS 9","IFRS 18","IFRS 18"],
  },
  21: {
    q1a: ["IFRS 10","IFRS 3","IFRS 3","IFRS 3","IAS 16","IAS 16","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IAS 16","IAS 16","IAS 16","IAS 16","IFRS 9 / IFRS 10","IFRS 10","IFRS 10","IAS 16 / IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10"],
    q2a: "IFRS 15",
    q2b: "IAS 19",
    q2c: "IESBA Code",
    q3a: "IFRS 9",
    q3b: "IFRS 9",
    q3c: "IFRS 9",
    q4a: ["IFRS 11","IFRS 11 / IAS 28","IFRS 12","IFRS 12","IFRS 12","IFRS 12","IFRS 12 / IAS 28","IFRS 12"],
    q4b: "IAS 10",
    q4c: "IAS 24",
  },
  22: {
    q1a: ["IFRS 10","IFRS 10","IFRS 10","IFRS 10 / IAS 2","IFRS 10 / IAS 2","IFRS 10 / IAS 16","IFRS 10 / IAS 2","IFRS 18","IFRS 10","IFRS 18","IFRS 18","IFRS 18","IFRS 10","IFRS 18","IFRS 18","IFRS 10","IFRS 10"],
    q2a: "IFRS 16",
    q2b: "IAS 20",
    q2c: "IESBA Code",
    q3a: ["IAS 16","IAS 16","IAS 16 / IAS 37","IAS 16","IAS 16","IAS 16 / IAS 2","IAS 16","IAS 16","IAS 16","IAS 16"],
    q3b: "IAS 16",
    q3c: ["IAS 16 / IAS 37","IAS 16","IAS 16","IAS 16","IAS 37","IAS 16 / IAS 37"],
    q4a: "IFRS 19",
    q4b: "IAS 21",
    q4c: "IFRS 13",
  },
  23: {
    q1a: ["IFRS 10","IFRS 16","IFRS 16","IFRS 16","IFRS 16","IFRS 16","IFRS 16","IFRS 3 / IAS 2","IFRS 3 / IAS 12","IFRS 3","IFRS 3 / IFRS 10","IFRS 3","IAS 36 / IFRS 3","IAS 2 / IFRS 10","IAS 12","IFRS 10","IAS 12 / IAS 16","IAS 16 / IFRS 10","IFRS 10","IFRS 10","IAS 16 / IFRS 16","IFRS 10","IFRS 10 / IAS 2","IFRS 10 / IFRS 18","IFRS 10 / IFRS 18"],
    q2a: ["IAS 36","IAS 37","IAS 37","IAS 37","IAS 37","IAS 37","IAS 37","IAS 37"],
    q2b: "IFRS 2",
    q2c: "IESBA Code",
    q3a: ["IAS 16 / IAS 41","IAS 16","IAS 16","IAS 16","IAS 16","IAS 20","IAS 20"],
    q3b: ["IFRS 13 / IAS 41","IAS 41","IAS 41","IAS 41","IAS 2","IAS 2","IAS 2","IAS 2","IAS 41 / IAS 2"],
    q3c: ["IAS 41","IAS 41","IAS 41","IAS 41 / IAS 20"],
    q4a: ["IFRS 18","IAS 8","IAS 8 / IFRS 18","IFRS 18","IFRS 18","IFRS 18","IFRS 18"],
    q4b: "IFRS 8",
    q4c: "IFRS S1 / IFRS S2",
  },
  24: {
    q1a: ["IFRS 18","IAS 8 / IAS 12","IAS 8 / IFRS 10","IAS 8 / IFRS 18","IFRS 10","IFRS 10 / IAS 16","IFRS 10 / IAS 16","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IAS 16","IAS 16 / IFRS 10","IAS 16","IFRS 9","IFRS 18 / IFRS 10","IFRS 9","IAS 16 / IFRS 10","IAS 32","IFRS 18","IFRS 10","IAS 32","IAS 16 / IFRS 9 / IFRS 18","IFRS 18 / IFRS 10","IFRS 18"],
    q2a: "IFRS 9",
    q2b: ["IAS 12","IAS 12","IAS 12 / IAS 40","IAS 12","IAS 12 / IAS 40"],
    q2c: "IESBA Code",
    q3a: "IFRS 15",
    q3b: "IFRS 15",
    q3c: ["IAS 36","IAS 37","IAS 37","IAS 37 / IAS 36 / IFRS 15"],
    q4a: ["IAS 27","IAS 27","IAS 36","IFRS 10"],
    q4b: ["IAS 36","IAS 36","IAS 36 / IAS 16","IAS 16 / IAS 36"],
    q4c: ["IFRS 5 / IAS 2","IAS 2 / IFRS 5","IFRS 5 / IAS 36","IFRS 5 / IAS 36","IFRS 5"],
  },
  25: {
    q1a: ["IFRS 10","IFRS 5","IFRS 3","IFRS 10","IAS 16","IAS 16","IFRS 10","IFRS 10 / IAS 16","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IAS 2 / IFRS 10","IFRS 10","IFRS 10 / IAS 2","IFRS 10","IFRS 10 / IFRS 18","IFRS 10","IFRS 10","IFRS 18","IFRS 10 / IFRS 18","IFRS 18","IFRS 18","IFRS 10 / IFRS 18"],
    q2a: ["IAS 23","IAS 23","IAS 21","IAS 21","IAS 23","IAS 23 / IAS 21","IAS 23","IAS 23 / IAS 21","IAS 23","IAS 23 / IAS 16"],
    q2b: ["IAS 40","IAS 40","IAS 40","IAS 40","IAS 40","IAS 40 / IAS 2","IAS 2","IAS 2","IAS 40 / IAS 2","IAS 40"],
    q2c: "IESBA Code",
    q3a: "IAS 19",
    q3b: "IAS 19",
    q3c: "IAS 19",
    q4a: "IAS 32",
    q4b: ["IFRS 6","IFRS 6","IFRS 6","IFRS 6 / IFRS 8","IFRS 6","IAS 36","IAS 36","IFRS 6 / IAS 36"],
    q4c: "IAS 2",
  },

  26: {
    q1a: ["IFRS 10","IFRS 3","IFRS 3 / IAS 16","IFRS 3 / IAS 38","IFRS 3 / IAS 37","IFRS 3","IFRS 3 / IFRS 10","IAS 16","IAS 38","IAS 37 / IFRS 10","IFRS 10","IFRS 10","IFRS 15 / IFRS 10","IFRS 10","IFRS 10","IAS 16 / IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10"],
    q2a: "IAS 38",
    q2b: ["IFRS 16","IFRS 16","IFRS 16","IFRS 16 / IAS 37","IFRS 16","IFRS 16","IFRS 16","IFRS 16","IAS 37","IFRS 16"],
    q2c: "IESBA Code",
    q3a: "IFRS 5 / IAS 16",
    q3b: ["IAS 2 / IFRS 9","IFRS 5","IFRS 5 / IAS 36","IFRS 5","IFRS 5","IFRS 5 / IAS 36","IFRS 5","IFRS 5","IFRS 5","IFRS 5"],
    q3c: "IFRS 5",
    q4a: "IFRS 13",
    q4b: ["IAS 10","IAS 19","IAS 10","IAS 19","IAS 19","IAS 10","IAS 12","IAS 12","IAS 10"],
    q4c: ["IFRS for SMEs","IFRS for SMEs","IFRS for SMEs","IFRS for SMEs","IFRS for SMEs","IFRS for SMEs","IFRS 19","IFRS 19"],
  },
  27: {
    q1a: ["IFRS 10","IFRS 10 / IFRS 18","IFRS 10","IAS 2 / IFRS 10","IAS 16 / IFRS 10","IFRS 18","IFRS 18","IFRS 18","IFRS 18","IFRS 10 / IAS 28","IAS 28 / IFRS 18","IAS 37 / IFRS 18","IFRS 18","IFRS 10","IAS 28 / IFRS 18","IFRS 10 / IFRS 18"],
    q2a: "IAS 33",
    q2b: "IAS 12",
    q2c: "IESBA Code",
    q3a: "IFRS 2",
    q3b: "IFRS 2",
    q3c: "IFRS 2",
    q4a: "IAS 24",
    q4b: "IFRS 8",
    q4c: "IAS 20",
  },
  28: {
    q1a: ["IFRS 3","IFRS 3","IFRS 3 / IFRS 16","IFRS 3","IFRS 3 / IFRS 10","IFRS 3","IFRS 16","IAS 36","IAS 36","IAS 36","IAS 36","IAS 36 / IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 11","IFRS 11","IFRS 11","IFRS 11","IFRS 11","IFRS 10","IFRS 10","IFRS 10","IFRS 10 / IFRS 11","IFRS 10 / IFRS 11"],
    q2a: ["IAS 41","IAS 41","IAS 41","IAS 41","IAS 41","IAS 41","IAS 41 / IAS 2","IAS 2","IAS 2","IAS 2"],
    q2b: "IFRS 9",
    q2c: "IESBA Code",
    q3a: "IAS 23",
    q3b: "IAS 23",
    q3c: ["IAS 23","IAS 23","IAS 23 / IAS 2","IAS 23","IAS 23","IAS 23","IAS 16 / IAS 23"],
    q4a: "IAS 37",
    q4b: "IFRS 18",
    q4c: ["IAS 8","IAS 8","IAS 8 / Conceptual Framework","IAS 8","IAS 8","IAS 8","IAS 8","IAS 8"],
  },
  29: {
    q1a: ["IFRS 10","IFRS 10","IAS 38 / IFRS 3","IAS 38 / IFRS 10","IFRS 3","IFRS 3","IFRS 10","IFRS 9","IFRS 9 / IFRS 10","IFRS 10","IAS 36","IAS 36 / IFRS 10","IFRS 10","IFRS 10 / IFRS 18","IFRS 18","IFRS 18","IFRS 18","IFRS 18","IFRS 18","IFRS 18","IFRS 18","IFRS 10","IFRS 10","IFRS 10","IFRS 10 / IFRS 18"],
    q2a: "IFRS 15",
    q2b: ["IAS 21","IAS 16","IAS 21","IAS 21","IAS 21","IAS 21","IAS 21 / IAS 16","IAS 16","IAS 16","IAS 21 / IAS 16"],
    q2c: "IESBA Code",
    q3a: "IFRS 16",
    q3b: "IFRS 16",
    q3c: "IFRS 16",
    q4a: "IAS 36",
    q4b: "IAS 2",
    q4c: ["IFRS 11","IFRS 11","IFRS 11","IFRS 11","IFRS 11","IFRS 11","IFRS 11","IFRS 11","IAS 28"],
  },
  30: {
    q1a: ["IFRS 3","IFRS 3","IFRS 3 / IAS 16","IFRS 3","IFRS 3","IAS 32","IAS 32","IFRS 3","IFRS 10","IFRS 3","IFRS 3","IFRS 3","IAS 38 / IFRS 3","IAS 16","IAS 2 / IFRS 10","IAS 2 / IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10","IFRS 10"],
    q2a: "IAS 16",
    q2b: "IAS 19",
    q2c: "IESBA Code",
    q3a: ["IFRS 9","IFRS 9","IFRS 9","IFRS 9","IFRS 9","IFRS 9","IAS 21","IFRS 9 / IAS 16","IAS 16","IAS 16"],
    q3b: "IFRS 9",
    q3c: "IFRS 9",
    q4a: ["IAS 37 / Conceptual Framework","IAS 37","IAS 37","IAS 37","IAS 37","Conceptual Framework / IAS 8","IAS 8","IAS 8"],
    q4b: ["IAS 28","IAS 28 / IFRS 9","IFRS 9","IAS 28","IAS 28","IAS 28","IAS 28","IAS 28","IAS 28"],
    q4c: "IFRS S1 / IFRS S2",
  },

};

export function criterionStandard(paper: DipIfrMockPaper, questionId: string, partId: string, index: number): string {
  const mapping = maps[paper.number]?.[partId];
  if (typeof mapping === "string") return mapping;
  if (mapping?.[index]) return mapping[index];
  // Future papers can still be reviewed honestly as a combined criterion,
  // rather than falsely assigning a mark to an arbitrary single standard.
  return paper.questions.find(q => q.id === questionId)?.standards.join(" / ") || "الموضوع المشترك";
}

export function hasCompleteCriterionMapping(paper: DipIfrMockPaper, solutions: MockQuestionSolution[]): boolean {
  const mapping=maps[paper.number];
  return !!mapping && solutions.every(q=>q.parts.every(p=>typeof mapping[p.partId]==="string" || (Array.isArray(mapping[p.partId]) && mapping[p.partId].length===p.marking.length)));
}

function lessonsFor(standard: string, solution: MockQuestionSolution): Lesson[] {
  const tokens=standard.split(" / ");
  const matching:Lesson[]=[];
  for(const token of tokens){
    const provided=solution.links.filter(link=>link.standard===token || (token==="IESBA Code" && link.standard==="Ethics"));
    if(provided.length){matching.push(...provided);continue;}
    if(token==="IESBA Code"){
      matching.push({standard:token,href:"https://www.ethicsboard.org/iesba-code",title:{ar:"مدونة الأخلاقيات المهنية",en:"International Code of Ethics"}});
      continue;
    }
    const topic=getStandardBySlug(standardSlug(token));
    if(topic){matching.push({standard:token,href:standardPath(topic.code),title:{ar:topic.titleAr,en:topic.titleEn}});continue;}
    matching.push({standard:token,href:"/library/standards",title:{ar:"دروس المعايير",en:"Standards library"}});
  }
  return matching.filter((item,i)=>matching.findIndex(l=>l.href===item.href)===i);
}

export function isMarkEarned(attempt: Attempt, questionId: string, mark: Mark): boolean {
  return attempt.answers[questionId]?.reviewed.includes(mark.id) ?? false;
}

export function makeReviewReport(paper: DipIfrMockPaper, attempt: Attempt, solutions: MockQuestionSolution[]) {
  const groups=new Map<string, StandardGroup>();
  const questions: {questionId:string; number:number; earned:number; possible:number}[]=[];
  if(attempt.status!=="submitted")return {questions,earned:0,possible:0,percentage:0,passed:null,missed:[] as StandardGroup[]};
  for(const q of paper.questions.filter(q=>attempt.questionIds.includes(q.id))){
    const solution=solutions.find(s=>s.questionId===q.id);
    if(!solution)continue;
    let possible=0, earned=0;
    for(const part of solution.parts){
      for(const [index,mark] of part.marking.entries()){
        possible+=mark.marks;
        if(isMarkEarned(attempt,q.id,mark)){earned+=mark.marks;continue;}
        const standard=criterionStandard(paper,q.id,part.partId,index);
        let group=groups.get(standard);
        if(!group){group={standard,missed:0,points:[],links:[]};groups.set(standard,group);}
        group.missed+=mark.marks;group.points.push({questionId:q.id,questionNumber:q.number,partId:part.partId,markId:mark.id,marks:mark.marks,text:mark.text});
        for(const lesson of lessonsFor(standard,solution))if(!group.links.some(l=>l.href===lesson.href))group.links.push(lesson);
      }
    }
    questions.push({questionId:q.id,number:q.number,earned,possible});
  }
  const earned=questions.reduce((n,q)=>n+q.earned,0),possible=questions.reduce((n,q)=>n+q.possible,0);
  return {questions,earned,possible,percentage:possible?Math.round(earned/possible*1000)/10:0,passed:possible===100?earned>=50:null,missed:[...groups.values()].sort((a,b)=>b.missed-a.missed)};
}
