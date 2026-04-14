"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Subscription, SavingsEntry, ViewMode } from "@/lib/types";
import {
  loadSubscriptions, saveSubscriptions, loadSavings, saveSavingsEntries,
  loadSettings, getMonthlyCost, getWasteScore, formatCurrency,
} from "@/lib/store";
import { hapticLight, hapticMedium, hapticSuccess, hapticWarning } from "@/lib/native";
import StatsBar from "@/components/StatsBar";
import SubscriptionCard from "@/components/SubscriptionCard";
import AddSubscriptionModal from "@/components/AddSubscriptionModal";

export default function Dashboard() {
  const [subs, setSubs] = useState<Subscription[]>([]);
  const [savings, setSavings] = useState<SavingsEntry[]>([]);
  const [settings, setSettings] = useState(loadSettings());
  const [showAdd, setShowAdd] = useState(false);
  const [view, setView] = useState<ViewMode>("active");
  const [sortBy, setSortBy] = useState<"waste" | "cost" | "renewal" | "name">("waste");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setSubs(loadSubscriptions());
    setSavings(loadSavings());
    setSettings(loadSettings());
    setMounted(true);
  }, []);

  const persist = useCallback((updated: Subscription[]) => {
    setSubs(updated);
    saveSubscriptions(updated);
  }, []);

  function handleAdd(sub: Subscription) {
    persist([...subs, sub]);
    setShowAdd(false);
    hapticSuccess();
  }

  function handleCancel(id: string) {
    const sub = subs.find((s) => s.id === id);
    if (!sub) return;
    const monthly = getMonthlyCost(sub);
    const savingsText = formatCurrency(monthly, settings.currency);
    if (!confirm(`Cancel "${sub.name}"?\n\nThis will save you ${savingsText}/month. You can reactivate it later.`)) return;
    hapticMedium();
    const newSavings: SavingsEntry = {
      subscriptionId: id, name: sub.name, monthlySaved: monthly, cancelledAt: new Date().toISOString(),
    };
    const updatedSavings = [...savings, newSavings];
    setSavings(updatedSavings);
    saveSavingsEntries(updatedSavings);
    persist(subs.map((s) => (s.id === id ? { ...s, status: "cancelled" as const } : s)));
  }

  function handleReactivate(id: string) {
    const sub = subs.find((s) => s.id === id);
    if (!sub) return;
    if (!confirm(`Reactivate "${sub.name}"?`)) return;
    hapticLight();
    const updatedSavings = savings.filter((s) => s.subscriptionId !== id);
    setSavings(updatedSavings);
    saveSavingsEntries(updatedSavings);
    persist(subs.map((s) => (s.id === id ? { ...s, status: "active" as const } : s)));
  }

  function handleDelete(id: string) {
    const sub = subs.find((s) => s.id === id);
    if (!sub) return;
    if (!confirm(`Permanently delete "${sub.name}"?\n\nThis cannot be undone.`)) return;
    hapticWarning();
    const updatedSavings = savings.filter((s) => s.subscriptionId !== id);
    setSavings(updatedSavings);
    saveSavingsEntries(updatedSavings);
    persist(subs.filter((s) => s.id !== id));
  }

  const filtered = subs.filter((s) => {
    if (view === "active") return s.status === "active";
    if (view === "cancelled") return s.status === "cancelled";
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "waste") return getWasteScore(b) - getWasteScore(a);
    if (sortBy === "cost") return getMonthlyCost(b) - getMonthlyCost(a);
    if (sortBy === "renewal") return new Date(a.renewalDate).getTime() - new Date(b.renewalDate).getTime();
    return a.name.localeCompare(b.name);
  });

  if (!mounted) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="text-gray-400">Loading...</div></div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">SubscriptionExit</h1>
            <p className="text-sm text-gray-500">Find what to cut. Keep what matters.</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/settings" className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">Settings</Link>
            <button
              onClick={() => setShowAdd(true)}
              aria-label="Add new subscription"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium transition-colors"
            >
              + Add
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        <StatsBar subscriptions={subs} savings={savings} currency={settings.currency} monthlyBudget={settings.monthlyBudget} />

        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-1 bg-white rounded-lg border border-gray-200 p-1" role="tablist" aria-label="Filter subscriptions">
            {(["active", "cancelled", "all"] as ViewMode[]).map((v) => (
              <button
                key={v}
                role="tab"
                aria-selected={view === v}
                aria-label={`Show ${v} subscriptions`}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  view === v ? "bg-indigo-600 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {v.charAt(0).toUpperCase() + v.slice(1)}
                <span className="ml-1 text-xs opacity-75">
                  ({subs.filter((s) => v === "all" ? true : s.status === v).length})
                </span>
              </button>
            ))}
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort subscriptions by"
            className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-600 bg-white"
          >
            <option value="waste">Sort: Waste Score</option>
            <option value="cost">Sort: Cost</option>
            <option value="renewal">Sort: Renewal Date</option>
            <option value="name">Sort: Name</option>
          </select>
        </div>

        {sorted.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <div className="text-4xl mb-4">
              {view === "cancelled" ? "\u2705" : "\u{1F4B3}"}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {view === "cancelled" ? "No cancelled subscriptions yet" : "No subscriptions added yet"}
            </h3>
            <p className="text-gray-500 mb-4 max-w-sm mx-auto">
              {view === "cancelled"
                ? "When you cancel subscriptions, they'll appear here with your savings tracked."
                : "Add your subscriptions to see where your money goes and what you can cut."}
            </p>
            {view !== "cancelled" && (
              <button
                onClick={() => setShowAdd(true)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium"
              >
                Add Your First Subscription
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {sorted.map((sub) => (
              <SubscriptionCard
                key={sub.id}
                subscription={sub}
                onCancel={handleCancel}
                onReactivate={handleReactivate}
                onDelete={handleDelete}
                currency={settings.currency}
                renewalAlertDays={settings.renewalAlertDays}
              />
            ))}
          </div>
        )}
      </main>

      {showAdd && <AddSubscriptionModal onAdd={handleAdd} onClose={() => setShowAdd(false)} />}
    </div>
  );
}
