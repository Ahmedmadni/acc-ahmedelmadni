type BilingualQuestion = {
  track: string;
  question_ar: string;
  question_en: string;
  choices_ar: readonly string[];
  choices_en: readonly string[];
};

function normalize(value: string): string {
  // Preserve Arabic letters, digits, currency, decimal points and minus signs.
  return value.normalize("NFC").toLowerCase().replace(/\s+/gu, " ").trim();
}

function keys(question: BilingualQuestion): string[] {
  return (["ar", "en"] as const).flatMap((lang) => {
    const stem = normalize(question[lang === "ar" ? "question_ar" : "question_en"]);
    const choices = question[lang === "ar" ? "choices_ar" : "choices_en"].map(normalize);
    if (!stem || choices.length < 2 || choices.some((choice) => !choice)) return [];
    return [JSON.stringify([question.track, lang, stem, [...choices].sort()])];
  });
}

export function filterDuplicatePreview<T extends BilingualQuestion>(
  incoming: readonly T[],
  existing: readonly BilingualQuestion[],
): { questions: T[]; skipped: number } {
  const seen = new Set(existing.flatMap(keys));
  const questions = incoming.filter((question) => {
    const candidates = keys(question);
    if (candidates.some((key) => seen.has(key))) return false;
    candidates.forEach((key) => seen.add(key));
    return true;
  });
  return { questions, skipped: incoming.length - questions.length };
}
