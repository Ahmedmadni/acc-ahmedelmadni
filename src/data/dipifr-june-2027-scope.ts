// Classification is based on the official ACCA DipIFR examinable list, not a standard's effective date.
// Verified 28 December 2026; list covers December 2026 and June 2027, issued before 31 August 2025.
export const DIPIFR_JUNE_2027_DOCUMENTS = "https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_examinable_docs.pdf";
export const DIPIFR_JUNE_2027_SYLLABUS = "https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf";
export const DIPIFR_JUNE_2027_VERIFIED = "2026-12-28";
export type DipIfrExamScope = "exam" | "extra";
export const DIPIFR_JUNE_2027_EXAM_CODES = [
  "IAS 2","IAS 8","IAS 10","IAS 12","IAS 16","IAS 19","IAS 20","IAS 21","IAS 23","IAS 24","IAS 27","IAS 28","IAS 32","IAS 33","IAS 36","IAS 37","IAS 38","IAS 40","IAS 41",
  "IFRS 2","IFRS 3","IFRS 5","IFRS 6","IFRS 8","IFRS 9","IFRS 10","IFRS 11","IFRS 12","IFRS 13","IFRS 15","IFRS 16","IFRS 18","IFRS 19",
] as const;
export const DIPIFR_JUNE_2027_EXTRA = {
  "IFRS 1": {ar:"غير مدرج في قائمة المعايير الممتحنة لهذه الدورة؛ مرجع إضافي للتطبيق لأول مرة.",en:"Not listed for this sitting; additional first-time adoption reference."},
  "IFRS 7": {ar:"غير مدرج كمعيار مستقل؛ مرجع مرتبط بالأدوات المالية، بينما IAS 32 وIFRS 9 مدرجان.",en:"Not separately listed; related financial-instrument disclosure reference. IAS 32 and IFRS 9 are listed."},
  "IFRS 14": {ar:"غير مدرج في القائمة الرسمية لهذه الدورة؛ دراسة إضافية للأرصدة التنظيمية.",en:"Not listed for this sitting; additional regulatory deferral accounts study."},
  "IFRS 17": {ar:"غير مدرج؛ محاسبة منشآت التأمين خارج نطاق المنهج صراحة.",en:"Not listed; accounting for insurance entities is expressly excluded in the syllabus."},
  "IFRS 20": {ar:"غير مدرج في القائمة المحددة لهذه الدورة؛ صدر بعد تاريخ قطع الوثائق الممتحنة.",en:"Not listed for this sitting; issued after the examinable-document cutoff."},
  "IAS 1": {ar:"مرجع سابق للعرض؛ IFRS 18 وIAS 8 هما المدرجان في قائمة الدورة الحالية. لا تذاكر IAS 1 كمعيار مستقل للامتحان.",en:"Legacy presentation reference; IFRS 18 and IAS 8 are listed for this sitting. Do not study IAS 1 as a separate exam standard."},
  "IAS 7": {ar:"غير مدرج؛ إعداد قوائم التدفقات النقدية الفردية والموحدة مستبعد صراحة. يبقى مرجعًا مرتبطًا عند الحاجة.",en:"Not listed; preparation of individual and consolidated cash flow statements is expressly excluded. Available as a related reference."},
  "IAS 26": {ar:"غير مدرج؛ معيار تقارير خطط منافع التقاعد مستقل عن IAS 19 المدرج لمحاسبة أصحاب العمل.",en:"Not listed; retirement benefit plan reporting is distinct from listed IAS 19 employer accounting."},
  "IAS 29": {ar:"غير مدرج؛ آثار تغير الأسعار والتقرير في اقتصادات التضخم المفرط مستبعد صراحة.",en:"Not listed; effects of changing prices and hyperinflation reporting are expressly excluded."},
  "IAS 34": {ar:"غير مدرج؛ إعداد القوائم المالية المرحلية مستبعد صراحة.",en:"Not listed; preparation of interim financial statements is expressly excluded."},
} as const;
const examCodes = new Set<string>(DIPIFR_JUNE_2027_EXAM_CODES);
export function dipIfrJune2027Scope(code: string): DipIfrExamScope {
  if (examCodes.has(code)) return "exam";
  if (Object.prototype.hasOwnProperty.call(DIPIFR_JUNE_2027_EXTRA, code)) return "extra";
  throw new Error("Unclassified June 2027 library standard: " + code);
}
export function dipIfrJune2027ExtraReason(code: string, lang: "ar" | "en") {
  return DIPIFR_JUNE_2027_EXTRA[code as keyof typeof DIPIFR_JUNE_2027_EXTRA]?.[lang];
}
