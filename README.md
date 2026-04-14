# SubscriptionExit

**Find forgotten subscriptions. Cancel what you don't use. Track your savings.**

SubscriptionExit is a privacy-first subscription audit tool. Add your recurring charges, see a waste score for each one, cancel the high-waste ones, and track how much you save over time.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- **Waste Score**: Each subscription scored 0-100 based on cost vs. usage frequency
- **Quick Add**: 15 common subscriptions pre-loaded for fast entry
- **Savings Tracker**: Automatic tracking when you cancel a subscription
- **Budget Monitor**: Set a monthly budget and see usage percentage
- **Renewal Alerts**: Configurable warning when subscriptions are about to renew
- **Privacy First**: All data stored locally on your device — nothing leaves your device
- **iOS Ready**: Capacitor integration for native iOS App Store submission
- **Accessible**: Full VoiceOver/screen reader support with aria labels

## Tech Stack

- Next.js 16 (App Router, static export)
- TypeScript
- Tailwind CSS 4
- Capacitor 7 (iOS native wrapper)
- Capacitor Preferences (durable native storage)
- No backend, no auth, no external APIs

## Project Structure

```
src/
  app/
    page.tsx              # Landing page
    dashboard/page.tsx    # Main app — subscription list, stats, management
    settings/page.tsx     # Preferences, data export/import
    privacy/page.tsx      # Privacy policy (required for App Store)
    support/page.tsx      # Support & FAQ (required for App Store)
  components/
    AddSubscriptionModal.tsx
    SubscriptionCard.tsx
    StatsBar.tsx
    NativeInit.tsx        # Capacitor native initialization
  lib/
    types.ts              # Type definitions and constants
    store.ts              # Storage layer (Preferences on native, localStorage on web)
    native.ts             # Native platform helpers (haptics, status bar, splash)
  __tests__/
    smoke.test.ts         # Core logic smoke tests
metadata/
  app.json                # App metadata
docs/
  feature_manifest.md
  one_pager.md
  monetization.md
app-store-assets/
  app-store-listing.json  # Complete App Store Connect metadata
  icons/                  # All 13 required Apple icon sizes
  screenshots/            # 16 screenshots (4 per device size)
capacitor.config.ts       # Capacitor iOS configuration
scripts/
  setup-and-deploy.sh     # GitHub + Vercel setup script
```

## Building for Web

```bash
npm run build
```

Outputs static files to `out/` directory. Deploy to Vercel:

```bash
npx vercel --prod --yes
```

## Building for iOS

```bash
npm run build:ios    # Build + sync to iOS project
npm run open:ios     # Open in Xcode
```

Prerequisites: macOS with Xcode installed, `npx cap add ios` run once.

## Testing

```bash
npm test             # Run smoke tests
```

## App Store Submission

All assets are in `app-store-assets/`:

- **Icons**: 13 sizes from 20x20 to 1024x1024
- **Screenshots**: 4 screenshots for each device size (6.7", 6.5", 5.5", iPad 12.9")
- **Listing**: Complete metadata in `app-store-listing.json`
- **Privacy Policy**: Served at `/privacy`
- **Support**: Served at `/support`

## App Factory Pipeline

This app was built as part of the App Factory pipeline.

- **Idea ID**: idea-20260329-001
- **Score**: 93.0 (highest eligible first-wave candidate)
- **Channel**: Personal Finance
- **Monetization**: Paid upfront $4.99
