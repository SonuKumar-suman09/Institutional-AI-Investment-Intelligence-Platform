'use client';

import { useState } from 'react';
import { InvestmentAnalysis, AnalysisRequest } from '@/types';
import { validateCompanyName } from '@/lib/utils/analysis';
import { Send, Loader } from 'lucide-react';

interface AnalysisFormProps {
  onStart: () => void;
  onComplete: (analysis: InvestmentAnalysis) => void;
  onError: (error: string) => void;
}

export default function AnalysisForm({
  onStart,
  onComplete,
  onError,
}: AnalysisFormProps) {
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('');
  const [depth, setDepth] = useState<'quick' | 'standard' | 'deep'>('standard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!companyName.trim()) {
      setError('Please enter a company name');
      return;
    }

    if (!validateCompanyName(companyName)) {
      setError('Invalid company name format');
      return;
    }

    try {
      setLoading(true);
      onStart();

      const request: AnalysisRequest = {
        companyName: companyName.trim(),
        industry: industry || undefined,
        analysisDepth: depth,
      } as AnalysisRequest & { industry?: string };

      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Analysis failed');
      }

      const analysis: InvestmentAnalysis = await response.json();
      onComplete(analysis);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      onError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card p-6"
    >
      <h2 className="mb-6 text-xl font-bold text-slate-900 dark:text-slate-100">Research Parameters</h2>

      {/* Company Name */}
      <div className="mb-5">
        <label htmlFor="company" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Company Name *
        </label>
        <input
          type="text"
          id="company"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          placeholder="e.g., Apple, Tesla, Microsoft"
          maxLength={100}
          disabled={loading}
          className="w-full rounded-lg border border-slate-300 bg-white/80 px-4 py-2 outline-none transition focus:border-transparent focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-900"
        />
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{companyName.length}/100</p>
      </div>

      {/* Industry */}
      <div className="mb-5">
        <label htmlFor="industry" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Industry/Sector (Optional)
        </label>
        <input
          type="text"
          id="industry"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          placeholder="e.g., Technology, Healthcare"
          maxLength={50}
          disabled={loading}
          className="w-full rounded-lg border border-slate-300 bg-white/80 px-4 py-2 outline-none transition focus:border-transparent focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-900"
        />
      </div>

      {/* Analysis Depth */}
      <div className="mb-6">
        <label className="mb-3 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Analysis Depth
        </label>
        <div className="space-y-2">
          {['quick', 'standard', 'deep'].map((d) => (
            <label key={d} className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="depth"
                value={d}
                checked={depth === d}
                onChange={(e) => setDepth(e.target.value as 'quick' | 'standard' | 'deep')}
                disabled={loading}
                className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500 disabled:cursor-not-allowed"
              />
              <span className="text-sm capitalize text-slate-700 dark:text-slate-300">{d}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {d === 'quick'
                  ? '(2-3 min)'
                  : d === 'standard'
                    ? '(5-7 min)'
                    : '(10-15 min)'}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-900 dark:bg-red-950/40">
          <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading || !companyName.trim()}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-3 font-semibold text-white transition hover:from-blue-700 hover:to-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader className="h-4 w-4 animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Analyze Company
          </>
        )}
      </button>

      {/* Info Box */}
      <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/30">
        <p className="text-xs text-blue-900 dark:text-blue-200">
          <strong>Institutional-Grade Analysis:</strong> Leverages multi-agent AI system to
          conduct comprehensive research across financial metrics, competitive positioning, risk
          factors, and industry dynamics.
        </p>
      </div>
    </form>
  );
}
