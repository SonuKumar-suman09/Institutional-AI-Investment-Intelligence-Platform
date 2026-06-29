import ModulePlaceholder from '@/components/ModulePlaceholder';

export default function RiskCenterPage() {
  return (
    <ModulePlaceholder
      title="Risk Center"
      subtitle="Monitor macro, regulatory, liquidity, and portfolio-level risk exposures with scenario-based stress review."
    >
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Top Active Risks</h3>
        <ul className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <li>Rate-sensitive growth equities exposure above target.</li>
          <li>High dependency on megacap technology beta.</li>
          <li>Emerging market currency volatility trend rising.</li>
        </ul>
      </div>
    </ModulePlaceholder>
  );
}
