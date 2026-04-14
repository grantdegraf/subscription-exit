# SubscriptionExit — Feature Manifest

## Core Features (MVP v1.0)

### Subscription Management
- Add subscriptions manually with name, cost, billing cycle, category, renewal date, usage rating, and notes
- Quick-add panel with 15 pre-populated common subscriptions (Netflix, Spotify, etc.)
- Mark subscriptions as cancelled or reactivate them
- Delete subscriptions permanently

### Waste Score Algorithm
- Each active subscription receives a waste score (0-100) based on:
  - Cost weight (50%): higher monthly cost = higher waste potential
  - Usage weight (50%): lower self-reported usage = higher waste signal
- Subscriptions labeled "Cut this" (70+), "Review" (40-69), or "Keep" (0-39)
- Default sort surfaces highest-waste subscriptions first

### Financial Dashboard
- Monthly spend total across all active subscriptions
- Yearly projection with daily cost breakdown
- Monthly savings tracker (accumulates as subscriptions are cancelled)
- Budget usage bar with configurable monthly budget target
- Color-coded budget indicator (green/amber/red)

### Savings Tracker
- Automatic savings calculation when a subscription is cancelled
- Cumulative monthly and yearly savings display
- Reactivation reverses the savings entry

### Filtering & Sorting
- View modes: Active, Cancelled, All
- Sort by: Waste Score, Cost, Renewal Date, Name
- Category badges with color coding (13 categories)

### Settings
- Currency selection (USD, EUR, GBP, ZAR, CAD, AUD)
- Monthly budget target
- Renewal alert threshold (days before)
- Data export (JSON backup)
- Data import (JSON restore)
- Clear all data

### Privacy & Data
- All data stored in browser localStorage
- Zero network requests for user data
- No account, no login, no tracking
- PWA manifest for home screen installation
