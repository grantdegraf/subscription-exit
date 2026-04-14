# SubscriptionExit — One Pager

## Problem
The average consumer holds 12+ recurring subscriptions and wastes ~$240/year on services they rarely use. Most people don't audit their subscriptions until a bank statement shocks them. Existing tools like Trim require bank account linking, which creates friction and privacy concerns.

## Solution
SubscriptionExit is a private, on-device subscription audit tool. Users manually add their subscriptions, rate how much they use each one, and get an instant waste score that surfaces what to cancel first. When they cancel, savings are tracked automatically.

## Target User
Anyone with 3+ recurring subscriptions who wants to reduce spending without linking their bank account. Primary demographic: 25-45, budget-conscious, privacy-aware.

## Core Flow
1. Add subscriptions (quick-add or custom)
2. Rate usage for each (Never to Daily)
3. See waste scores — highest waste surfaces first
4. Cancel high-waste subscriptions
5. Watch savings accumulate

## Differentiation
- No bank linking required (privacy-first)
- Waste score algorithm combines cost + usage frequency
- All data stays on-device
- No account, no login, instant start

## Market Signal
- Google Trends: "cancel subscriptions" and "subscription management" surging (tax season audit spike, March 2026)
- Trim.com exists but is web-heavy with aggressive freemium upsell
- iOS-native clean UX gap confirmed
- Personal Finance app category growing 12-15% CAGR

## Monetization
- Paid upfront: $4.99
- No in-app purchases in v1
- Future: premium tier with bank sync, renewal alerts, family sharing

## Key Metrics to Track
- Downloads / week
- Subscriptions added per user (engagement signal)
- Cancellations per user (value delivery signal)
- Retention at Day 7, Day 30
- App Store rating

## Technical Stack
Next.js, TypeScript, Tailwind CSS, localStorage, PWA-ready, Vercel deployment
