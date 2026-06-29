'use client';

import React from 'react';

interface ScoreCardProps {
  title: string;
  score: number;
  icon: React.ReactNode;
  highlight?: boolean;
}

export default function ScoreCard({ title, score, icon, highlight }: ScoreCardProps) {
  const getScoreColor = () => {
    if (score >= 75) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 45) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getBackgroundColor = () => {
    if (score >= 75) return 'bg-green-50 border-green-200';
    if (score >= 60) return 'bg-blue-50 border-blue-200';
    if (score >= 45) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  return (
    <div
      className={`rounded-lg border p-4 ${getBackgroundColor()} ${highlight ? 'ring-2 ring-blue-600' : ''}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className={`${getScoreColor()}`}>{icon}</span>
      </div>
      <p className="text-xs font-semibold text-slate-600 uppercase mb-2">{title}</p>
      <div className="flex items-baseline gap-2">
        <p className={`text-3xl font-bold ${getScoreColor()}`}>{score}</p>
        <span className="text-sm text-slate-600">/100</span>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full ${score >= 75 ? 'bg-green-600' : score >= 60 ? 'bg-blue-600' : score >= 45 ? 'bg-yellow-600' : 'bg-red-600'}`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}
