import ModulePlaceholder from '@/components/ModulePlaceholder';

export default function WatchlistPage() {
  return (
    <ModulePlaceholder
      title="Watchlist"
      subtitle="Track conviction names with valuation triggers, technical levels, and risk alerts."
    >
      <div className="glass-card overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100/70 dark:bg-slate-800/70">
            <tr>
              <th className="px-4 py-3 text-left">Ticker</th>
              <th className="px-4 py-3 text-left">Signal</th>
              <th className="px-4 py-3 text-left">Valuation</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-slate-200 dark:border-slate-700"><td className="px-4 py-3">NVDA</td><td className="px-4 py-3">Momentum Positive</td><td className="px-4 py-3">Premium</td></tr>
            <tr className="border-t border-slate-200 dark:border-slate-700"><td className="px-4 py-3">MSFT</td><td className="px-4 py-3">Stable Compounder</td><td className="px-4 py-3">Fair</td></tr>
            <tr className="border-t border-slate-200 dark:border-slate-700"><td className="px-4 py-3">TSLA</td><td className="px-4 py-3">Volatility Elevated</td><td className="px-4 py-3">Expensive</td></tr>
          </tbody>
        </table>
      </div>
    </ModulePlaceholder>
  );
}
