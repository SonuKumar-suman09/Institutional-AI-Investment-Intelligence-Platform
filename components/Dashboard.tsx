'use client';

import { useState } from 'react';
import { Search, AlertCircle, Loader } from 'lucide-react';
import { ResearchState } from '@/types';
import AnalysisForm from './AnalysisForm';
import ResultsDisplay from './ResultsDisplay';

export default function Dashboard() {
  const [researchState, setResearchState] = useState<ResearchState>({
    status: 'idle',
    progress: 0,
    currentPhase: '',
  });

  const handleAnalysisStart = () => {
    setResearchState({
      status: 'loading',
      progress: 0,
      currentPhase: 'Initializing research...',
    });
  };

  const handleAnalysisComplete = (analysis: any) => {
    setResearchState({
      status: 'completed',
      progress: 100,
      currentPhase: 'Analysis complete',
      analysis,
    });
  };

  const handleAnalysisError = (error: string) => {
    setResearchState({
      status: 'error',
      progress: 0,
      currentPhase: 'Error occurred',
      error,
    });
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-2.5 text-white shadow-lg">
            <Search className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Company Analysis Dashboard</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">Run institutional-grade AI investment research with structured committee outputs.</p>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl">
        {/* Status Section */}
        {researchState.status !== 'idle' && (
          <div className="mb-8 glass-card p-6">
            <div className="flex items-center gap-4">
              {researchState.status === 'loading' ? (
                <Loader className="h-8 w-8 animate-spin text-blue-600" />
              ) : researchState.status === 'error' ? (
                <AlertCircle className="h-8 w-8 text-red-600" />
              ) : (
                <div className="h-8 w-8 rounded-full bg-green-600 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
              )}
              <div className="flex-1">
                <p className="font-semibold text-slate-900 dark:text-slate-100">{researchState.currentPhase}</p>
                {researchState.status === 'loading' && (
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-300"
                      style={{ width: `${researchState.progress}%` }}
                    />
                  </div>
                )}
                {researchState.error && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">{researchState.error}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Content Area */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <AnalysisForm
              onStart={handleAnalysisStart}
              onComplete={handleAnalysisComplete}
              onError={handleAnalysisError}
            />
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {researchState.analysis ? (
              <ResultsDisplay analysis={researchState.analysis} />
            ) : (
              <div className="rounded-lg border-2 border-dashed border-slate-300 bg-white p-12 text-center">
                <Search className="mx-auto h-12 w-12 text-slate-400 mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">No Analysis Yet</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  Enter a company name to begin institutional-grade investment research
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
