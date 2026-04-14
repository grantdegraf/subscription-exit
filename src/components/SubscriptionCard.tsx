"use client";
import { Subscription } from "@/lib/types";
import { getMonthlyCost, getYearlyCost, getDaysUntilRenewal, getWasteScore, formatCurrency } from "@/lib/store";

interface Props {
  subscription: Subscription;
  onCancel: (id: string) => void;
  onReactivate: (id: string) => void;
  onDelete: (id: string) => void;
  currency: string;
  renewalAlertDays?: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  Streaming: "bg-purple-100 text-purple-700",
  Music: "bg-pink-100 text-pink-700",
  Productivity: "bg-blue-100 text-blue-700",
  Fitness: "bg-green-100 text-green-700",
  "Food Delivery": "bg-orange-100 text-orange-700",
  "Cloud Storage": "bg-cyan-100 text-cyan-700",
  "News & Media": "bg-yellow-100 text-yellow-700",
  Gaming: "bg-red-100 text-red-700",
  Finance: "bg-emerald-100 text-emerald-700",
  Shopping: "bg-amber-100 text-amber-700",
  Education: "bg-indigo-100 text-indigo-700",
  Social: "bg-rose-100 text-rose-700",
  Other: "bg-gray-100 text-gray-700",
};

export default function SubscriptionCard({ subscription: sub, onCancel, onReactivate, onDelete, currency, renewalAlertDays = 3 }: Props) {
  const monthly = getMonthlyCost(sub);
  const yearly = getYearlyCost(sub);
  const daysUntil = getDaysUntilRenewal(sub.renewalDate);
  const wasteScore = getWasteScore(sub);
  const isActive = sub.status === "active";
  const colorClass = CATEGORY_COLORS[sub.category] || CATEGORY_COLORS.Other;
  const isRenewalSoon = isActive && daysUntil >= 0 && daysUntil <= renewalAlertDays;

  const wasteColor =
    wasteScore >= 70 ? "text-red-600 bg-red-50" : wasteScore >= 40 ? "text-amber-600 bg-amber-50" : "text-green-600 bg-green-50";
  const wasteLabel = wasteScore >= 70 ? "Cut this" : wasteScore >= 40 ? "Review" : "Keep";

  return (
    <div role="article" aria-label={`${sub.name}, ${formatCurrency(sub.cost, currency)} per ${sub.frequency === "monthly" ? "month" : sub.frequency === "yearly" ? "year" : "week"}, ${isActive ? `waste score ${wasteScore}` : "cancelled"}`} className={`rounded-xl border p-4 transition-all ${isRenewalSoon ? "bg-amber-50 border-amber-300 hover:shadow-md" : isActive ? "bg-white border-gray-200 hover:shadow-md" : "bg-gray-50 border-gray-200 opacity-75"}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`font-semibold text-gray-900 truncate ${!isActive ? "line-through" : ""}`}>{sub.name}</h3>
            {!isActive && (
              <span className="px-2 py-0.5 bg-gray-200 text-gray-600 rounded-full text-xs font-medium">Cancelled</span>
            )}
          </div>
          <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>{sub.category}</span>
        </div>
        <div className="text-right ml-3">
          <div className="text-lg font-bold text-gray-900">{formatCurrency(sub.cost, currency)}</div>
          <div className="text-xs text-gray-500">/{sub.frequency === "monthly" ? "mo" : sub.frequency === "yearly" ? "yr" : "wk"}</div>
        </div>
      </div>

      {isActive && (
        <div className="flex items-center gap-3 mb-3">
          <div className={`px-2 py-1 rounded-lg text-xs font-semibold ${wasteColor}`}>
            {wasteLabel} ({wasteScore}/100)
          </div>
          <div className="text-xs text-gray-500">
            {formatCurrency(monthly, currency)}/mo &middot; {formatCurrency(yearly, currency)}/yr
          </div>
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-3">
          {isActive && (
            <>
              <span className={isRenewalSoon ? "text-amber-700 font-semibold" : ""}>
                Renewal: {daysUntil <= 0 ? "Overdue" : isRenewalSoon ? `${daysUntil}d \u2014 renewing soon!` : `${daysUntil}d`}
              </span>
              <span>Usage: {"*".repeat(sub.usageRating)}{"*".repeat(5 - sub.usageRating).replace(/\*/g, "\u00B7")}</span>
            </>
          )}
          {sub.notes && <span className="italic truncate max-w-[140px]">{sub.notes}</span>}
        </div>
        <div className="flex gap-1 ml-2">
          {isActive ? (
            <button
              onClick={() => onCancel(sub.id)}
              aria-label={`Cancel ${sub.name} subscription`}
              className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
          ) : (
            <button
              onClick={() => onReactivate(sub.id)}
              aria-label={`Reactivate ${sub.name} subscription`}
              className="px-3 py-1.5 bg-green-50 text-green-600 hover:bg-green-100 rounded-lg font-medium transition-colors"
            >
              Reactivate
            </button>
          )}
          <button
            onClick={() => onDelete(sub.id)}
            aria-label={`Delete ${sub.name}`}
            className="px-2 py-1.5 text-gray-400 hover:text-red-500 transition-colors"
            title="Delete"
          >
            &times;
          </button>
        </div>
      </div>
    </div>
  );
}
