import { mapGleimVolume1 } from "@/data/cma-gleim-vol1-mapper";
import { mapGleimVolume2 } from "@/data/cma-gleim-vol2-mapper";
import type { GleimRawRecord } from "@/data/cma-gleim-source.shared";
import { CMA_PRE_SOURCE_QUESTIONS } from "@/data/cma-question-bank-supplemental-inline";
import { CMA_POST_SOURCE_QUESTIONS, type CmaLocalQuestion } from "@/data/cma-question-bank-supplemental";
import { CMA_TOPICS, type CmaPart, type CmaStudyUnit } from "@/data/cma-topics";

type UnitModule = { default: readonly GleimRawRecord[] };
const unitImports: Record<number, () => Promise<UnitModule>> = {
  1: () => import("@/data/cma-gleim-2025-vol1-unit-1.json"),
  2: () => import("@/data/cma-gleim-2025-vol1-unit-2.json"),
  3: () => import("@/data/cma-gleim-2025-vol1-unit-3.json"),
  4: () => import("@/data/cma-gleim-2025-vol1-unit-4.json"),
  5: () => import("@/data/cma-gleim-2025-vol1-unit-5.json"),
  6: () => import("@/data/cma-gleim-2025-vol1-unit-6.json"),
  7: () => import("@/data/cma-gleim-2025-vol1-unit-7.json"),
  8: () => import("@/data/cma-gleim-2025-vol1-unit-8.json"),
  9: () => import("@/data/cma-gleim-2025-vol1-unit-9.json"),
  10: () => import("@/data/cma-gleim-2025-vol1-unit-10.json"),
  11: () => import("@/data/cma-gleim-2025-vol2-unit-11.json"),
  12: () => import("@/data/cma-gleim-2025-vol2-unit-12.json"),
  13: () => import("@/data/cma-gleim-2025-vol2-unit-13.json"),
  14: () => import("@/data/cma-gleim-2025-vol2-unit-14.json"),
  15: () => import("@/data/cma-gleim-2025-vol2-unit-15.json"),
  16: () => import("@/data/cma-gleim-2025-vol2-unit-16.json"),
  17: () => import("@/data/cma-gleim-2025-vol2-unit-17.json"),
  18: () => import("@/data/cma-gleim-2025-vol2-unit-18.json"),
  19: () => import("@/data/cma-gleim-2025-vol2-unit-19.json"),
  20: () => import("@/data/cma-gleim-2025-vol2-unit-20.json"),
};
const cache = new Map<number, Promise<readonly CmaLocalQuestion[]>>();
const topicPart = new Map(CMA_TOPICS.map(topic => [topic.id, topic.part]));
const belongsToPart = (part: CmaPart) => (question: CmaLocalQuestion) => topicPart.get(question.topicId) === part;

export function loadGleimUnit(unit: number): Promise<readonly CmaLocalQuestion[]> {
  if (!Number.isInteger(unit) || unit < 1 || unit > 20) return Promise.reject(new Error("Unknown Gleim study unit"));
  const cached = cache.get(unit);
  if (cached) return cached;
  const pending = unitImports[unit]().then(module => {
    const records = module.default;
    if (!Array.isArray(records) || records.some(item => item.unit !== unit)) throw Error("Mismatched study-unit source");
    return unit <= 10 ? mapGleimVolume1(records) : mapGleimVolume2(records);
  }).catch(error => {
    cache.delete(unit);
    throw error;
  });
  cache.set(unit, pending);
  return pending;
}

/** Load only the supplemental group that contains this lesson's unit. */
async function loadUnitSupplemental(unit: CmaStudyUnit): Promise<readonly CmaLocalQuestion[]> {
  const groups: (readonly CmaLocalQuestion[])[] = [];
  if (typeof unit === "number") {
    if (unit <= 2) groups.push((await import("@/data/cma-questions-units-1-2")).CMA_MORE_QUESTIONS_1_2);
    else if (unit <= 4) groups.push((await import("@/data/cma-questions-units-3-4")).CMA_MORE_QUESTIONS_3_4);
    else if (unit <= 6) groups.push((await import("@/data/cma-questions-units-5-6")).CMA_MORE_QUESTIONS_5_6);
    else if (unit === 7) groups.push((await import("@/data/cma-questions-unit-7")).CMA_QUESTIONS_UNIT_7);
    else if (unit === 8) groups.push((await import("@/data/cma-questions-unit-8")).CMA_QUESTIONS_UNIT_8);
    else if (unit === 9) groups.push((await import("@/data/cma-questions-unit-9")).CMA_QUESTIONS_UNIT_9);
    else if (unit === 10) groups.push((await import("@/data/cma-questions-unit-10")).CMA_QUESTIONS_UNIT_10);
    else if (unit === 11) groups.push((await import("@/data/cma-questions-unit-11")).CMA_QUESTIONS_UNIT_11);
    else if (unit === 12) groups.push((await import("@/data/cma-questions-unit-12")).CMA_QUESTIONS_UNIT_12);
    else if (unit === 13) groups.push((await import("@/data/cma-questions-unit-13")).CMA_QUESTIONS_UNIT_13);
    else if (unit === 14) groups.push((await import("@/data/cma-questions-unit-14")).CMA_QUESTIONS_UNIT_14);
    else groups.push((await import("@/data/cma-questions-units-15-20")).CMA_QUESTIONS_UNITS_15_20);
    if (unit <= 6) groups.push((await import("@/data/cma-questions-mcq-vol-1-1-6")).CMA_MCQ_VOL_1_1_6);
    else if (unit <= 8) groups.push((await import("@/data/cma-questions-mcq-vol-1-7-8")).CMA_MCQ_VOL_1_7_8);
    else if (unit <= 10) groups.push((await import("@/data/cma-questions-mcq-vol-1-9-10")).CMA_MCQ_VOL_1_9_10);
  } else {
    const n = Number(unit.slice(3));
    if (n <= 7) {
      const [questions, practice] = await Promise.all([
        import("@/data/cma-part2-questions-1-7"),
        import("@/data/cma-part2-practice-1-7"),
      ]);
      groups.push(questions.CMA_PART2_QUESTIONS_1_7, practice.CMA_PART2_PRACTICE_1_7);
    } else {
      const [questions, practice] = await Promise.all([
        import("@/data/cma-part2-questions-8-15"),
        import("@/data/cma-part2-practice-8-15"),
      ]);
      groups.push(questions.CMA_PART2_QUESTIONS_8_15, practice.CMA_PART2_PRACTICE_8_15);
    }
    const [outline, independent, icma] = await Promise.all([
      import("@/data/cma-part2-2019-outline-original"),
      import("@/data/cma-part2-2026-independent-practice"),
      import("@/data/cma-icma-2024-part2"),
    ]);
    groups.push(
      outline.CMA_PART2_2019_OUTLINE_ORIGINAL_QUESTIONS,
      independent.CMA_PART2_2026_INDEPENDENT_QUESTIONS,
      icma.CMA_ICMA_2024_PART2_QUESTIONS,
    );
  }
  return groups.flat().filter(question => question.studyUnit === unit);
}

/** Complete selected unit in canonical order. Publisher failures reject the whole pool. */
export async function loadCmaStudyUnit(unit: CmaStudyUnit): Promise<readonly CmaLocalQuestion[]> {
  if (typeof unit === "number") {
    if (!Number.isInteger(unit) || unit < 1 || unit > 20) throw Error("Unknown CMA study unit");
  } else if (!/^p2-(?:[1-9]|1[0-5])$/.test(unit)) {
    throw Error("Unknown CMA study unit");
  }
  const supplemental = await loadUnitSupplemental(unit);
  const source = typeof unit === "number" ? await loadGleimUnit(unit) : [];
  return [
    ...CMA_PRE_SOURCE_QUESTIONS.filter(question => question.studyUnit === unit),
    ...supplemental,
    ...source,
    ...CMA_POST_SOURCE_QUESTIONS.filter(question => question.studyUnit === unit),
  ];
}

/** Load one full exam part in the original aggregate order, not by unit order. */
async function loadPartSupplemental(part: CmaPart): Promise<readonly CmaLocalQuestion[]> {
  if (part === "part-1") {
    const [
      unit12, unit34, unit56, unit7, unit8, unit9, unit10, unit11, unit12Only,
      unit13, unit14, units15to20, mcq16, mcq78, mcq910,
    ] = await Promise.all([
      import("@/data/cma-questions-units-1-2"),
      import("@/data/cma-questions-units-3-4"),
      import("@/data/cma-questions-units-5-6"),
      import("@/data/cma-questions-unit-7"),
      import("@/data/cma-questions-unit-8"),
      import("@/data/cma-questions-unit-9"),
      import("@/data/cma-questions-unit-10"),
      import("@/data/cma-questions-unit-11"),
      import("@/data/cma-questions-unit-12"),
      import("@/data/cma-questions-unit-13"),
      import("@/data/cma-questions-unit-14"),
      import("@/data/cma-questions-units-15-20"),
      import("@/data/cma-questions-mcq-vol-1-1-6"),
      import("@/data/cma-questions-mcq-vol-1-7-8"),
      import("@/data/cma-questions-mcq-vol-1-9-10"),
    ]);
    return [
      ...CMA_PRE_SOURCE_QUESTIONS,
      ...unit12.CMA_MORE_QUESTIONS_1_2,
      ...unit34.CMA_MORE_QUESTIONS_3_4,
      ...unit56.CMA_MORE_QUESTIONS_5_6,
      ...unit7.CMA_QUESTIONS_UNIT_7,
      ...unit8.CMA_QUESTIONS_UNIT_8,
      ...unit9.CMA_QUESTIONS_UNIT_9,
      ...unit10.CMA_QUESTIONS_UNIT_10,
      ...unit11.CMA_QUESTIONS_UNIT_11,
      ...unit12Only.CMA_QUESTIONS_UNIT_12,
      ...unit13.CMA_QUESTIONS_UNIT_13,
      ...unit14.CMA_QUESTIONS_UNIT_14,
      ...units15to20.CMA_QUESTIONS_UNITS_15_20,
      ...mcq16.CMA_MCQ_VOL_1_1_6,
      ...mcq78.CMA_MCQ_VOL_1_7_8,
      ...mcq910.CMA_MCQ_VOL_1_9_10,
    ].filter(belongsToPart(part));
  }
  const [questions17, practice17, questions815, practice815, outline, independent, icma] = await Promise.all([
    import("@/data/cma-part2-questions-1-7"),
    import("@/data/cma-part2-practice-1-7"),
    import("@/data/cma-part2-questions-8-15"),
    import("@/data/cma-part2-practice-8-15"),
    import("@/data/cma-part2-2019-outline-original"),
    import("@/data/cma-part2-2026-independent-practice"),
    import("@/data/cma-icma-2024-part2"),
  ]);
  return [
    ...CMA_PRE_SOURCE_QUESTIONS,
    ...questions17.CMA_PART2_QUESTIONS_1_7,
    ...practice17.CMA_PART2_PRACTICE_1_7,
    ...questions815.CMA_PART2_QUESTIONS_8_15,
    ...practice815.CMA_PART2_PRACTICE_8_15,
    ...outline.CMA_PART2_2019_OUTLINE_ORIGINAL_QUESTIONS,
    ...independent.CMA_PART2_2026_INDEPENDENT_QUESTIONS,
    ...icma.CMA_ICMA_2024_PART2_QUESTIONS,
  ].filter(belongsToPart(part));
}

/** Full part pool is used only for mock/comprehensive exams, never the initial lesson route. */
export async function loadCmaPartQuestions(part: CmaPart): Promise<readonly CmaLocalQuestion[]> {
  const supplemental = await loadPartSupplemental(part);
  const publisher = part === "part-1"
    ? (await Promise.all(Array.from({ length: 20 }, (_, index) => loadGleimUnit(index + 1)))).flat()
    : [];
  return [...supplemental, ...publisher, ...CMA_POST_SOURCE_QUESTIONS.filter(belongsToPart(part))];
}
