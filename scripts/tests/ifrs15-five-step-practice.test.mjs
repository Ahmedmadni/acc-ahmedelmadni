import test from "node:test";
import assert from "node:assert/strict";
import {
  ifrs15Case,
  totalSsp,
  bundleDiscount,
  allocated,
  supportRevenueYear1,
  year1Revenue,
  contractLiabilityAtStart,
  contractLiabilityAtYearEnd,
} from "../../src/components/library/ifrs15-five-step-model.ts";

const near = (a, b) => Math.abs(a - b) < 1e-6;

test("IFRS 15 five-step case: standalone prices and bundle discount", () => {
  assert.equal(totalSsp, 7_000_000);
  assert.equal(ifrs15Case.transactionPrice, 5_500_000);
  assert.equal(bundleDiscount, 1_500_000);
});

test("IFRS 15 five-step case: relative allocation sums to the transaction price", () => {
  assert.ok(near(allocated.license, (5_500_000 * 4) / 7));
  assert.ok(near(allocated.installation, (5_500_000 * 1) / 7));
  assert.ok(near(allocated.support, (5_500_000 * 2) / 7));
  assert.ok(
    near(allocated.license + allocated.installation + allocated.support, 5_500_000),
    "Allocated amounts must reconcile to the transaction price",
  );
});

test("IFRS 15 five-step case: first-year revenue and contract liability", () => {
  assert.ok(near(supportRevenueYear1, (allocated.support * 9) / 24));
  assert.ok(
    near(year1Revenue, allocated.license + allocated.installation + supportRevenueYear1),
  );
  // License + installation recognised in full, plus 9/24 of support.
  assert.ok(near(Math.round(year1Revenue), 4_517_857));
  assert.ok(near(contractLiabilityAtStart, allocated.support));
  assert.ok(
    near(contractLiabilityAtYearEnd, 5_500_000 - year1Revenue),
    "Contract liability is consideration received less revenue recognised",
  );
  assert.ok(near(Math.round(contractLiabilityAtYearEnd), 982_143));
  // The remaining liability is exactly the unperformed 15/24 of support.
  assert.ok(near(contractLiabilityAtYearEnd, (allocated.support * 15) / 24));
});
