import assert from "node:assert/strict";
import test from "node:test";
import { vat, pv, effectiveRate, amortize, bondPrice, dcf, depreciation, inventory, fv, irr, leaseLiability, npv, payback, profitabilityIndex, pvAnnuity, ratios, zakat, wht, corporateTax, deferredTax, altmanZScore, breakEven, goodwillImpairment, inventoryNrv, marketMultiplesValuation, tieredCommission, vatPenalty, wacc } from "../../src/lib/finance.ts";

function near(actual, expected, tolerance = 1e-6) {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance,
    `Expected ${expected}, got ${actual}`);
}

test("NPV includes time zero and discounts later flows", () => {
  near(npv(10, [-1000, 550, 605]), 0);
  near(npv(0, [-1000, 550, 605]), 155);
  near(npv(-50, [-100, 50]), 0);
});

test("IRR handles positive, zero and negative returns and scale", () => {
  for (const scale of [1e-9, 1, 1e12]) {
    near(irr([-100 * scale, 110 * scale]), 10);
  }
  near(irr([-100, 100]), 0);
  near(irr([-100, 80]), -20);
  near(irr([-1000, 550, 605]), 10);
  for (const flows of [[], [100], [0, 0], [1, 2], [-1, -2], [-1, Infinity], [-1, NaN], [-100, 50, -100]]) {
    assert.equal(irr(flows), null);
  }
});

test("loan schedule reconciles principal and interest", () => {
  const loan = amortize(1000, 10, 2, 1);
  near(loan.payment, 576.190476190476);
  near(loan.rows.reduce((sum, row) => sum + row.principal, 0), 1000);
  near(loan.totalInterest, 152.380952380952);
  near(loan.rows.at(-1).balance, 0);
  near(amortize(1200, 0, 1).payment, 100);
});

test("lease payment timing and schedule reconcile", () => {
  const end = leaseLiability(100, 10, 2, 1, "end");
  const begin = leaseLiability(100, 10, 2, 1, "begin");
  near(end.initialLiability, 100 / 1.1 + 100 / 1.21);
  near(begin.initialLiability, 100 + 100 / 1.1);
  for (const schedule of [end, begin]) {
    near(schedule.rows.at(-1).closing, 0);
    near(schedule.initialLiability + schedule.totalInterest, 200);
  }
});

test("depreciation schedules respect residual value", () => {
  for (const method of ["SL", "SYD", "DDB"]) {
    const rows = depreciation(1000, 100, 5, method);
    assert.equal(rows.length, 5);
    for (const row of rows) {
      assert.ok(row.expense >= 0 && row.bookValue >= 100 - 1e-6);
      near(row.accumulated + row.bookValue, 1000);
    }
  }
  near(depreciation(1000, 100, 5, "SL").at(-1).bookValue, 100);
  near(depreciation(1000, 100, 5, "SYD").at(-1).bookValue, 100);
});

test("NPV rejects invalid discount rates and nonfinite flows", () => {
  for (const rate of [-100, -101, Infinity, -Infinity, NaN]) {
    assert.ok(Number.isNaN(npv(rate, [-100, 110])));
  }
  for (const flows of [[-100, Infinity], [-100, NaN], [-100, -Infinity]]) {
    assert.ok(Number.isNaN(npv(10, flows)));
  }
  near(npv(-99, [-100, 1]), 0);
});

test("annuities retain precision near zero interest", () => {
  for (const rate of [0, 1e-14, -1e-14]) {
    near(pvAnnuity(100, rate, 12), 1200);
    near(fv(0, rate, 12, 100), 1200);
  }
  near(pvAnnuity(100, 10, 2), 100 / 1.1 + 100 / 1.21);
  near(fv(0, 10, 2, 100), 210);
});

test("loan lease and bond schedules remain accurate near zero rates", () => {
  for (const rate of [0, 1e-14, -1e-14]) {
    const loan = amortize(1200, rate, 1, 12);
    near(loan.payment, 100);
    near(loan.rows.at(-1).balance, 0);
    near(leaseLiability(100, rate, 1, 12).initialLiability, 1200);
    near(bondPrice(1000, 10, rate, 2, 2).price, 1200);
  }
});

test("depreciation rejects invalid cost residual and useful life", () => {
  for (const method of ["SL", "DDB", "SYD"]) {
    for (const args of [[-100, 0, 5], [100, 101, 5], [100, -1, 5], [100, 0, 0], [100, 0, 2.5], [100, 0, Infinity], [NaN, 0, 5]]) {
      assert.deepEqual(depreciation(...args, method), []);
    }
    near(depreciation(100, 100, 1, method)[0].expense, 0);
  }
});

test("payback and profitability index validate discount inputs", () => {
  near(payback([-100, 60, 60]).years, 1 + 40 / 60);
  near(profitabilityIndex(10, [-100, 110]), 1);
  for (const rate of [-100, -101, NaN, Infinity]) {
    assert.deepEqual(payback([-100, 110], rate), { years: null, cumulative: [] });
    assert.ok(Number.isNaN(profitabilityIndex(rate, [-100, 110])));
  }
  assert.deepEqual(payback([-100, Infinity]), { years: null, cumulative: [] });
  assert.ok(Number.isNaN(profitabilityIndex(10, [-100, NaN])));
});

test("DCF discounts annual cash flows and terminal value", () => {
  const result = dcf(10, [100, 110], 0);
  near(result.pvCashflows, 100 / 1.1 + 110 / 1.21);
  near(result.terminalValue, 1100);
  near(result.enterpriseValue, result.pvCashflows + 1100 / 1.21);
  for (const rate of [-100, -101, NaN, Infinity]) {
    assert.ok(Number.isNaN(dcf(rate, [100]).enterpriseValue));
  }
  assert.ok(Number.isNaN(dcf(10, [Infinity]).enterpriseValue));
  assert.ok(Number.isNaN(dcf(10, [100], -100).enterpriseValue));
});

test("loan and lease reject invalid or excessive schedule inputs", () => {
  for (const args of [[100, 10, 0, 12], [100, 10, Infinity, 12], [100, 10, 1, 0], [100, 10, 1, 2.5], [-100, 10, 1, 12], [100, -100, 1, 1], [100, 10, 100001, 1]]) {
    const loan = amortize(...args);
    const lease = leaseLiability(...args);
    assert.deepEqual(loan.rows, []);
    assert.deepEqual(lease.rows, []);
    assert.ok(Number.isNaN(loan.payment));
    assert.ok(Number.isNaN(lease.initialLiability));
  }
});

test("depreciation rejects excessive schedule sizes", () => {
  for (const method of ["SL", "DDB", "SYD"]) {
    assert.deepEqual(depreciation(1000, 0, 100001, method), []);
  }
});

test("DCF does not report a valid enterprise value when growth meets or exceeds discount rate", () => {
  for (const growth of [10, 11]) {
    const result = dcf(10, [100], growth);
    near(result.pvCashflows, 100 / 1.1);
    assert.ok(Number.isNaN(result.terminalValue));
    assert.ok(Number.isNaN(result.enterpriseValue));
  }
});

test("DDB reconciles depreciable amount over useful life", () => {
  for (const salvage of [0, 100, 500]) {
    const rows = depreciation(1000, salvage, 5, "DDB");
    near(rows[0].expense, 400);
    near(rows[4].bookValue, salvage);
    near(rows.reduce((sum, row) => sum + row.expense, 0), 1000 - salvage);
    assert.ok(rows.every(row => row.bookValue >= salvage && row.expense >= 0));
  }
});

test("time value helpers reject invalid domains and preserve valid negative rates", () => {
  for (const rate of [-100, -101, NaN, Infinity]) {
    assert.ok(Number.isNaN(pv(100, rate, 2)));
    assert.ok(Number.isNaN(pvAnnuity(100, rate, 2)));
    assert.ok(Number.isNaN(fv(100, rate, 2)));
  }
  for (const periods of [-1, NaN, Infinity]) {
    assert.ok(Number.isNaN(pv(100, 10, periods)));
    assert.ok(Number.isNaN(pvAnnuity(100, 10, periods)));
    assert.ok(Number.isNaN(fv(100, 10, periods)));
  }
  near(pv(81, -10, 2), 100);
  near(fv(100, -10, 2), 81);
  near(effectiveRate(12, 12), 12.68250301319698);
  for (const frequency of [0, -1, 2.5, Infinity]) {
    assert.ok(Number.isNaN(effectiveRate(12, frequency)));
  }
  assert.ok(Number.isNaN(effectiveRate(-1200, 12)));
});

test("inventory reconciles costing methods and rejects invalid transactions", () => {
  const buys = [{type:"buy",qty:10,price:5},{type:"buy",qty:10,price:7}];
  for (const [method, expected] of [["FIFO",64],["LIFO",80],["WA",72]]) {
    const result = inventory([...buys,{type:"sell",qty:12,price:0}],method);
    near(result.cogs,expected);
    near(result.endingQty,8);
    near(result.cogs+result.endingValue,120);
    assert.ok(Number.isNaN(inventory([...buys,{type:"sell",qty:21,price:0}],method).cogs));
    assert.ok(Number.isNaN(inventory([{type:"buy",qty:-1,price:5}],method).cogs));
  }
});

test("IFRS 16 commencement liability excludes payment made at commencement", () => {
  const begin = leaseLiability(100, 10, 2, 1, "begin");
  near(begin.commencementPayment, 100);
  near(begin.commencementLiability, 100 / 1.1);
  near(begin.initialLiability, begin.commencementPayment + begin.commencementLiability);
  const end = leaseLiability(100, 10, 2, 1, "end");
  near(end.commencementPayment, 0);
  near(end.commencementLiability, 100 / 1.1 + 100 / 1.21);
  near(leaseLiability(100, 10, 1, 1, "begin").commencementLiability, 0);
});

test("financial ratios distinguish zero numerators from undefined denominators", () => {
  const input = {currentAssets:200,currentLiabilities:100,inventory:50,cash:20,totalLiabilities:100,totalEquity:100,totalAssets:200,revenue:400,cogs:300,netIncome:0,ebit:40,interestExpense:10,receivables:40,payables:30};
  const result = ratios(input);
  near(result.currentRatio,2);
  near(result.quickRatio,1.5);
  near(result.grossMargin,25);
  near(result.netMargin,0);
  near(result.interestCoverage,4);
  assert.ok(Number.isNaN(ratios({...input,currentLiabilities:0}).currentRatio));
  assert.ok(Number.isNaN(ratios({...input,revenue:0}).netMargin));
  assert.ok(Number.isNaN(ratios({...input,cash:Infinity}).cashRatio));
});

test("tax calculators reject invalid rates and preserve valid arithmetic", () => {
  near(zakat(10000,2.5),250);
  near(wht(1000,5).net,950);
  near(corporateTax(1000,20).tax,200);
  near(corporateTax(-1000,20).tax,0);
  near(deferredTax(1000,800,20).deferredTaxLiability,40);
  near(deferredTax(800,1000,20).deferredTaxAsset,40);
  for (const rate of [-1,101,NaN,Infinity]) {
    assert.ok(Number.isNaN(zakat(1000,rate)));
    assert.ok(Number.isNaN(wht(1000,rate).tax));
    assert.ok(Number.isNaN(corporateTax(1000,rate).tax));
    assert.ok(Number.isNaN(deferredTax(1000,800,rate).deferredTaxLiability));
  }
  assert.ok(Number.isNaN(wht(-100,5).tax));
});

test("break-even distinguishes achievable and undefined sales targets", () => {
  const input = {fixedCosts:1000,pricePerUnit:20,variableCostPerUnit:10,targetProfit:500,actualUnits:200};
  const result = breakEven(input);
  near(result.breakEvenUnits,100);
  near(result.targetProfitUnits,150);
  near(result.marginOfSafetyPct,0.5);
  for (const pricePerUnit of [0,5,10]) assert.ok(Number.isNaN(breakEven({...input,pricePerUnit}).breakEvenUnits));
  assert.ok(Number.isNaN(breakEven({...input,actualUnits:0}).marginOfSafetyPct));
  assert.ok(Number.isNaN(breakEven({...input,fixedCosts:-1}).breakEvenUnits));
});

test("WACC validates capital structure and tax rate", () => {
  const input = {equityValue:600,debtValue:400,costOfEquityPct:12,costOfDebtPct:5,taxRatePct:20};
  near(wacc(input).waccPct,8.8);
  near(wacc({...input,debtValue:0}).waccPct,12);
  near(wacc({...input,equityValue:0}).waccPct,4);
  for (const invalid of [{equityValue:0,debtValue:0},{equityValue:-1},{taxRatePct:101},{costOfDebtPct:Infinity}]) assert.ok(Number.isNaN(wacc({...input,...invalid}).waccPct));
});

test("Altman Z-score distinguishes undefined inputs from distress", () => {
  const input = {workingCapital:20,totalAssets:100,retainedEarnings:10,ebit:10,marketValueEquity:50,totalLiabilities:50,sales:100};
  near(altmanZScore(input).z,2.31);
  assert.equal(altmanZScore(input).zone,"grey");
  for (const invalid of [{totalAssets:0},{totalLiabilities:0},{totalAssets:-1},{ebit:Infinity}]) {
    const result = altmanZScore({...input,...invalid});
    assert.ok(Number.isNaN(result.z));
    assert.equal(result.zone,"undefined");
  }
});

test("VAT penalty and progressive commission validate inputs", () => {
  const input = {taxDue:1000,lateRegistration:true,registrationPenalty:100,lateFilingRatePct:5,latePaymentMonths:2,latePaymentRatePctPerMonth:5};
  near(vatPenalty(input).total,250);
  assert.ok(Number.isNaN(vatPenalty({...input,taxDue:-1}).total));
  assert.ok(Number.isNaN(vatPenalty({...input,latePaymentMonths:Infinity}).total));
  const tiers = [{upTo:1000,ratePct:5},{upTo:Infinity,ratePct:10}];
  near(tieredCommission(1500,tiers).commission,100);
  assert.ok(Number.isNaN(tieredCommission(-1,tiers).commission));
  assert.ok(Number.isNaN(tieredCommission(1000,[{upTo:1000,ratePct:-5}]).commission));
  assert.ok(Number.isNaN(tieredCommission(1000,[tiers[0],tiers[0]]).commission));
});

test("impairment allocation, negative NRV and undefined share price", () => {
  const g = goodwillImpairment({cguCarryingAmount:1000,goodwillCarryingAmount:100,recoverableAmount:800});
  near(g.goodwillImpairmentAmount,100);
  near(g.otherAssetsImpairment,100);
  assert.ok(Number.isNaN(goodwillImpairment({cguCarryingAmount:100,goodwillCarryingAmount:200,recoverableAmount:50}).totalImpairment));
  const n = inventoryNrv({cost:100,sellingPrice:20,costToComplete:30,sellingCosts:10});
  near(n.nrv,-20);
  near(n.carryingValue,0);
  near(n.writeDown,100);
  assert.ok(Number.isNaN(inventoryNrv({cost:-1,sellingPrice:20,costToComplete:0,sellingCosts:0}).nrv));
  const m = {netIncome:10,peMultiple:10,ebitda:20,evEbitdaMultiple:5,netDebt:0,bookValue:50,pbMultiple:2,sharesOutstanding:10};
  near(marketMultiplesValuation(m).averagePrice,10);
  assert.ok(Number.isNaN(marketMultiplesValuation({...m,sharesOutstanding:0}).averagePrice));
});


test("VAT calculates inclusive and exclusive values and signed credit adjustments", () => {
  for (const [amount, mode, base, tax, total] of [
    [100, "exclusive", 100, 15, 115],
    [115, "inclusive", 100, 15, 115],
    [-100, "exclusive", -100, -15, -115],
    [-115, "inclusive", -100, -15, -115],
  ]) {
    const result = vat(amount, 15, mode);
    near(result.base, base);
    near(result.tax, tax);
    near(result.total, total);
    near(result.base + result.tax, result.total);
  }
  for (const mode of ["exclusive", "inclusive"]) {
    assert.deepEqual(vat(123.45, 0, mode), { base: 123.45, tax: 0, total: 123.45 });
    assert.deepEqual(vat(0, 15, mode), { base: 0, tax: 0, total: 0 });
  }
  near(vat(100, 100, "exclusive").total, 200);
  near(vat(200, 100, "inclusive").base, 100);
  near(vat(115.125, 15.125, "inclusive").total, 115.125);
});

test("VAT rejects invalid amounts, rates, mode and overflowing totals atomically", () => {
  const reject = (...args) => {
    const output = vat(...args);
    assert.deepEqual(Object.keys(output).sort(), ["base", "tax", "total"]);
    assert.ok(Object.values(output).every(Number.isNaN), JSON.stringify(args));
  };
  for (const mode of ["exclusive", "inclusive"]) {
    for (const rate of [-1, -100, 101, NaN, Infinity, -Infinity, "15", null, {}, []]) {
      reject(100, rate, mode);
    }
    for (const amount of [NaN, Infinity, -Infinity, "100", null, {}, []]) {
      reject(amount, 15, mode);
    }
  }
  for (const mode of ["invalid", undefined, null, {}, [], 0]) reject(100, 15, mode);
  reject(Number.MAX_VALUE, 100, "exclusive");
  reject(-Number.MAX_VALUE, 100, "exclusive");
});
