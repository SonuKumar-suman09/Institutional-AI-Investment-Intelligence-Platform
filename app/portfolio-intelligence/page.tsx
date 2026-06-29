import ModulePlaceholder from '@/components/ModulePlaceholder';

export default function PortfolioIntelligencePage() {
  return (
    <ModulePlaceholder
      title="Portfolio Intelligence"
      subtitle="Upload positions, evaluate diversification, concentration risk, and receive AI-driven rebalance recommendations."
    >
      <div className="grid gap-4 md:grid-cols-3">
        <div className="glass-card p-5"><h3 className="font-semibold text-slate-900 dark:text-slate-100">Diversification Score</h3><p className="mt-2 text-3xl font-bold text-cyan-600">78</p></div>
        <div className="glass-card p-5"><h3 className="font-semibold text-slate-900 dark:text-slate-100">Concentration Risk</h3><p className="mt-2 text-3xl font-bold text-amber-600">Moderate</p></div>
        <div className="glass-card p-5"><h3 className="font-semibold text-slate-900 dark:text-slate-100">AI Rebalance</h3><p className="mt-2 text-3xl font-bold text-emerald-600">3 actions</p></div>
      </div>
    </ModulePlaceholder>
  );
}
