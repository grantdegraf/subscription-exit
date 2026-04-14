"use client";
import { useState } from "react";
import { Subscription, CATEGORIES, COMMON_SUBSCRIPTIONS } from "@/lib/types";
import { generateId } from "@/lib/store";

interface Props {
  onAdd: (sub: Subscription) => void;
  onClose: () => void;
}

export default function AddSubscriptionModal({ onAdd, onClose }: Props) {
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [frequency, setFrequency] = useState<"monthly" | "yearly" | "weekly">("monthly");
  const [category, setCategory] = useState("Other");
  const [renewalDate, setRenewalDate] = useState(
    new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );
  const [usageRating, setUsageRating] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [notes, setNotes] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !cost) return;
    onAdd({
      id: generateId(),
      name: name.trim(),
      cost: parseFloat(cost),
      frequency,
      category,
      renewalDate,
      usageRating,
      status: "active",
      createdAt: new Date().toISOString(),
      notes,
    });
  }

  function handleQuickAdd(preset: (typeof COMMON_SUBSCRIPTIONS)[number]) {
    onAdd({
      id: generateId(),
      name: preset.name,
      cost: preset.cost,
      frequency: preset.frequency,
      category: preset.category,
      renewalDate,
      usageRating: 3,
      status: "active",
      createdAt: new Date().toISOString(),
      notes: "",
    });
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-label="Add subscription">
      <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Add Subscription</h2>
            <button onClick={onClose} aria-label="Close dialog" className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-3">Quick add a common subscription:</p>
            <div className="flex flex-wrap gap-2">
              {COMMON_SUBSCRIPTIONS.map((s) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleQuickAdd(s); }}
                  aria-label={`Quick add ${s.name} at $${s.cost} per month`}
                  className="px-3 py-1.5 bg-gray-100 hover:bg-indigo-50 hover:text-indigo-700 active:bg-indigo-100 rounded-full text-sm transition-colors cursor-pointer"
                >
                  {s.name}
                </button>
              ))}
            </div>
            <div className="border-t mt-4 pt-4">
              <p className="text-sm text-gray-500">Or add a custom subscription below:</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Netflix"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cost ($)</label>
                <input
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min="0"
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                  placeholder="9.99"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Billing Cycle</label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as "monthly" | "yearly" | "weekly")}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                >
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Next Renewal</label>
                <input
                  type="date"
                  value={renewalDate}
                  onChange={(e) => setRenewalDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                How much do you use this? <span className="text-gray-400 font-normal">({usageRating}/5)</span>
              </label>
              <div className="flex gap-2">
                {([1, 2, 3, 4, 5] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setUsageRating(r)}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                      usageRating === r
                        ? "bg-indigo-600 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {r === 1 ? "Never" : r === 2 ? "Rarely" : r === 3 ? "Sometimes" : r === 4 ? "Often" : "Daily"}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Shared with family"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
              >
                Add Subscription
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
