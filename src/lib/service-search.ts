/** Preserve old VAT campaign links without importing the service catalog. */
export function normalizeServiceId(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  return value === "vat-declaration" ? "vat-filing" : value;
}
