export default function DemoBanner() {
  return (
    <div
      role="status"
      className="border-b border-amber-300 bg-amber-100 px-6 py-2 text-center text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200"
    >
      <strong className="font-semibold">Demo Mode</strong> — explore everything
      as an administrator. The demo is read-only and all data is fictional.
    </div>
  );
}
