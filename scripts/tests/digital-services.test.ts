import { describe, expect, test } from "bun:test";
import { DIGITAL_SERVICE_DETAILS } from "../../src/data/digital-service-details";
import { getServiceById } from "../../src/lib/services-catalog";

describe("Digital service request contracts", () => {
  for (const [id, group] of [
    ["website-design", "website"],
    ["mobile-app-design", "consulting"],
    ["ecommerce-design", "website"],
  ] as const) {
    test(`${id} keeps its existing request form`, () => {
      expect(DIGITAL_SERVICE_DETAILS.filter((detail) => detail.serviceId === id)).toHaveLength(1);
      expect(getServiceById(id)?.formGroup).toBe(group);
    });
  }

  test("Digital services do not publish pricing data", () => {
    expect(DIGITAL_SERVICE_DETAILS).toHaveLength(3);
    for (const detail of DIGITAL_SERVICE_DETAILS) {
      expect(Object.hasOwn(detail, "pricing")).toBe(false);
    }
  });
});
