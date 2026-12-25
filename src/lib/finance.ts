// Pure financial calculation helpers — no side effects.

export const round = (n: number, d = 2) =>
  Number.isFinite(n) ? Math.round(n * 10 ** d) / 10 ** d : 0;

// Always render digits in Western/Latin numerals (0-9), even under the
// ar-SA locale — which otherwise defaults to Eastern Arabic-Indic digits
// (٠١٢٣٤٥٦٧٨٩) per its CLDR numbering system. Financial figures on this
// site (forms, reports, PDF exports) must read as English digits site-wide.
export const fmtMoney = (n: number, currency = "SAR", locale = "ar-SA") => {
  if (!Number.isFinite(n)) return "—";
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
      numberingSystem: "latn",
    }).format(n);
  } catch {
    return `${round(n).toLocaleString("en-US")} ${currency}`;
  }
};

export const fmtNum = (n: number, locale = "ar-SA", d = 2) =>
  Number.isFinite(n)
    ? new Intl.NumberFormat(locale, { maximumFractionDigits: d, numberingSystem: "latn" }).format(
        round(n, d),
      )
    : "—";

/** Present Value of a single future amount: PV = FV / (1+r)^n */
export function pv(fv: number, ratePct: number, periods: number): number {
  if (![fv, ratePct, periods].every(Number.isFinite) || ratePct <= -100 || periods < 0) return NaN;
  const r = ratePct / 100;
  return fv / Math.pow(1 + r, periods);
}

/** Present Value of an ordinary annuity (payments at period end) */
export function pvAnnuity(pmt: number, ratePct: number, periods: number): number {
  if (![pmt, ratePct, periods].every(Number.isFinite) || ratePct <= -100 || periods < 0) return NaN;
  const r = ratePct / 100;
  if (r === 0) return pmt * periods;
  return pmt * (-Math.expm1(-periods * Math.log1p(r)) / r);
}

/** Future Value of a single present amount + optional annuity */
export function fv(pv0: number, ratePct: number, periods: number, pmt = 0): number {
  if (![pv0, ratePct, periods, pmt].every(Number.isFinite) || ratePct <= -100 || periods < 0) return NaN;
  const r = ratePct / 100;
  const fvLump = pv0 * Math.pow(1 + r, periods);
  const fvAnn = r === 0 ? pmt * periods : pmt * (Math.expm1(periods * Math.log1p(r)) / r);
  return fvLump + fvAnn;
}

/** NPV given an initial outflow (cashflows[0] typically negative) */
export function npv(ratePct: number, cashflows: number[]): number {
  // A discount rate at or below -100% has no valid discount factor.
  if (!Number.isFinite(ratePct) || ratePct <= -100 || !cashflows.every(Number.isFinite)) {
    return NaN;
  }
  const r = ratePct / 100;
  const result = cashflows.reduce((acc, c, t) => acc + c / Math.pow(1 + r, t), 0);
  return Number.isFinite(result) ? result : NaN;
}

/** IRR via Newton-Raphson with bisection fallback. Returns percent. */
export function irr(cashflows: number[], guessPct = 10): number | null {
  if (
    cashflows.length < 2 ||
    !cashflows.every(Number.isFinite) ||
    !cashflows.some((c) => c > 0) ||
    !cashflows.some((c) => c < 0)
  ) {
    return null;
  }
  const scale = cashflows.reduce((max, c) => Math.max(max, Math.abs(c)), 0);
  const flows = cashflows.map((c) => c / scale);
  const f = (r: number) => flows.reduce((a, c, t) => a + c / Math.pow(1 + r, t), 0);
  const df = (r: number) =>
    flows.reduce((a, c, t) => (t === 0 ? a : a - (t * c) / Math.pow(1 + r, t + 1)), 0);
  const valid = (r: number) => {
    if (!Number.isFinite(r) || r <= -1) return false;
    const magnitude = flows.reduce((a, c, t) => a + Math.abs(c) / Math.pow(1 + r, t), 0);
    return Number.isFinite(magnitude) && magnitude > 0 && Math.abs(f(r)) <= 1e-9 * magnitude;
  };
  let r = guessPct / 100;
  for (let i = 0; i < 100 && Number.isFinite(r) && r > -1; i++) {
    if (valid(r)) return r * 100;
    const v = f(r);
    const d = df(r);
    if (!Number.isFinite(v) || !Number.isFinite(d) || d === 0) break;
    const next = r - v / d;
    if (next === r) break;
    r = next;
  }
  let lo = -0.99;
  let hi = 10;
  let flo = f(lo);
  const fhi = f(hi);
  if (valid(lo)) return lo * 100;
  if (valid(hi)) return hi * 100;
  if (!Number.isFinite(flo) || !Number.isFinite(fhi) || Math.sign(flo) === Math.sign(fhi))
    return null;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (valid(mid)) return mid * 100;
    const fm = f(mid);
    if (!Number.isFinite(fm) || mid === lo || mid === hi) break;
    if (Math.sign(flo) !== Math.sign(fm)) {
      hi = mid;
    } else {
      lo = mid;
      flo = fm;
    }
  }
  return null;
}

/** Monthly amortization schedule for an installment loan */
export interface AmortRow {
  i: number;
  payment: number;
  interest: number;
  principal: number;
  balance: number;
}
export function amortize(
  principal: number,
  annualRatePct: number,
  years: number,
  paymentsPerYear = 12,
): { payment: number; rows: AmortRow[]; totalInterest: number } {
  const n = Math.round(years * paymentsPerYear);
  const r = annualRatePct / 100 / paymentsPerYear;
  if (![principal, annualRatePct, years, paymentsPerYear].every(Number.isFinite) || principal < 0 || years <= 0 || !Number.isSafeInteger(paymentsPerYear) || paymentsPerYear <= 0 || !Number.isSafeInteger(n) || n <= 0 || n > 100000 || r <= -1) {
    return { payment: NaN, rows: [], totalInterest: NaN };
  }
  const payment = r === 0 ? principal / n : (principal * r) / -Math.expm1(-n * Math.log1p(r));
  const rows: AmortRow[] = [];
  let balance = principal;
  let totalInterest = 0;
  for (let i = 1; i <= n; i++) {
    const interest = balance * r;
    const principalPart = payment - interest;
    balance = Math.max(0, balance - principalPart);
    totalInterest += interest;
    rows.push({ i, payment, interest, principal: principalPart, balance });
  }
  return { payment, rows, totalInterest };
}

/** VAT calculations. mode = "exclusive" (base→total) or "inclusive" (total→base) */
export function vat(amount: number, ratePct: number, mode: "exclusive" | "inclusive") {
  const invalid = { base: NaN, tax: NaN, total: NaN };
  if (
    !Number.isFinite(amount) ||
    !Number.isFinite(ratePct) ||
    ratePct < 0 ||
    ratePct > 100 ||
    (mode !== "exclusive" && mode !== "inclusive")
  ) {
    return invalid;
  }
  const r = ratePct / 100;
  if (mode === "exclusive") {
    const tax = amount * r;
    const total = amount + tax;
    return Number.isFinite(total) ? { base: amount, tax, total } : invalid;
  }
  const base = amount / (1 + r);
  return { base, tax: amount - base, total: amount };
}

// ============== Phase 2 ==============

/** DCF with terminal value (Gordon growth) */
export function dcf(ratePct: number, cashflows: number[], terminalGrowthPct = 0) {
  if (!Number.isFinite(ratePct) || ratePct <= -100 || !Number.isFinite(terminalGrowthPct) || terminalGrowthPct <= -100 || !cashflows.every(Number.isFinite)) {
    return { pvCashflows: NaN, terminalValue: NaN, pvTerminal: NaN, enterpriseValue: NaN };
  }
  const r = ratePct / 100;
  const g = terminalGrowthPct / 100;
  const pvCashflows = cashflows.reduce((acc, c, t) => acc + c / Math.pow(1 + r, t + 1), 0);
  const lastCf = cashflows[cashflows.length - 1] ?? 0;
  // Gordon growth requires the discount rate to exceed perpetual growth.
  const terminalValue = r > g ? (lastCf * (1 + g)) / (r - g) : NaN;
  const pvTerminal = terminalValue / Math.pow(1 + r, cashflows.length);
  return { pvCashflows, terminalValue, pvTerminal, enterpriseValue: pvCashflows + pvTerminal };
}

/** Discounted Payback */
export function payback(cashflows: number[], ratePct = 0) {
  if (!Number.isFinite(ratePct) || ratePct <= -100 || !cashflows.every(Number.isFinite)) {
    return { years: null, cumulative: [] };
  }
  const r = ratePct / 100;
  let cum = 0;
  const cumulative: number[] = [];
  let years: number | null = null;
  for (let t = 0; t < cashflows.length; t++) {
    const disc = cashflows[t] / Math.pow(1 + r, t);
    const prev = cum;
    cum += disc;
    cumulative.push(cum);
    if (years === null && cum >= 0 && t > 0) {
      const fraction = prev < 0 && disc !== 0 ? -prev / disc : 0;
      years = t - 1 + fraction;
    }
  }
  return { years, cumulative };
}

/** Profitability Index */
export function profitabilityIndex(ratePct: number, cashflows: number[]): number {
  if (!Number.isFinite(ratePct) || ratePct <= -100 || !cashflows.every(Number.isFinite)) {
    return NaN;
  }
  if (cashflows.length === 0) return 0;
  const initial = cashflows[0];
  const r = ratePct / 100;
  const pvIn = cashflows.slice(1).reduce((acc, c, t) => acc + c / Math.pow(1 + r, t + 1), 0);
  return initial < 0 ? pvIn / Math.abs(initial) : 0;
}

/** Effective Annual Rate */
export function effectiveRate(nominalPct: number, periodsPerYear: number): number {
  if (!Number.isFinite(nominalPct) || !Number.isSafeInteger(periodsPerYear) || periodsPerYear <= 0 || nominalPct / 100 / periodsPerYear <= -1) return NaN;
  const r = nominalPct / 100;
  return Math.expm1(periodsPerYear * Math.log1p(r / periodsPerYear)) * 100;
}

/** Bond price (clean) */
export function bondPrice(
  face: number,
  couponPct: number,
  yieldPct: number,
  years: number,
  freq = 2,
) {
  const n = Math.round(years * freq);
  const c = (face * couponPct) / 100 / freq;
  const y = yieldPct / 100 / freq;
  const pvCoupons = y === 0 ? c * n : pvAnnuity(c, yieldPct / freq, n);
  const pvFace = face / Math.pow(1 + y, n);
  return { price: pvCoupons + pvFace, coupon: c, pvCoupons, pvFace };
}

/** IFRS 16 Lease Liability + amortization schedule */
export interface LeaseRow {
  period: number;
  opening: number;
  payment: number;
  interest: number;
  principal: number;
  closing: number;
}
export function leaseLiability(
  payment: number,
  annualRatePct: number,
  years: number,
  paymentsPerYear = 12,
  timing: "end" | "begin" = "end",
): { initialLiability: number; rows: LeaseRow[]; totalInterest: number; commencementLiability: number; commencementPayment: number } {
  const n = Math.round(years * paymentsPerYear);
  const r = annualRatePct / 100 / paymentsPerYear;
  if (![payment, annualRatePct, years, paymentsPerYear].every(Number.isFinite) || payment < 0 || years <= 0 || !Number.isSafeInteger(paymentsPerYear) || paymentsPerYear <= 0 || !Number.isSafeInteger(n) || n <= 0 || n > 100000 || r <= -1) {
    return { initialLiability: NaN, rows: [], totalInterest: NaN, commencementLiability: NaN, commencementPayment: NaN };
  }
  const pvOrdinary = pvAnnuity(payment, annualRatePct / paymentsPerYear, n);
  const initialLiability = timing === "begin" ? pvOrdinary * (1 + r) : pvOrdinary;
  const rows: LeaseRow[] = [];
  let balance = initialLiability;
  let totalInterest = 0;
  for (let i = 1; i <= n; i++) {
    const opening = balance;
    let interest: number, principal: number;
    if (timing === "begin") {
      principal = Math.min(payment, balance);
      balance -= principal;
      interest = balance * r;
      balance += interest;
    } else {
      interest = balance * r;
      principal = payment - interest;
      balance = Math.max(0, balance - principal);
    }
    totalInterest += interest;
    rows.push({ period: i, opening, payment, interest, principal, closing: balance });
  }
  // IFRS 16: payments made at commencement are excluded from the liability.
  // Keep initialLiability as the pre-payment schedule opening for compatibility.
  const commencementPayment = timing === "begin" ? payment : 0;
  const commencementLiability = timing === "begin"
    ? pvAnnuity(payment, annualRatePct / paymentsPerYear, n - 1)
    : initialLiability;
  return { initialLiability, rows, totalInterest, commencementLiability, commencementPayment };
}

/** Saudi Zakat */
export function zakat(base: number, ratePct = 2.5775): number {
  if (!Number.isFinite(base) || !Number.isFinite(ratePct) || ratePct < 0 || ratePct > 100) return NaN;
  return Math.max(0, base) * (ratePct / 100);
}
/** Withholding Tax */
export function wht(amount: number, ratePct: number) {
  if (!Number.isFinite(amount) || amount < 0 || !Number.isFinite(ratePct) || ratePct < 0 || ratePct > 100) return { tax: NaN, net: NaN };
  const tax = amount * (ratePct / 100);
  return { tax, net: amount - tax };
}
/** Corporate Tax */
export function corporateTax(profit: number, ratePct = 20) {
  if (!Number.isFinite(profit) || !Number.isFinite(ratePct) || ratePct < 0 || ratePct > 100) return { tax: NaN, profitAfterTax: NaN };
  const tax = Math.max(0, profit) * (ratePct / 100);
  return { tax, profitAfterTax: profit - tax };
}
/** Deferred Tax — IAS 12 */
export function deferredTax(carryingAmount: number, taxBase: number, ratePct: number) {
  if (![carryingAmount, taxBase, ratePct].every(Number.isFinite) || ratePct < 0 || ratePct > 100) return { temporaryDifference: NaN, deferredTaxLiability: NaN, deferredTaxAsset: NaN };
  const td = carryingAmount - taxBase;
  const dt = td * (ratePct / 100);
  return {
    temporaryDifference: td,
    deferredTaxLiability: dt > 0 ? dt : 0,
    deferredTaxAsset: dt < 0 ? -dt : 0,
  };
}

/** Depreciation schedules */
export interface DepRow {
  year: number;
  expense: number;
  accumulated: number;
  bookValue: number;
}
export function depreciation(
  cost: number,
  salvage: number,
  life: number,
  method: "SL" | "DDB" | "SYD",
): DepRow[] {
  if (![cost, salvage, life].every(Number.isFinite) || cost < 0 || salvage < 0 || salvage > cost || !Number.isSafeInteger(life) || life <= 0 || life > 100000) {
    return [];
  }
  const rows: DepRow[] = [];
  let book = cost;
  let acc = 0;
  if (method === "SL") {
    const exp = (cost - salvage) / life;
    for (let i = 1; i <= life; i++) {
      acc += exp;
      book = cost - acc;
      rows.push({ year: i, expense: exp, accumulated: acc, bookValue: book });
    }
  } else if (method === "DDB") {
    const rate = 2 / life;
    for (let i = 1; i <= life; i++) {
      // Allocate the remaining depreciable amount in the final year.
      let exp = i === life ? book - salvage : book * rate;
      if (book - exp < salvage) exp = book - salvage;
      if (exp < 0) exp = 0;
      acc += exp;
      book -= exp;
      rows.push({ year: i, expense: exp, accumulated: acc, bookValue: book });
    }
  } else {
    const sum = (life * (life + 1)) / 2;
    const base = cost - salvage;
    for (let i = 1; i <= life; i++) {
      const exp = (base * (life - i + 1)) / sum;
      acc += exp;
      book = cost - acc;
      rows.push({ year: i, expense: exp, accumulated: acc, bookValue: book });
    }
  }
  return rows;
}

/** Inventory valuation FIFO/LIFO/WA */
export interface InvTxn {
  type: "buy" | "sell";
  qty: number;
  price: number;
}
export function inventory(txns: InvTxn[], method: "FIFO" | "LIFO" | "WA") {
  let available = 0;
  for (const t of txns) {
    if (!Number.isFinite(t.qty) || t.qty < 0 || !Number.isFinite(t.price) || t.price < 0 ||
        (t.type !== "buy" && t.type !== "sell")) {
      return { cogs: NaN, endingQty: NaN, endingValue: NaN };
    }
    available += t.type === "buy" ? t.qty : -t.qty;
    if (!Number.isFinite(available) || available < -1e-10) {
      return { cogs: NaN, endingQty: NaN, endingValue: NaN };
    }
  }
  let cogs = 0;
  if (method === "WA") {
    let qty = 0,
      value = 0;
    for (const t of txns) {
      if (t.type === "buy") {
        qty += t.qty;
        value += t.qty * t.price;
      } else {
        const avg = qty > 0 ? value / qty : 0;
        const sellQty = Math.min(t.qty, qty);
        cogs += sellQty * avg;
        value -= sellQty * avg;
        qty -= sellQty;
      }
    }
    return { cogs, endingQty: qty, endingValue: value };
  }
  const layers: { qty: number; price: number }[] = [];
  for (const t of txns) {
    if (t.type === "buy") layers.push({ qty: t.qty, price: t.price });
    else {
      let remaining = t.qty;
      while (remaining > 0 && layers.length > 0) {
        const idx = method === "FIFO" ? 0 : layers.length - 1;
        const layer = layers[idx];
        const take = Math.min(layer.qty, remaining);
        cogs += take * layer.price;
        layer.qty -= take;
        remaining -= take;
        if (layer.qty === 0) layers.splice(idx, 1);
      }
    }
  }
  const endingQty = layers.reduce((s, l) => s + l.qty, 0);
  const endingValue = layers.reduce((s, l) => s + l.qty * l.price, 0);
  return { cogs, endingQty, endingValue };
}

/** Financial ratios */
export interface RatiosInput {
  currentAssets: number;
  inventory: number;
  currentLiabilities: number;
  cash: number;
  totalAssets: number;
  totalLiabilities: number;
  totalEquity: number;
  revenue: number;
  cogs: number;
  netIncome: number;
  ebit: number;
  interestExpense: number;
  receivables: number;
  payables: number;
}
export function ratios(i: RatiosInput) {
  const safe = (a: number, b: number) => {
    if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return NaN;
    const result = a / b;
    return Number.isFinite(result) ? result : NaN;
  };
  return {
    currentRatio: safe(i.currentAssets, i.currentLiabilities),
    quickRatio: safe(i.currentAssets - i.inventory, i.currentLiabilities),
    cashRatio: safe(i.cash, i.currentLiabilities),
    debtToEquity: safe(i.totalLiabilities, i.totalEquity),
    debtToAssets: safe(i.totalLiabilities, i.totalAssets),
    equityRatio: safe(i.totalEquity, i.totalAssets),
    grossMargin: safe(i.revenue - i.cogs, i.revenue) * 100,
    netMargin: safe(i.netIncome, i.revenue) * 100,
    roa: safe(i.netIncome, i.totalAssets) * 100,
    roe: safe(i.netIncome, i.totalEquity) * 100,
    assetTurnover: safe(i.revenue, i.totalAssets),
    interestCoverage: safe(i.ebit, i.interestExpense),
    inventoryDays: safe(i.inventory, i.cogs) * 365,
    receivableDays: safe(i.receivables, i.revenue) * 365,
    payableDays: safe(i.payables, i.cogs) * 365,
  };
}

export interface BreakEvenInput {
  fixedCosts: number;
  pricePerUnit: number;
  variableCostPerUnit: number;
  targetProfit: number;
  actualUnits: number;
}
export function breakEven(i: BreakEvenInput) {
  if (![i.fixedCosts, i.pricePerUnit, i.variableCostPerUnit, i.targetProfit, i.actualUnits].every(Number.isFinite) || i.fixedCosts < 0 || i.pricePerUnit < 0 || i.variableCostPerUnit < 0 || i.actualUnits < 0) {
    return { contributionMargin: NaN, contributionMarginRatio: NaN, breakEvenUnits: NaN, breakEvenRevenue: NaN, targetProfitUnits: NaN, targetProfitRevenue: NaN, marginOfSafetyUnits: NaN, marginOfSafetyRevenue: NaN, marginOfSafetyPct: NaN };
  }
  const contributionMargin = i.pricePerUnit - i.variableCostPerUnit;
  const contributionMarginRatio = i.pricePerUnit === 0 ? NaN : contributionMargin / i.pricePerUnit;
  const breakEvenUnits = contributionMargin <= 0 ? NaN : i.fixedCosts / contributionMargin;
  const breakEvenRevenue = breakEvenUnits * i.pricePerUnit;
  const targetProfitUnits =
    contributionMargin <= 0 ? NaN : (i.fixedCosts + i.targetProfit) / contributionMargin;
  const targetProfitRevenue = targetProfitUnits * i.pricePerUnit;
  const marginOfSafetyUnits = i.actualUnits - breakEvenUnits;
  const marginOfSafetyRevenue = marginOfSafetyUnits * i.pricePerUnit;
  const marginOfSafetyPct = i.actualUnits === 0 ? NaN : marginOfSafetyUnits / i.actualUnits;
  return {
    contributionMargin,
    contributionMarginRatio,
    breakEvenUnits,
    breakEvenRevenue,
    targetProfitUnits,
    targetProfitRevenue,
    marginOfSafetyUnits,
    marginOfSafetyRevenue,
    marginOfSafetyPct,
  };
}

export interface WaccInput {
  equityValue: number;
  debtValue: number;
  costOfEquityPct: number;
  costOfDebtPct: number;
  taxRatePct: number;
}
export function wacc(i: WaccInput) {
  if (![i.equityValue, i.debtValue, i.costOfEquityPct, i.costOfDebtPct, i.taxRatePct].every(Number.isFinite) || i.equityValue < 0 || i.debtValue < 0 || i.taxRatePct < 0 || i.taxRatePct > 100 || !Number.isFinite(i.equityValue + i.debtValue) || i.equityValue + i.debtValue <= 0) {
    return { totalValue: i.equityValue + i.debtValue, equityWeight: NaN, debtWeight: NaN, afterTaxCostOfDebt: NaN, waccPct: NaN };
  }
  const totalValue = i.equityValue + i.debtValue;
  const equityWeight = totalValue === 0 ? 0 : i.equityValue / totalValue;
  const debtWeight = totalValue === 0 ? 0 : i.debtValue / totalValue;
  const afterTaxCostOfDebt = i.costOfDebtPct * (1 - i.taxRatePct / 100);
  const waccPct = equityWeight * i.costOfEquityPct + debtWeight * afterTaxCostOfDebt;
  return { totalValue, equityWeight, debtWeight, afterTaxCostOfDebt, waccPct };
}

export interface AltmanZInput {
  workingCapital: number;
  totalAssets: number;
  retainedEarnings: number;
  ebit: number;
  marketValueEquity: number;
  totalLiabilities: number;
  sales: number;
}
export type AltmanZone = "safe" | "grey" | "distress";

/** Original 1968 Altman Z-Score model, for publicly-traded manufacturing
 * companies. Zones: Z > 2.99 safe, 1.81-2.99 grey, Z < 1.81 distress. */
export function altmanZScore(i: AltmanZInput) {
  const safe = (a: number, b: number) => (Number.isFinite(a) && Number.isFinite(b) && b > 0 ? a / b : NaN);
  const x1 = safe(i.workingCapital, i.totalAssets);
  const x2 = safe(i.retainedEarnings, i.totalAssets);
  const x3 = safe(i.ebit, i.totalAssets);
  const x4 = safe(i.marketValueEquity, i.totalLiabilities);
  const x5 = safe(i.sales, i.totalAssets);
  const z = 1.2 * x1 + 1.4 * x2 + 3.3 * x3 + 0.6 * x4 + 1.0 * x5;
  const zone: AltmanZone | "undefined" = !Number.isFinite(z) ? "undefined" : z > 2.99 ? "safe" : z >= 1.81 ? "grey" : "distress";
  return { x1, x2, x3, x4, x5, z, zone };
}

export interface VatPenaltyInput {
  taxDue: number;
  lateRegistration: boolean;
  registrationPenalty: number;
  lateFilingRatePct: number;
  latePaymentMonths: number;
  latePaymentRatePctPerMonth: number;
}
/** Penalty amounts/rates are editable inputs, not hardcoded — ZATCA's
 * published penalty schedule can be revised, so a stale hardcoded figure
 * would be misleading in a financial tool. Defaults reflect the
 * commonly-cited structure (late payment: a percentage of unpaid tax per
 * month or part-month of delay); always verify current amounts with
 * ZATCA. */
export function vatPenalty(i: VatPenaltyInput) {
  if (![i.taxDue, i.registrationPenalty, i.lateFilingRatePct, i.latePaymentMonths, i.latePaymentRatePctPerMonth].every(Number.isFinite) || i.taxDue < 0 || i.registrationPenalty < 0 || i.lateFilingRatePct < 0 || i.lateFilingRatePct > 100 || i.latePaymentMonths < 0 || i.latePaymentRatePctPerMonth < 0 || i.latePaymentRatePctPerMonth > 100) {
    return { registrationAmount: NaN, filingAmount: NaN, paymentAmount: NaN, total: NaN };
  }
  const registrationAmount = i.lateRegistration ? i.registrationPenalty : 0;
  const filingAmount = i.taxDue * (i.lateFilingRatePct / 100);
  const paymentAmount =
    i.taxDue * (i.latePaymentRatePctPerMonth / 100) * Math.max(0, i.latePaymentMonths);
  const total = registrationAmount + filingAmount + paymentAmount;
  return { registrationAmount, filingAmount, paymentAmount, total };
}

export interface CommissionTier {
  upTo: number; // Infinity for the last (open-ended) tier
  ratePct: number;
}
/** Progressive/tiered commission, the same bracket logic as tax brackets:
 * each tier's rate applies only to the slice of sales within that tier. */
export function tieredCommission(salesAmount: number, tiers: CommissionTier[]) {
  const sorted = [...tiers].sort((a, b) => a.upTo - b.upTo);
  if (!Number.isFinite(salesAmount) || salesAmount < 0 || sorted.some((tier, index) => !(tier.upTo > (index === 0 ? 0 : sorted[index - 1].upTo)) || !Number.isFinite(tier.ratePct) || tier.ratePct < 0 || tier.ratePct > 100)) {
    return { commission: NaN, breakdown: [], effectiveRatePct: NaN };
  }
  let remaining = salesAmount;
  let prevThreshold = 0;
  let commission = 0;
  const breakdown: { from: number; to: number; amount: number; commission: number }[] = [];
  for (const tier of sorted) {
    if (remaining <= 0) break;
    const bandWidth = Math.max(0, tier.upTo - prevThreshold);
    const bandAmount = Math.min(remaining, bandWidth);
    const bandCommission = bandAmount * (tier.ratePct / 100);
    if (bandAmount > 0) {
      breakdown.push({
        from: prevThreshold,
        to: tier.upTo,
        amount: bandAmount,
        commission: bandCommission,
      });
    }
    commission += bandCommission;
    remaining -= bandAmount;
    prevThreshold = tier.upTo;
  }
  return {
    commission,
    breakdown,
    effectiveRatePct: salesAmount === 0 ? 0 : (commission / salesAmount) * 100,
  };
}

export interface GoodwillImpairmentInput {
  cguCarryingAmount: number;
  goodwillCarryingAmount: number;
  recoverableAmount: number;
}
/** IAS 36 / IFRS 3: any impairment loss on a cash-generating unit is
 * allocated first to reduce goodwill, then pro-rata to the CGU's other
 * assets (shown here as a single remainder, since the split across
 * individual assets depends on their carrying amounts). */
export function goodwillImpairment(i: GoodwillImpairmentInput) {
  if (![i.cguCarryingAmount, i.goodwillCarryingAmount, i.recoverableAmount].every(Number.isFinite) || i.cguCarryingAmount < 0 || i.goodwillCarryingAmount < 0 || i.goodwillCarryingAmount > i.cguCarryingAmount || i.recoverableAmount < 0) {
    return { totalImpairment: NaN, goodwillImpairmentAmount: NaN, otherAssetsImpairment: NaN, remainingGoodwill: NaN };
  }
  const totalImpairment = Math.max(0, i.cguCarryingAmount - i.recoverableAmount);
  const goodwillImpairmentAmount = Math.min(i.goodwillCarryingAmount, totalImpairment);
  const otherAssetsImpairment = totalImpairment - goodwillImpairmentAmount;
  const remainingGoodwill = i.goodwillCarryingAmount - goodwillImpairmentAmount;
  return { totalImpairment, goodwillImpairmentAmount, otherAssetsImpairment, remainingGoodwill };
}

export interface InventoryNrvItem {
  cost: number;
  sellingPrice: number;
  costToComplete: number;
  sellingCosts: number;
}
/** IAS 2: inventory is carried at the lower of cost and net realizable
 * value (estimated selling price less costs to complete and sell). */
export function inventoryNrv(item: InventoryNrvItem) {
  if (![item.cost, item.sellingPrice, item.costToComplete, item.sellingCosts].every(Number.isFinite) || [item.cost, item.sellingPrice, item.costToComplete, item.sellingCosts].some(v => v < 0)) {
    return { nrv: NaN, carryingValue: NaN, writeDown: NaN };
  }
  const nrv = item.sellingPrice - item.costToComplete - item.sellingCosts;
  const carryingValue = Math.max(0, Math.min(item.cost, nrv));
  const writeDown = item.cost - carryingValue;
  return { nrv, carryingValue, writeDown };
}

export interface MarketMultiplesInput {
  netIncome: number;
  peMultiple: number;
  ebitda: number;
  evEbitdaMultiple: number;
  netDebt: number;
  bookValue: number;
  pbMultiple: number;
  sharesOutstanding: number;
}
/** Comparable-companies valuation: apply industry-average multiples to the
 * target's own fundamentals to imply an equity value/share price via three
 * independent methods. */
export function marketMultiplesValuation(i: MarketMultiplesInput) {
  const equityViaPE = i.netIncome * i.peMultiple;
  const equityViaEvEbitda = i.ebitda * i.evEbitdaMultiple - i.netDebt;
  const equityViaPB = i.bookValue * i.pbMultiple;
  const averageEquityValue = (equityViaPE + equityViaEvEbitda + equityViaPB) / 3;
  const perShare = (v: number) => (Number.isFinite(v) && Number.isFinite(i.sharesOutstanding) && i.sharesOutstanding > 0 ? v / i.sharesOutstanding : NaN);
  return {
    equityViaPE,
    equityViaEvEbitda,
    equityViaPB,
    averageEquityValue,
    priceViaPE: perShare(equityViaPE),
    priceViaEvEbitda: perShare(equityViaEvEbitda),
    priceViaPB: perShare(equityViaPB),
    averagePrice: perShare(averageEquityValue),
  };
}

export interface JobOrderCostingInput {
  directMaterials: number;
  directLaborHours: number;
  directLaborRatePerHour: number;
  overheadRatePerLaborHour: number;
  unitsProduced: number;
}
/** Job order costing: direct materials + direct labor + overhead applied via
 * a predetermined rate per direct labor hour, spread across units produced. */
export function jobOrderCosting(i: JobOrderCostingInput) {
  const directLaborCost = i.directLaborHours * i.directLaborRatePerHour;
  const appliedOverhead = i.directLaborHours * i.overheadRatePerLaborHour;
  const totalJobCost = i.directMaterials + directLaborCost + appliedOverhead;
  const costPerUnit = i.unitsProduced === 0 ? 0 : totalJobCost / i.unitsProduced;
  return { directLaborCost, appliedOverhead, totalJobCost, costPerUnit };
}

export interface LandedCostInput {
  cifValue: number;
  customsDutyRatePct: number;
  vatRatePct: number;
  otherCosts: number;
}
/** Import landed cost: customs duty on the CIF value, then import VAT on
 * CIF + duty (ZATCA's standard VAT base for imports), plus other clearance
 * costs. */
export function landedCost(i: LandedCostInput) {
  const customsDuty = i.cifValue * (i.customsDutyRatePct / 100);
  const vatBase = i.cifValue + customsDuty;
  const importVat = vatBase * (i.vatRatePct / 100);
  const totalLandedCost = i.cifValue + customsDuty + importVat + i.otherCosts;
  return { customsDuty, vatBase, importVat, totalLandedCost };
}
