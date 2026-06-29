// Core Investment Analysis Types

export interface InvestmentAnalysis {
  company: string;
  industry: string;
  summary: string;
  financial_score: number;
  risk_score: number;
  industry_score: number;
  investment_score: number;
  recommendation: 'STRONG INVEST' | 'INVEST' | 'HOLD/WATCH' | 'PASS';
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  swot: SWOT;
  bull_case: string[];
  bear_case: string[];
  key_metrics: Record<string, any>;
  final_reasoning: string;
  timestamp: string;
  sources: string[];
}

export interface SWOT {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface CompanyResearch {
  name: string;
  businessModel: string;
  products: string[];
  competitiveAdvantages: string[];
  keyCompetitors: string[];
  industryTrends: string[];
  recentNews: NewsItem[];
}

export interface NewsItem {
  title: string;
  date: string;
  source: string;
  summary: string;
  sentiment: 'positive' | 'negative' | 'neutral';
}

export interface FinancialMetrics {
  revenueGrowth: number;
  profitability: number;
  debtLevel: number;
  cashFlow: number;
  margins: number;
  valuationMetrics: Record<string, number>;
}

export interface RiskAssessment {
  marketRisks: string[];
  economicRisks: string[];
  regulatoryRisks: string[];
  technologyRisks: string[];
  competitiveThreats: string[];
  overallRiskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface IndustryOutlook {
  marketSize: string;
  growthPotential: number;
  futureOpportunities: string[];
  sustainability: string;
  trendAnalysis: string;
}

export interface BullCase {
  reasons: string[];
  catalysts: string[];
  upsidePotential: string;
}

export interface BearCase {
  reasons: string[];
  warningSignals: string[];
  downsideRisks: string;
}

export interface ResearchState {
  status: 'idle' | 'loading' | 'processing' | 'completed' | 'error';
  progress: number;
  currentPhase: string;
  error?: string;
  analysis?: InvestmentAnalysis;
}

export interface AnalysisRequest {
  companyName: string;
  industry?: string;
  sector?: string;
  analysisDepth?: 'quick' | 'standard' | 'deep';
}
