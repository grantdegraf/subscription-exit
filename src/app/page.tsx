import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <header className="max-w-5xl mx-auto px-4 py-6 flex items-center justify-between">
        <div className="text-xl font-bold text-indigo-600">SubscriptionExit</div>
        <Link href="/dashboard" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium transition-colors">
          Open App
        </Link>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-12 pb-12 text-center">
        <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-4">
          Stop paying for what you don&apos;t use
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
          Find subscriptions you forgot about.{" "}
          <span className="text-indigo-600">Cancel them.</span>
        </h1>

        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          The average person wastes $240/year on unused subscriptions. SubscriptionExit helps you audit every recurring charge, score what to cut, and track your savings.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Link href="/dashboard" className="px-8 py-3.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 text-lg font-semibold transition-colors shadow-lg shadow-indigo-200">
            Start Your Audit &rarr;
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-left max-w-3xl mx-auto">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-3xl mb-3">{"\u{1F4CB}"}</div>
            <h3 className="font-semibold text-gray-900 mb-2">Add Your Subscriptions</h3>
            <p className="text-sm text-gray-500">Quick-add common services or enter custom ones. Track cost, billing cycle, and how much you actually use each one.</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-3xl mb-3">{"\u{1F6A8}"}</div>
            <h3 className="font-semibold text-gray-900 mb-2">See Your Waste Score</h3>
            <p className="text-sm text-gray-500">Each subscription gets a waste score based on cost vs. usage. High-waste items surface first so you know exactly what to cut.</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="text-3xl mb-3">{"\u{1F4B0}"}</div>
            <h3 className="font-semibold text-gray-900 mb-2">Track Your Savings</h3>
            <p className="text-sm text-gray-500">When you cancel a subscription, your monthly and yearly savings are tracked automatically. Watch the number grow.</p>
          </div>
        </div>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-8 text-center text-sm text-gray-400 border-t border-gray-200">
        <p>SubscriptionExit &mdash; Your data stays on your device. No account required.</p>
      </footer>
    </div>
  );
}
