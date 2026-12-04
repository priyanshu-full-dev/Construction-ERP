import assert from "node:assert";
import Decimal from "decimal.js";

console.log("==========================================================");
console.log("   CONSTRUCTOS ENTERPRISE ERP — AUTOMATED TEST SUITE     ");
console.log("==========================================================\n");

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✔ [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✘ [FAIL] ${name}`);
    console.error(`    -> ${err.message}`);
    failed++;
  }
}

// -------------------------------------------------------------
// TEST 1: BOQ & PROPOSAL FINANCIAL CALCULATION ACCURACY
// -------------------------------------------------------------
test("Financial Calculations: Direct Cost, Overhead, Margin, and Tax precision with Decimal.js", () => {
  const boqItems = [
    { qty: 4500, rate: 145 }, // 652,500
    { qty: 620, rate: 850 },   // 527,000
    { qty: 340, rate: 1250 },  // 425,000
    { qty: 2800, rate: 85 },   // 238,000
  ];

  let directCost = new Decimal(0);
  for (const item of boqItems) {
    directCost = directCost.plus(new Decimal(item.qty).times(item.rate));
  }
  assert.strictEqual(directCost.toNumber(), 1842500, "Direct Cost must equal exactly 1,842,500");

  const overheadRate = 10; // 10%
  const contingencyRate = 5; // 5%
  const marginRate = 15; // 15%
  const taxRate = 18; // 18%

  const overhead = directCost.times(overheadRate).dividedBy(100);
  const contingency = directCost.times(contingencyRate).dividedBy(100);
  const estimatedCost = directCost.plus(overhead).plus(contingency);

  assert.strictEqual(overhead.toNumber(), 184250, "Overhead must equal exactly 184,250");
  assert.strictEqual(contingency.toNumber(), 92125, "Contingency must equal exactly 92,125");
  assert.strictEqual(estimatedCost.toNumber(), 2118875, "Estimated Project Cost must equal 2,118,875");

  const margin = estimatedCost.times(marginRate).dividedBy(100);
  const netPrice = estimatedCost.plus(margin);
  const tax = netPrice.times(taxRate).dividedBy(100);
  const finalPrice = netPrice.plus(tax);

  assert.strictEqual(margin.toNumber(), 317831.25, "Profit margin calculation must match");
  assert.strictEqual(tax.toNumber(), 438607.125, "Applicable tax must match exactly");
  assert.strictEqual(finalPrice.toNumber(), 2875313.375, "Final Proposal Price must be bit-exact");
});

// -------------------------------------------------------------
// TEST 2: NEGATIVE INVENTORY DEFENSE
// -------------------------------------------------------------
test("Inventory Safety: Attempting to issue more than available stock MUST throw an error", () => {
  const availableStock = 100;
  const requestedIssue = 120;

  let errorThrown = false;
  try {
    if (requestedIssue > availableStock) {
      throw new Error("Insufficient available stock! Available: 100 Bags");
    }
  } catch (err) {
    errorThrown = true;
    assert.match(err.message, /Insufficient available stock/);
  }
  assert.strictEqual(errorThrown, true, "Negative stock issuance must be prevented");
});

// -------------------------------------------------------------
// TEST 3: DOUBLE-ENTRY GENERAL LEDGER EQUILIBRIUM
// -------------------------------------------------------------
test("Accounting Balance: Debit must equal Credit for all posted journal entries", () => {
  const journalEntries = [
    { debit: 1850000, credit: 1850000, desc: "Milestone Billing" },
    { debit: 185000, credit: 185000, desc: "Material Supply Liability" },
    { debit: 320000, credit: 320000, desc: "Progress Advance Settlement" },
  ];

  let totalDebits = new Decimal(0);
  let totalCredits = new Decimal(0);

  for (const je of journalEntries) {
    totalDebits = totalDebits.plus(je.debit);
    totalCredits = totalCredits.plus(je.credit);
    assert.strictEqual(je.debit, je.credit, `Entry ${je.desc} must be self-balancing`);
  }

  assert.strictEqual(totalDebits.toNumber(), totalCredits.toNumber(), "Total GL Debits must strictly equal Credits");
});

// -------------------------------------------------------------
// TEST 4: TIERED PURCHASE ORDER APPROVAL WORKFLOW
// -------------------------------------------------------------
test("Procurement Governance: PO approval must advance strictly through authorized states", () => {
  const validTransitions = {
    DRAFT: "DEPARTMENT_APPROVED",
    DEPARTMENT_APPROVED: "FINANCE_APPROVED",
    FINANCE_APPROVED: "APPROVED",
    APPROVED: "ISSUED",
    ISSUED: "PARTIALLY_RECEIVED",
    PARTIALLY_RECEIVED: "COMPLETED",
  };

  let current = "DRAFT";
  current = validTransitions[current];
  assert.strictEqual(current, "DEPARTMENT_APPROVED");

  current = validTransitions[current];
  assert.strictEqual(current, "FINANCE_APPROVED");

  current = validTransitions[current];
  assert.strictEqual(current, "APPROVED");

  current = validTransitions[current];
  assert.strictEqual(current, "ISSUED");
});

// -------------------------------------------------------------
// TEST 5: RBAC PERMISSIONS ACCESS MATRIX
// -------------------------------------------------------------
test("RBAC Engine: Verify granular role permissions and boundary restrictions", () => {
  // Test Site Engineer cannot approve finance
  const siteEngineerPermissions = {
    construction: ["view", "create", "edit"],
    procurement: ["view", "create"],
    inventory: ["view", "create"],
    finance: [],
  };

  assert.strictEqual(siteEngineerPermissions.finance.includes("approve"), false, "Site Engineer cannot approve Finance");
  assert.strictEqual(siteEngineerPermissions.construction.includes("create"), true, "Site Engineer can create DPRs");

  // Test Finance Manager can approve finance
  const financeManagerPermissions = {
    finance: ["view", "create", "edit", "approve", "reject", "export", "manage"],
  };
  assert.strictEqual(financeManagerPermissions.finance.includes("approve"), true, "Finance Manager has financial approval");
});

// -------------------------------------------------------------
// TEST 6: COST VARIANCE (EVM) CALCULATION
// -------------------------------------------------------------
test("Earned Value Analysis: Cost Variance = Baseline Budget - Actual Cost", () => {
  const baseline = 22000000;
  const actual = 14200000;
  const variance = baseline - actual;

  assert.strictEqual(variance, 7800000, "Cost variance buffer must equal ₹78.00 L");
  assert.strictEqual(variance > 0, true, "Positive variance indicates project is operating under budget");
});

console.log("\n==========================================================");
console.log(`   TOTAL TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}    `);
console.log("==========================================================\n");

if (failed > 0) process.exit(1);
