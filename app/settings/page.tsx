import ModulePlaceholder from '@/components/ModulePlaceholder';

export default function SettingsPage() {
  return (
    <ModulePlaceholder
      title="Settings"
      subtitle="Configure API providers, model settings, caching, and alert preferences."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="glass-card p-5">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">LLM Model</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Configured via LLM_MODEL in environment variables.</p>
        </div>
        <div className="glass-card p-5">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">Data Providers</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Use API keys in .env.local for Finnhub, Polygon, NewsAPI, and more.</p>
        </div>
      </div>
    </ModulePlaceholder>
  );
}
