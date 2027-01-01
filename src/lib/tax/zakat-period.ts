/** Article 15 of the 1445 AH Implementing Regulations for Zakat Collection. */
export const ZAKAT_REGULATION_URL =
  "https://zatca.gov.sa/ar/RulesRegulations/Taxes/Documents/ZakatRegulation_1445.pdf";
export const ZAKAT_GUIDE_URL =
  "https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Zakat-General-Guideline-Zakat-Collection-1445AH.pdf";

export const ZAKAT_PERIOD_KINDS = ["hijri", "other", "opening", "closing"] as const;
export type ZakatPeriodKind = (typeof ZAKAT_PERIOD_KINDS)[number];
export type ZakatPeriodInput = { start: string; end: string; kind: ZakatPeriodKind | "" };
export const EMPTY_ZAKAT_PERIOD: ZakatPeriodInput = { start: "", end: "", kind: "" };

const DAY = 86_400_000;
const HIJRI_RATE_PCT = 2.5;
// The Authority's 1445 AH general guide, section 5.4.2, uses 354 in its examples.
const HIJRI_REFERENCE_DAYS = 354;

function dateMs(iso: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const ms = Date.parse(`${iso}T00:00:00Z`);
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === iso ? ms : null;
}

export function zakatForPeriod({ start, end, kind }: ZakatPeriodInput) {
  if (!start || !end || !kind) return { ok: false, reason: "missing" } as const;
  const first = dateMs(start);
  const last = dateMs(end);
  if (first === null || last === null || first > last || !ZAKAT_PERIOD_KINDS.includes(kind)) {
    return { ok: false, reason: "invalid" } as const;
  }
  if (start < "2024-01-01") return { ok: false, reason: "earlier" } as const;
  // Financial statement dates cover both the opening and closing day, in UTC.
  const days = (last - first) / DAY + 1;
  if (kind === "hijri") {
    if (days !== 354 && days !== 355) return { ok: false, reason: "hijriLength" } as const;
    return { ok: true, days, ratePct: HIJRI_RATE_PCT, basis: "hijri", rule: "15(1)" } as const;
  }
  if (days > 731) return { ok: false, reason: "unsupportedLength" } as const;
  if (days < HIJRI_REFERENCE_DAYS && kind === "closing") {
    return { ok: true, days, ratePct: 0, basis: "shortClosing", rule: "15(4)" } as const;
  }
  const ratePct = (HIJRI_RATE_PCT / HIJRI_REFERENCE_DAYS) * days;
  if (days < HIJRI_REFERENCE_DAYS && kind === "opening") {
    return { ok: true, days, ratePct, basis: "shortOpening", rule: "15(2), 15(3)" } as const;
  }
  return { ok: true, days, ratePct, basis: "dayCount", rule: "15(2)" } as const;
}
