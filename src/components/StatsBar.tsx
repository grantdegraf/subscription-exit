"use client";
import { Subscription } from "@/lib/types";
import { SavingsEntry } from "@/lib/types";
import { getMonthlyCost, formatCurrency } from "@/lib/store";

interface Props {
  subscriptions: Subscription[];
  savings: SavingsEntry[];
  currency: string;
  monthlyBudget: number;
}

export default function StatsBar({ subscriptions, savings, currency, monthlyBudget }: Props) {
  const active = subscriptions.filter((s) => s.status === "active");
  const totalMonthly = active.reduce((sum, s) => sum + getMonthlyCost(s), 0);
  const totalYearly = totalMonthly * 12;
  const totalSaved = savings.reduce((sum, s) => sum + s.monthlySaved, 0);
  const budgetUsed = monthlyBudget > 0 ? (totalMonthly / monthlyBudget) * 100 : 0;
  const budgetColor = budgetUsed > 100 ? "bg-red-500" : budgetUsed > 75 ? "bg-amber-500" : "bg-green-500";

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="text-sm text-gray-500 mb-1">Monthly Spend</div>
        <div className="text-2xl font-bold text-gray-900">{formatCurrency(totalMonthly, currency)}</div>
        <div className="text-xs text-gray-400 mt-1">{active.length} active subscriptions</div>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="text-sm text-gray-500 mb-1">Yearly Projection</div>
        <div className="text-2xl font-bold text-gray-900">{formatCurrency(totalYearly, currency)}</div>
        <div className="text-xs text-gray-400 mt-1">{formatCurrency(totalYearly / 365, currency)}/day</div>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="text-sm text-gray-500 mb-1">Monthly Savings</div>
        <div className="text-2xl font-bold text-green-600">{formatCurrency(totalSaved, currency)}</div>
        <div className="text-xs text-gray-400 mt-1">{formatCurrency(totalSaved * 12, currency)}/yr saved</div>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="text-sm text-gray-500 mb-1">Budget Usage</div>
        <div className="text-2xl font-bold text-gray-900">{Math.round(budgetUsed)}%</div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div className={`h-2 rounded-full transition-all ${budgetColor}`} style={{ width: `${Math.min(budgetUsed, 100)}%` }} />
        </div>
      </div>
    </div>
  );
}
