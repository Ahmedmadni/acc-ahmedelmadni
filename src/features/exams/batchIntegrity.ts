// Keep the existing stored fingerprint format until a dedicated migration can
// reconcile legacy hashes. Do not trust a client-supplied hash.
export function uniqueExamBatch<T extends { duplicate_hash: string }>(
  payload: readonly T[],
  existingHashes: Iterable<string | null | undefined>,
): T[] {
  const seen = new Set(existingHashes);
  return payload.filter((question) => {
    if (seen.has(question.duplicate_hash)) return false;
    seen.add(question.duplicate_hash);
    return true;
  });
}

export function hasValidExamChoices(question: {
  choices_ar: string[];
  choices_en: string[];
  answer_index: number;
}): boolean {
  const { choices_ar, choices_en, answer_index } = question;
  return choices_en.length >= 2 &&
    choices_ar.length === choices_en.length &&
    Number.isInteger(answer_index) &&
    answer_index >= 0 && answer_index < choices_en.length &&
    choices_en.every((choice) => choice.trim().length > 0) &&
    choices_ar.every((choice) => choice.trim().length > 0);
}
