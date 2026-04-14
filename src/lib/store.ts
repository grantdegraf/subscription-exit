import { Capacitor } from "@capacitor/core";
import { Subscription, SavingsEntry } from "./types";

const STORAGE_KEY = "subscriptionexit_data";
const SAVINGS_KEY = "subscriptionexit_savings";
const SETTINGS_KEY = "subscriptionexit_settings";

export interface AppSettings {
  currency: string;
  monthlyBudget: number;
  renewalAlertDays: number;
}

const DEFAULT_SETTINGS: AppSettings = {
  currency: "USD",
  monthlyBudget: 200,
  renewalAlertDays: 3,
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function isNative(): boolean {
  return isBrowser() && Capacitor.isNativePlatform();
}

// Durable storage layer: uses Capacitor Preferences on native, localStorage on web.
// Capacitor Preferences writes to iOS UserDefaults which survives cache clears.
// Reads are synchronous from a memory cache that's populated on first load.
// Writes are fire-and-forget async to Preferences, with localStorage as immediate fallback.

const memoryCache: Record<string, string> = {};
let cacheWarmed = false;

function warmCache(): void {
  if (cacheWarmed || !isBrowser()) return;
  // Eagerly load from localStorage (synchronous, always available)
  for (const key of [STORAGE_KEY, SAVINGS_KEY, SETTINGS_KEY]) {
    try {
      const val = localStorage.getItem(key);
      if (val) memoryCache[key] = val;
    } catch { /* ignore */ }
  }
  cacheWarmed = true;

  // If native, also populate from Preferences (async, more durable)
  if (isNative()) {
    import("@capacitor/preferences").then(({ Preferences }) => {
      for (const key of [STORAGE_KEY, SAVINGS_KEY, SETTINGS_KEY]) {
        Preferences.get({ key }).then(({ value }) => {
          if (value && !memoryCache[key]) {
            memoryCache[key] = value;
            // Also sync back to localStorage for immediate access
            try { localStorage.setItem(key, value); } catch { /* ignore */ }
          }
        });
      }
    });
  }
}

function readKey(key: string): string | null {
  if (!isBrowser()) return null;
  warmCache();
  return memoryCache[key] || null;
}

function writeKey(key: string, value: string): void {
  if (!isBrowser()) return;
  memoryCache[key] = value;
  try { localStorage.setItem(key, value); } catch { /* ignore */ }
  // Also persist to Capacitor Preferences (durable, async)
  if (isNative()) {
    import("@capacitor/preferences").then(({ Preferences }) => {
      Preferences.set({ key, value });
    });
  }
}

export function loadSubscriptions(): Subscription[] {
  try {
    const raw = readKey(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveSubscriptions(subs: Subscription[]): void {
  writeKey(STORAGE_KEY, JSON.stringify(subs));
}

export function loadSavings(): SavingsEntry[] {
  try {
    const raw = readKey(SAVINGS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveSavingsEntries(entries: SavingsEntry[]): void {
  writeKey(SAVINGS_KEY, JSON.stringify(entries));
}

export function loadSettings(): AppSettings {
  try {
    const raw = readKey(SETTINGS_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings): void {
  writeKey(SETTINGS_KEY, JSON.stringify(settings));
}

export function generateId(): string {
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function getMonthlyCost(sub: Subscription): number {
  if (sub.frequency === "yearly") return sub.cost / 12;
  if (sub.frequency === "weekly") return sub.cost * 4.33;
  return sub.cost;
}

export function getYearlyCost(sub: Subscription): number {
  if (sub.frequency === "monthly") return sub.cost * 12;
  if (sub.frequency === "weekly") return sub.cost * 52;
  return sub.cost;
}

export function getDaysUntilRenewal(renewalDate: string): number {
  const now = new Date();
  const renewal = new Date(renewalDate);
  now.setHours(0, 0, 0, 0);
  renewal.setHours(0, 0, 0, 0);
  const diff = renewal.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getWasteScore(sub: Subscription): number {
  const monthly = getMonthlyCost(sub);
  const costWeight = Math.min(monthly / 30, 1) * 50;
  const usageWeight = ((5 - sub.usageRating) / 4) * 50;
  return Math.round(costWeight + usageWeight);
}

const CURRENCY_LOCALES: Record<string, string> = {
  USD: "en-US",
  EUR: "de-DE",
  GBP: "en-GB",
  ZAR: "en-ZA",
  CAD: "en-CA",
  AUD: "en-AU",
};

export function formatCurrency(amount: number, currency: string = "USD"): string {
  const locale = CURRENCY_LOCALES[currency] || "en-US";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}
