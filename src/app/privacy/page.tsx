import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/" className="text-gray-400 hover:text-gray-600">&larr; Home</Link>
          <h1 className="text-xl font-bold text-gray-900">Privacy Policy</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 prose prose-gray">
        <p className="text-sm text-gray-500 mb-6">Last updated: April 14, 2026</p>

        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Summary</h2>
          <p className="text-gray-600">
            SubscriptionExit stores all your data locally on your device. We do not collect, transmit, or store any personal information on external servers. We have no accounts, no analytics, no tracking, and no advertising.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Data Storage</h2>
          <p className="text-gray-600">
            All subscription data, savings records, and settings you enter into SubscriptionExit are stored exclusively in your device&apos;s local storage (browser localStorage or native app storage). This data never leaves your device. We do not have access to it, and we cannot retrieve it.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Data We Do Not Collect</h2>
          <p className="text-gray-600">
            We do not collect any of the following: personal information (name, email, phone number), financial information (bank accounts, credit cards, billing addresses), usage analytics or behavioral data, device identifiers or advertising IDs, location data, or any other personally identifiable information.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Third-Party Services</h2>
          <p className="text-gray-600">
            SubscriptionExit does not integrate with any third-party services, analytics platforms, advertising networks, or data brokers. No data is shared with any third party for any purpose.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Data Export and Deletion</h2>
          <p className="text-gray-600">
            You can export all your data as a JSON backup file at any time through the Settings page. You can also delete all your data at any time through the &quot;Clear All Data&quot; function in Settings. Uninstalling the app will permanently delete all stored data.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Children&apos;s Privacy</h2>
          <p className="text-gray-600">
            SubscriptionExit does not knowingly collect information from children under the age of 13. Since we collect no data at all, this policy applies equally to all users regardless of age.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Changes to This Policy</h2>
          <p className="text-gray-600">
            If we update this privacy policy, we will post the revised version within the app and update the &quot;Last updated&quot; date above. Since we collect no data, changes would only reflect new features or clarifications.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Contact</h2>
          <p className="text-gray-600">
            If you have questions about this privacy policy, contact us at: privacy@subscriptionexit.app
          </p>
        </section>
      </main>
    </div>
  );
}
