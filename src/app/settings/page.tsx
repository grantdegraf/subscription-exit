"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { loadSettings, saveSettings, loadSubscriptions, saveSubscriptions, loadSavings, saveSavingsEntries, AppSettings } from "@/lib/store";

export default function Settings() {
  const [settings, setSettings] = useState<AppSettings>({ currency: "USD", monthlyBudget: 200, renewalAlertDays: 3 });
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setSettings(loadSettings());
    setMounted(true);
  }, []);

  function handleSave() {
    saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleExport() {
    const subs = loadSubscriptions();
    const savings = loadSavings();
    const data = JSON.stringify({ subscriptions: subs, savings, settings, exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `subscriptionexit-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        if (data.subscriptions) saveSubscriptions(data.subscriptions);
        if (data.savings) saveSavingsEntries(data.savings);
        if (data.settings) {
          saveSettings(data.settings);
          setSettings(data.settings);
        }
        alert("Data imported successfully. Refresh the dashboard to see changes.");
      } catch {
        alert("Invalid backup file.");
      }
    };
    reader.readAsText(file);
  }

  function handleClearAll() {
    if (confirm("This will delete all your subscription data. Are you sure?")) {
      saveSubscriptions([]);
      saveSavingsEntries([]);
      alert("All data cleared.");
    }
  }

  if (!mounted) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="text-gray-400">Loading...</div></div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/dashboard" className="text-gray-400 hover:text-gray-600">&larr; Back</Link>
          <h1 className="text-xl font-bold text-gray-900">Settings</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        <section className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Preferences</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
              <select
                value={settings.currency}
                onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (&euro;)</option>
                <option value="GBP">GBP (&pound;)</option>
                <option value="ZAR">ZAR (R)</option>
                <option value="CAD">CAD (C$)</option>
                <option value="AUD">AUD (A$)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Budget</label>
              <input
                type="number"
                min="0"
                value={settings.monthlyBudget}
                onChange={(e) => setSettings({ ...settings, monthlyBudget: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Renewal Alert (days before)</label>
              <input
                type="number"
                min="1"
                max="30"
                value={settings.renewalAlertDays}
                onChange={(e) => setSettings({ ...settings, renewalAlertDays: parseInt(e.target.value) || 3 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900"
              />
            </div>
            <button
              onClick={handleSave}
              className={`w-full py-2.5 rounded-lg font-medium transition-colors ${
                saved ? "bg-green-600 text-white" : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              {saved ? "Saved!" : "Save Settings"}
            </button>
          </div>
        </section>

        <section className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Data Management</h2>
          <div className="space-y-3">
            <button onClick={handleExport} className="w-full py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">
              Export Backup (JSON)
            </button>
            <label className="block w-full py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium text-center cursor-pointer">
              Import Backup
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
            <button onClick={handleClearAll} className="w-full py-2.5 border border-red-200 rounded-lg text-red-600 hover:bg-red-50 font-medium">
              Clear All Data
            </button>
          </div>
        </section>

        <section className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">About</h2>
          <p className="text-sm text-gray-500">
            SubscriptionExit v1.0.0 &mdash; Find forgotten subscriptions. Cancel what you don&apos;t use. Track your savings.
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Your data stays on your device. Nothing is sent to any server.
          </p>
        </section>
      </main>
    </div>
  );
}
