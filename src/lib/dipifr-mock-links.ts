import type { MockQuestion, MockQuestionSolution } from "./dipifr-mock-types";
import { getStandardBySlug, standardPath, standardSlug } from "../data/ifrs-standards.ts";

type Lesson = MockQuestionSolution["links"][number];

export function canonicalStandard(value: string) {
  const label = value.trim();
  return /^(ethics|iesba|iesba code)$/i.test(label) ? "IESBA Code" : label;
}
const companion: Record<string, Lesson> = {
  "IESBA Code": {standard:"IESBA Code",href:"https://www.ethicsboard.org/iesba-code",title:{ar:"مدونة الأخلاقيات المهنية",en:"International Code of Ethics"}},
  "Conceptual Framework": {standard:"Conceptual Framework",href:"/library/standards#companion-foundations",title:{ar:"الإطار المفاهيمي",en:"Conceptual Framework"}},
  "IFRS for SMEs": {standard:"IFRS for SMEs",href:"https://www.ifrs.org/issued-standards/ifrs-for-smes/",title:{ar:"معيار المنشآت الصغيرة والمتوسطة",en:"IFRS for SMEs"}},
  "IFRS S1": {standard:"IFRS S1",href:"https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s1-general-requirements/",title:{ar:"الإفصاح العام عن الاستدامة",en:"General sustainability disclosures"}},
  "IFRS S2": {standard:"IFRS S2",href:"https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s2-climate-related-disclosures/",title:{ar:"الإفصاحات المتعلقة بالمناخ",en:"Climate-related disclosures"}},
};
export const glossaryLesson: Lesson = {standard:"Glossary",href:"/library/glossary",title:{ar:"فهرس المصطلحات",en:"Terminology Index"}};

/** Derive the displayed list from the question's declared standards, never from
 * an unrelated URL in a solution. Keep its bilingual wording where the supplied
 * destination is exactly the matching lesson. The glossary is one distinct utility. */
export function questionReviewLinks(question: MockQuestion, solution: MockQuestionSolution): Lesson[] {
  const expected = [...new Set(question.standards.map(canonicalStandard))];
  const lessons = expected.map(standard => {
    if (companion[standard]) return companion[standard];
    const topic = getStandardBySlug(standardSlug(standard));
    if (!topic) throw new Error("Unknown DipIFR standard: " + standard);
    const href = standardPath(topic.code);
    const valid = solution.links.find(link=>canonicalStandard(link.standard)===standard && link.href===href);
    return valid ? {...valid,standard} : {standard,href,title:{ar:topic.titleAr,en:topic.titleEn}};
  });
  return [...lessons,glossaryLesson];
}
