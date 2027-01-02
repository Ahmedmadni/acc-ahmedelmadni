// Shared numeric model for the IFRS 15 five-step worked example.
// Kept separate from the component so the arithmetic is unit-tested and the
// figures shown to learners are exactly the figures the test verifies.

export const ifrs15Case = {
  // Step 3 — fixed transaction price (no variable consideration in this case).
  transactionPrice: 5_500_000,
  // Step 2 — distinct performance obligations with their standalone selling prices.
  obligations: [
    { key: "license", ssp: 4_000_000 },
    { key: "installation", ssp: 1_000_000 },
    { key: "support", ssp: 2_000_000 },
  ] as const,
  supportMonths: 24,
  // Support months elapsed by the first year-end (1 April → 31 December).
  monthsElapsed: 9,
};

export const totalSsp = ifrs15Case.obligations.reduce((sum, o) => sum + o.ssp, 0); // 7,000,000
export const bundleDiscount = totalSsp - ifrs15Case.transactionPrice; // 1,500,000

const allocate = (ssp: number) => (ifrs15Case.transactionPrice * ssp) / totalSsp;

export const allocated = {
  license: allocate(4_000_000),
  installation: allocate(1_000_000),
  support: allocate(2_000_000),
};

export const supportRevenueYear1 =
  (allocated.support * ifrs15Case.monthsElapsed) / ifrs15Case.supportMonths;

export const year1Revenue =
  allocated.license + allocated.installation + supportRevenueYear1;

// Support is deferred at inception, then released over the 24 months.
export const contractLiabilityAtStart = allocated.support;
export const contractLiabilityAtYearEnd =
  allocated.support - supportRevenueYear1;
