export interface Subscription {
  id: string;
  name: string;
  cost: number;
  frequency: "monthly" | "yearly" | "weekly";
  category: string;
  renewalDate: string;
  usageRating: 1 | 2 | 3 | 4 | 5;
  status: "active" | "cancelled" | "paused";
  createdAt: string;
  notes: string;
}

export interface SavingsEntry {
  subscriptionId: string;
  name: string;
  monthlySaved: number;
  cancelledAt: string;
}

export type SortField = "cost" | "renewalDate" | "usageRating" | "name";
export type ViewMode = "all" | "active" | "cancelled";

export const CATEGORIES = [
  "Streaming",
  "Music",
  "Productivity",
  "Fitness",
  "Food Delivery",
  "Cloud Storage",
  "News & Media",
  "Gaming",
  "Finance",
  "Shopping",
  "Education",
  "Social",
  "Other",
] as const;

export const COMMON_SUBSCRIPTIONS = [
  { name: "Netflix", cost: 15.49, category: "Streaming", frequency: "monthly" as const },
  { name: "Spotify", cost: 11.99, category: "Music", frequency: "monthly" as const },
  { name: "Amazon Prime", cost: 14.99, category: "Shopping", frequency: "monthly" as const },
  { name: "Disney+", cost: 13.99, category: "Streaming", frequency: "monthly" as const },
  { name: "YouTube Premium", cost: 13.99, category: "Streaming", frequency: "monthly" as const },
  { name: "Apple One", cost: 19.95, category: "Productivity", frequency: "monthly" as const },
  { name: "ChatGPT Plus", cost: 20.0, category: "Productivity", frequency: "monthly" as const },
  { name: "Hulu", cost: 17.99, category: "Streaming", frequency: "monthly" as const },
  { name: "iCloud+", cost: 2.99, category: "Cloud Storage", frequency: "monthly" as const },
  { name: "Paramount+", cost: 12.99, category: "Streaming", frequency: "monthly" as const },
  { name: "HBO Max", cost: 16.99, category: "Streaming", frequency: "monthly" as const },
  { name: "Peloton", cost: 13.99, category: "Fitness", frequency: "monthly" as const },
  { name: "DoorDash DashPass", cost: 9.99, category: "Food Delivery", frequency: "monthly" as const },
  { name: "Adobe Creative Cloud", cost: 59.99, category: "Productivity", frequency: "monthly" as const },
  { name: "Grammarly", cost: 12.0, category: "Productivity", frequency: "monthly" as const },
];
