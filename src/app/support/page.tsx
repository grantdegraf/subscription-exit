import Link from "next/link";

export default function Support() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/" className="text-gray-400 hover:text-gray-600">&larr; Home</Link>
          <h1 className="text-xl font-bold text-gray-900">Support</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <section className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Frequently Asked Questions</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900">Where is my data stored?</h3>
              <p className="text-sm text-gray-600 mt-1">All your data stays on your device. Nothing is sent to any server. If you uninstall the app, your data is permanently deleted.</p>
            </div>

            <div>
              <h3 className="font-medium text-gray-900">How does the waste score work?</h3>
              <p className="text-sm text-gray-600 mt-1">Each subscription gets a score from 0 to 100 based on how much it costs relative to how often you use it. Higher cost and lower usage means a higher waste score. Subscriptions scored 70+ are flagged as &quot;Cut this.&quot;</p>
            </div>

            <div>
              <h3 className="font-medium text-gray-900">Can I recover cancelled subscriptions?</h3>
              <p className="text-sm text-gray-600 mt-1">Yes. Cancelled subscriptions appear in the &quot;Cancelled&quot; tab and can be reactivated at any time. Note: SubscriptionExit tracks your audit decisions but does not actually cancel subscriptions with the service provider &mdash; you still need to cancel directly with each service.</p>
            </div>

            <div>
              <h3 className="font-medium text-gray-900">How do I back up my data?</h3>
              <p className="text-sm text-gray-600 mt-1">Go to Settings and tap &quot;Export Backup (JSON).&quot; This downloads a file with all your subscriptions, savings, and settings. You can import it later on this or another device.</p>
            </div>

            <div>
              <h3 className="font-medium text-gray-900">Does the app automatically cancel my subscriptions?</h3>
              <p className="text-sm text-gray-600 mt-1">No. SubscriptionExit is an audit and tracking tool. When you mark a subscription as cancelled, it moves to your cancelled list and your savings are tracked &mdash; but you need to cancel the actual subscription through the service provider yourself.</p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Contact Us</h2>
          <p className="text-gray-600 mb-4">
            Have a question or found a bug? Reach out and we&apos;ll get back to you.
          </p>
          <a
            href="mailto:support@subscriptionexit.app"
            className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium transition-colors"
          >
            Email Support
          </a>
        </section>
      </main>
    </div>
  );
}
