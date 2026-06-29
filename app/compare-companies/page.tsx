'use client';

import { useState } from 'react';
import { InvestmentAnalysis } from '@/types';
import ModulePlaceholder from '@/components/ModulePlaceholder';

export default function CompareCompaniesPage() {
  const [tickers, setTickers] = useState('Apple, Microsoft, NVIDIA, Tesla');
  const [results, setResults] = useState<InvestmentAnalysis[]>([]);
  const [loading, setLoading] = useState(false);

  const runCompare = async () => {
    const list = tickers.split(',').map((v) => v.trim()).filter(Boolean).slice(0, 4);
    if (list.length < 2) return;

    setLoading(true);
    try {
      const data = await Promise.all(
        list.map(async (companyName) => {
          const res = await fetch('/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ companyName }),
          });
          if (!res.ok) throw new Error(`Failed to analyze ${companyName}`);
          return (await res.json()) as InvestmentAnalysis;
        })
      );
      setResults(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModulePlaceholder
      title="Compare Companies"
      subtitle="Generate side-by-side institutional comparison and rank candidates by investment score."
    >
      <div className="glass-card p-4">
        <div className="flex flex-col gap-3 md:flex-row">
          <input
            value={tickers}
            onChange={(e) => setTickers(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white/80 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            placeholder="Apple, Microsoft, NVIDIA, Tesla"
          />
          <button
            onClick={runCompare}
            disabled={loading}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900"
          >
            {loading ? 'Comparing...' : 'Run Comparison'}
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="glass-card overflow-hidden">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100/70 dark:bg-slate-800/70">
              <tr>
                <th className="px-4 py-3 text-left">Company</th>
                <th className="px-4 py-3 text-left">Investment</th>
                <th className="px-4 py-3 text-left">Financial</th>
                <th className="px-4 py-3 text-left">Risk</th>
                <th className="px-4 py-3 text-left">Recommendation</th>
              </tr>
            </thead>
            <tbody>
              {results
                .sort((a, b) => b.investment_score - a.investment_score)
                .map((row) => (
                  <tr key={row.company} className="border-t border-slate-200 dark:border-slate-700">
                    <td className="px-4 py-3 font-medium">{row.company}</td>
                    <td className="px-4 py-3">{row.investment_score}</td>
                    <td className="px-4 py-3">{row.financial_score}</td>
                    <td className="px-4 py-3">{row.risk_score}</td>
                    <td className="px-4 py-3">{row.recommendation}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}
    </ModulePlaceholder>
  );
}
