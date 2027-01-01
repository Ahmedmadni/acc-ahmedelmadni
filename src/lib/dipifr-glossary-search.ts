export const dipIfrStandardFilters = ["ias-16", "ias-23", "ifrs-15", "ifrs-16", "ifrs-3", "ifrs-10", "ifrs-9", "ias-32", "ias-12", "ias-36", "ias-38", "ias-2", "ias-28", "ifrs-11", "ias-27", "ifrs-12", "ifrs-13", "ias-37", "ias-40", "ias-19", "ifrs-2", "ias-21", "ias-20", "ifrs-18", "ias-8", "ias-33", "ifrs-5", "ias-10", "ias-24", "ifrs-8", "ifrs-19", "ias-41", "ifrs-6", "ifrs-7", "ias-7", "ias-1", "ifrs-1", "ias-26", "ias-29", "ifrs-14", "ifrs-17", "ifrs-20", "ias-34"] as const;
export type DipIfrStandardFilter = (typeof dipIfrStandardFilters)[number];

export function parseDipIfrGlossarySearch(input: Record<string, unknown>): {
  q?: string;
  standard?: DipIfrStandardFilter;
} {
  const q = typeof input.q === "string" ? input.q.slice(0, 160) : undefined;
  const standard = dipIfrStandardFilters.find(code => code === input.standard);
  return { q: q || undefined, standard };
}

export function normalizeDipIfrSearch(value: string): string {
  return value.normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[ـء]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/[ىی]/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) % 16))
    .toLowerCase()
    .replace(/\b(capitalis|capitaliz)(ation|ed|e|ing)\b/g, "capitalis$2")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function matchesDipIfrGlossaryQuery(query: string, fields: readonly string[]) {
  const tokens = normalizeDipIfrSearch(query).split(" ").filter(Boolean);
  const corpus = fields.map(normalizeDipIfrSearch).join(" ");
  return tokens.every(token => corpus.includes(token));
}
