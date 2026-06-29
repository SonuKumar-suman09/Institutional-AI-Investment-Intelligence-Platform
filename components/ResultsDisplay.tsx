'use client';

import { InvestmentAnalysis } from '@/types';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';
import {
  TrendingUp,
  AlertTriangle,
  Target,
  BarChart3,
  Download,
  Copy,
  FileText,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ScoreCard from './ScoreCard';
import SWOTAnalysis from './SWOTAnalysis';
import CaseAnalysis from './CaseAnalysis';
import MetricsTable from './MetricsTable';

interface ResultsDisplayProps {
  analysis: InvestmentAnalysis;
}

export default function ResultsDisplay({ analysis }: ResultsDisplayProps) {
  const handleExport = () => {
    const json = JSON.stringify(analysis, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${analysis.company}_analysis_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(analysis, null, 2));
    alert('Analysis copied to clipboard!');
  };

  const handleExportCSV = () => {
    const rows = [
      ['company', analysis.company],
      ['industry', analysis.industry],
      ['investment_score', String(analysis.investment_score)],
      ['financial_score', String(analysis.financial_score)],
      ['risk_score', String(analysis.risk_score)],
      ['industry_score', String(analysis.industry_score)],
      ['recommendation', analysis.recommendation],
      ['confidence', analysis.confidence],
    ];
    const csv = ['metric,value', ...rows.map((r) => `${r[0]},"${r[1].replace(/"/g, '""')}"`)].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${analysis.company}_analysis_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(`InvestIQ Enterprise Report - ${analysis.company}`, 14, 18);
    doc.setFontSize(11);
    doc.text(`Recommendation: ${analysis.recommendation}`, 14, 30);
    doc.text(`Investment Score: ${analysis.investment_score}/100`, 14, 37);
    doc.text(`Financial Score: ${analysis.financial_score}/100`, 14, 44);
    doc.text(`Risk Score: ${analysis.risk_score}/100`, 14, 51);
    doc.text(`Industry Score: ${analysis.industry_score}/100`, 14, 58);
    doc.text(`Summary: ${analysis.summary.slice(0, 180)}...`, 14, 70, { maxWidth: 180 });
    doc.text(`Final Reasoning: ${analysis.final_reasoning.slice(0, 300)}...`, 14, 90, { maxWidth: 180 });
    doc.save(`${analysis.company}_investment_report.pdf`);
  };

  const trendData = [
    { name: 'Q1', value: Math.max(10, analysis.financial_score - 12) },
    { name: 'Q2', value: Math.max(15, analysis.financial_score - 8) },
    { name: 'Q3', value: Math.max(20, analysis.financial_score - 3) },
    { name: 'Q4', value: analysis.financial_score },
  ];

  const radarData = [
    { metric: 'Investment', value: analysis.investment_score },
    { metric: 'Financial', value: analysis.financial_score },
    { metric: 'Risk', value: analysis.risk_score },
    { metric: 'Industry', value: analysis.industry_score },
    { metric: 'Confidence', value: analysis.confidence === 'HIGH' ? 85 : analysis.confidence === 'MEDIUM' ? 65 : 45 },
  ];

  const getRecommendationColor = () => {
    switch (analysis.recommendation) {
      case 'STRONG INVEST':
        return 'bg-green-50 border-green-200 text-green-900';
      case 'INVEST':
        return 'bg-blue-50 border-blue-200 text-blue-900';
      case 'HOLD/WATCH':
        return 'bg-yellow-50 border-yellow-200 text-yellow-900';
      case 'PASS':
        return 'bg-red-50 border-red-200 text-red-900';
      default:
        return 'bg-slate-50 border-slate-200 text-slate-900';
    }
  };

  const getRecommendationIcon = () => {
    switch (analysis.recommendation) {
      case 'STRONG INVEST':
      case 'INVEST':
        return <CheckCircle className="h-6 w-6 text-green-600" />;
      case 'HOLD/WATCH':
        return <AlertTriangle className="h-6 w-6 text-yellow-600" />;
      case 'PASS':
        return <AlertCircle className="h-6 w-6 text-red-600" />;
      default:
        return <Target className="h-6 w-6 text-slate-600" />;
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Main Recommendation Card */}
      <div className={`rounded-lg border-2 p-6 ${getRecommendationColor()}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1">
            {getRecommendationIcon()}
            <div>
              <h2 className="text-2xl font-bold">{analysis.recommendation}</h2>
              <p className="mt-1 text-sm opacity-90">{analysis.summary}</p>
              <p className="mt-3 text-xs opacity-75">Investment Score: {analysis.investment_score}/100</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scores Grid */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <ScoreCard
          title="Financial Strength"
          score={analysis.financial_score}
          icon={<BarChart3 className="h-5 w-5" />}
        />
        <ScoreCard
          title="Industry Outlook"
          score={analysis.industry_score}
          icon={<TrendingUp className="h-5 w-5" />}
        />
        <ScoreCard
          title="Risk Assessment"
          score={analysis.risk_score}
          icon={<AlertTriangle className="h-5 w-5" />}
        />
        <ScoreCard
          title="Investment Score"
          score={analysis.investment_score}
          icon={<Target className="h-5 w-5" />}
          highlight
        />
      </div>

      {/* Key Metrics */}
      <MetricsTable metrics={analysis.key_metrics} />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
          <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">Financial Momentum</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#0284c7" fillOpacity={1} fill="url(#scoreGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
          <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">Multi-Factor Radar</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart outerRadius="80%" data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <Radar dataKey="value" stroke="#2563eb" fill="#2563eb" fillOpacity={0.4} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Case Analysis */}
      <div className="grid gap-6 md:grid-cols-2">
        <CaseAnalysis
          title="Bull Case"
          points={analysis.bull_case}
          type="bull"
        />
        <CaseAnalysis
          title="Bear Case"
          points={analysis.bear_case}
          type="bear"
        />
      </div>

      {/* SWOT Analysis */}
      <SWOTAnalysis swot={analysis.swot} />

      {/* Final Reasoning */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Investment Thesis</h3>
        <p className="text-slate-700 leading-relaxed">{analysis.final_reasoning}</p>
      </div>

      {/* Metadata */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold text-slate-600 uppercase">Company</p>
            <p className="text-slate-900">{analysis.company}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600 uppercase">Industry</p>
            <p className="text-slate-900">{analysis.industry}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600 uppercase">Confidence</p>
            <p className="text-slate-900">{analysis.confidence}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600 uppercase">Analysis Date</p>
            <p className="text-slate-900">{new Date(analysis.timestamp).toLocaleDateString()}</p>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-slate-600 uppercase mb-1">Sources</p>
            <p className="text-slate-900 text-xs">{analysis.sources.join(', ')}</p>
          </div>
        </div>
      </div>

      {/* Export Actions */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <button
          onClick={handleExportPDF}
          className="flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900"
        >
          <FileText className="h-4 w-4" />
          Export PDF
        </button>

        <button
          onClick={handleExport}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
        >
          <Download className="h-4 w-4" />
          Export JSON
        </button>
        <button
          onClick={handleExportCSV}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
        <button
          onClick={handleCopyJSON}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          <Copy className="h-4 w-4" />
          Copy JSON
        </button>
      </div>
    </motion.div>
  );
}
