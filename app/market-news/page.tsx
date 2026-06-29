import ModulePlaceholder from '@/components/ModulePlaceholder';

export default function MarketNewsPage() {
  return (
    <ModulePlaceholder
      title="Market News"
      subtitle="AI-ranked headlines with sentiment, event impact, and portfolio relevance for faster investment decisions."
    >
      <div className="space-y-3">
        {[
          'Fed commentary lifts quality-growth sentiment in US equities.',
          'Semiconductor capex cycle expected to stay elevated through next fiscal year.',
          'Oil volatility spikes on geopolitical shipping constraints.',
        ].map((headline) => (
          <div key={headline} className="glass-card p-4 text-sm text-slate-700 dark:text-slate-300">{headline}</div>
        ))}
      </div>
    </ModulePlaceholder>
  );
}
