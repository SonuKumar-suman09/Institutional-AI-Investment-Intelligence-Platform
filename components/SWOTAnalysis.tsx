'use client';

import { SWOT } from '@/types';
import {
  TrendingUp,
  TrendingDown,
  Zap,
  AlertTriangle,
} from 'lucide-react';

interface SWOTAnalysisProps {
  swot: SWOT;
}

export default function SWOTAnalysis({ swot }: SWOTAnalysisProps) {
  const sections: Array<{
    title: string;
    icon: React.ReactNode;
    color: string;
    items: string[];
  }> = [
    {
      title: 'Strengths',
      icon: <TrendingUp className="h-5 w-5" />,
      color: 'bg-green-50 border-green-200',
      items: swot.strengths,
    },
    {
      title: 'Weaknesses',
      icon: <TrendingDown className="h-5 w-5" />,
      color: 'bg-red-50 border-red-200',
      items: swot.weaknesses,
    },
    {
      title: 'Opportunities',
      icon: <Zap className="h-5 w-5" />,
      color: 'bg-blue-50 border-blue-200',
      items: swot.opportunities,
    },
    {
      title: 'Threats',
      icon: <AlertTriangle className="h-5 w-5" />,
      color: 'bg-yellow-50 border-yellow-200',
      items: swot.threats,
    },
  ];

  return (
    <div>
      <h3 className="text-lg font-semibold text-slate-900 mb-4">SWOT Analysis</h3>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {sections.map((section) => (
          <div key={section.title} className={`rounded-lg border p-4 ${section.color}`}>
            <div className="flex items-center gap-2 mb-3">
              <div className="text-slate-700">{section.icon}</div>
              <h4 className="font-semibold text-slate-900">{section.title}</h4>
            </div>
            <ul className="space-y-2">
              {section.items.map((item, idx) => (
                <li key={idx} className="text-sm text-slate-700 flex gap-2">
                  <span className="mt-1 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-slate-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
