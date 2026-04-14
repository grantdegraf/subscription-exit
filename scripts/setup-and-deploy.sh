#!/bin/bash
set -e

echo "=== Step 1: Install dependencies ==="
npm install
echo "Done."

echo ""
echo "=== Step 2: Create GitHub repo and push ==="
if command -v gh &> /dev/null; then
  git add -A
  git commit -m "Initial commit: SubscriptionExit v1.0.0"
  gh repo create subscription-exit --public --source=. --remote=origin --push
  echo "GitHub repo created and code pushed."
else
  echo "GitHub CLI (gh) not found."
  echo "Install it with: brew install gh"
  echo "Then authenticate: gh auth login"
  echo ""
  echo "Or push manually:"
  echo "  git add -A"
  echo "  git commit -m 'Initial commit: SubscriptionExit v1.0.0'"
  echo "  gh repo create subscription-exit --public --source=. --remote=origin --push"
fi

echo ""
echo "=== Step 3: Deploy to Vercel ==="
if command -v vercel &> /dev/null || npx vercel --version &> /dev/null; then
  npx vercel --yes
  echo "Vercel preview deployed."
else
  echo "Install Vercel CLI: npm i -g vercel"
  echo "Then run: vercel --yes"
fi

echo ""
echo "Done. Run 'npm run build:ios' next to prepare for Xcode."
