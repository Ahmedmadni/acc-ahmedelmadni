type ExplanationData = {
  type: "vat" | "zakat";
  lang: "ar" | "en";
  input_data: Record<string, number>;
  result_data: Record<string, number>;
};

export function buildDeclarationExplanationPrompt(data: ExplanationData): string {
  const ar = data.lang === "ar";
  const zakat = data.type === "zakat";
  const subject = zakat
    ? ar
      ? "تقدير مسودة الزكاة السعودية حسب الفترة المالية"
      : "Saudi Zakat draft estimate for the selected financial period"
    : ar
      ? "الإقرار الضريبي السعودي (15%)"
      : "Saudi VAT return (15%)";

  const rule = ar
    ? "اشرح النسبة المسجلة في zakat_rate_pct وعدد الأيام المسجل في zakat_period_days كما هما. لا تستبدل النسبة بنسبة ثابتة، ولا تستنتج نسبة عند غيابها. النتيجة تقديرية وليست إقرارًا مقدمًا للهيئة."
    : "Explain the exact rate in zakat_rate_pct and day count in zakat_period_days. Do not substitute a fixed rate or infer a rate if it is missing. The result is an estimate, not a return filed with the authority.";

  return [
    ar ? `الموضوع: ${subject}` : `Subject: ${subject}`,
    ...(zakat ? [rule] : []),
    ar ? "المدخلات:" : "Inputs:",
    JSON.stringify(data.input_data, null, 2),
    ar ? "النتائج:" : "Results:",
    JSON.stringify(data.result_data, null, 2),
  ].join("\n");
}
