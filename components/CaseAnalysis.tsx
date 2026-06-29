'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';

interface CaseAnalysisProps {
  title: string;
  points: string[];
  type: 'bull' | 'bear';
}

export default function CaseAnalysis({ title, points, type }: CaseAnalysisProps) {
  const isBull = type === 'bull';
  const bgColor = isBull ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200';
  const textColor = isBull ? 'text-green-900' : 'text-red-900';
  const icon = isBull ? (
    <TrendingUp className="h-5 w-5 text-green-600" />
  ) : (
    <TrendingDown className="h-5 w-5 text-red-600" />
  );

  return (
    <div className={`rounded-lg border p-6 ${bgColor}`}>
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h3 className={`text-lg font-semibold ${textColor}`}>{title}</h3>
      </div>
      <ul className="space-y-3">
        {points.map((point, idx) => (
          <li key={idx} className={`flex gap-3 text-sm ${textColor}`}>
            <span className="flex-shrink-0 font-semibold">{idx + 1}.</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
