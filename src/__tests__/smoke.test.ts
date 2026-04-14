import { getMonthlyCost, getYearlyCost, getWasteScore, getDaysUntilRenewal, formatCurrency, generateId } from "../lib/store";
import { Subscription } from "../lib/types";

function makeSub(overrides: Partial<Subscription> = {}): Subscription {
  return {
    id: "test-1",
    name: "TestSub",
    cost: 10,
    frequency: "monthly",
    category: "Other",
    renewalDate: new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0],
    usageRating: 3,
    status: "active",
    createdAt: new Date().toISOString(),
    notes: "",
    ...overrides,
  };
}

// Cost calculations
const monthly = makeSub({ cost: 10, frequency: "monthly" });
console.assert(getMonthlyCost(monthly) === 10, "monthly cost passthrough");
console.assert(getYearlyCost(monthly) === 120, "monthly -> yearly");

const yearly = makeSub({ cost: 120, frequency: "yearly" });
console.assert(getMonthlyCost(yearly) === 10, "yearly -> monthly");
console.assert(getYearlyCost(yearly) === 120, "yearly cost passthrough");

const weekly = makeSub({ cost: 5, frequency: "weekly" });
console.assert(Math.abs(getMonthlyCost(weekly) - 21.65) < 0.01, "weekly -> monthly");
console.assert(getYearlyCost(weekly) === 260, "weekly -> yearly");

// Waste score
const highWaste = makeSub({ cost: 60, usageRating: 1 });
const lowWaste = makeSub({ cost: 3, usageRating: 5 });
console.assert(getWasteScore(highWaste) > getWasteScore(lowWaste), "high cost + low usage = higher waste");
console.assert(getWasteScore(highWaste) >= 0 && getWasteScore(highWaste) <= 100, "waste in range");
console.assert(getWasteScore(lowWaste) >= 0 && getWasteScore(lowWaste) <= 100, "waste in range");

// Renewal days
const future = makeSub({ renewalDate: new Date(Date.now() + 10 * 86400000).toISOString().split("T")[0] });
const daysUntil = getDaysUntilRenewal(future.renewalDate);
console.assert(daysUntil >= 9 && daysUntil <= 11, `renewal days: ${daysUntil}`);

// ID generation
const id1 = generateId();
const id2 = generateId();
console.assert(id1 !== id2, "IDs are unique");
console.assert(id1.startsWith("sub_"), "ID format");

// Currency formatting
console.assert(formatCurrency(9.99, "USD").includes("9.99"), "USD format");

console.log("All smoke tests passed.");
