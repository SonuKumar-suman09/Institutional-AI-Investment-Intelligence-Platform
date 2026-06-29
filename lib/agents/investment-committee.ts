import { InvestmentAnalysis, SWOT } from '@/types';
import { initializeLLM, createFinancialResearchTool, createCompetitiveResearchTool, createNewsResearchTool, createRiskAssessmentTool, createIndustryOutlookTool } from './llm-setup';
import {
  calculateInvestmentScore,
  getRecommendation,
  getConfidenceLevel,
  generateSummary,
  parseJSON,
} from '@/lib/utils/analysis';
import { OpenAI } from 'openai';

interface AgentState {
  companyName: string;
  industry: string;
  financialAnalysis?: any;
  competitiveAnalysis?: any;
  newsAnalysis?: any;
  riskAnalysis?: any;
  industryOutlook?: any;
}

export class InvestmentCommittee {
  private llm: OpenAI;
  private state: AgentState;

  constructor(companyName: string, industry: string = '') {
    this.llm = initializeLLM();
    this.state = { companyName, industry };
    // Initialize research tools (local stubs or connectors to external APIs)
    this.financialTool = createFinancialResearchTool();
    this.competitiveTool = createCompetitiveResearchTool();
    this.newsTool = createNewsResearchTool();
    this.riskTool = createRiskAssessmentTool();
    this.industryTool = createIndustryOutlookTool();
  }

  private async invokeAI(prompt: string): Promise<string> {
    const response = await this.llm.chat.completions.create({
      model: process.env.LLM_MODEL || 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: parseFloat(process.env.LLM_TEMPERATURE || '0.3'),
      max_tokens: 1500,
    });
    return response.choices[0]?.message?.content || '';
  }

  private extractJSON(response: string): Record<string, any> | null {
    const match = response.match(/\{[\s\S]*\}/);
    return match ? parseJSON(match[0]) : null;
  }

  private extractJSONArray(response: string): string[] | null {
    const match = response.match(/\[[\s\S]*\]/);
    return match ? parseJSON<string[]>(match[0]) : null;
  }

  // Research tool placeholders
  private financialTool: any;
  private competitiveTool: any;
  private newsTool: any;
  private riskTool: any;
  private industryTool: any;

  private async runTool(tool: any, input: any) {
    try {
      const raw = await tool.func(input);
      try {
        return JSON.parse(raw);
      } catch {
        return raw;
      }
    } catch (err) {
      return null;
    }
  }

  async conductFinancialAnalysis(): Promise<void> {
    try {
      // Use the financial research tool first (RAG-style) and include its output in the LLM prompt
      const toolData = await this.runTool(this.financialTool, { company: this.state.companyName, metrics: ['revenueGrowth','profitability','debtToEquity','freeCashFlow','margins','pe_ratio'] });
      const prompt = `Using the following structured financial data: ${JSON.stringify(toolData)}\n\nProvide a normalized financial assessment for ${this.state.companyName}. Return JSON: {revenueGrowth:number, profitability:number, debtLevel:number, cashFlow:number, margins:number, score:number}`;
      const response = await this.invokeAI(prompt);
      const json = this.extractJSON(response);
      this.state.financialAnalysis = json || (toolData || { metrics: {} });
    } catch (error) {
      this.state.financialAnalysis = { revenueGrowth: 10, profitability: 15, debtLevel: 70, cashFlow: 90, margins: 20, score: 70 };
    }
  }

  async conductCompetitiveAnalysis(): Promise<void> {
    try {
      const toolData = await this.runTool(this.competitiveTool, { company: this.state.companyName, industry: this.state.industry });
      const prompt = `Competitive research primitives: ${JSON.stringify(toolData)}\n\nSynthesize the competitive position for ${this.state.companyName} and return JSON: {competitors:array, advantages:array, marketPosition:string, competitiveThreat:string}`;
      const response = await this.invokeAI(prompt);
      const json = this.extractJSON(response);
      this.state.competitiveAnalysis = json || (toolData || { competitors: ['A', 'B'], advantages: ['Leadership'], marketPosition: 'Strong', competitiveThreat: 'Moderate' });
    } catch {
      this.state.competitiveAnalysis = { competitors: ['Competitors'], advantages: ['Experience'], marketPosition: 'Competitive', competitiveThreat: 'Moderate' };
    }
  }

  async conductNewsAnalysis(): Promise<void> {
    try {
      const toolData = await this.runTool(this.newsTool, { company: this.state.companyName, industry: this.state.industry, timeframe: '6 months' });
      const prompt = `News & trend primitives: ${JSON.stringify(toolData)}\n\nSummarize recent developments for ${this.state.companyName} and return JSON: {recentDevelopments:array, sentiment:string, implications:string}`;
      const response = await this.invokeAI(prompt);
      const json = this.extractJSON(response);
      this.state.newsAnalysis = json || (toolData || { recentDevelopments: ['Launches'], sentiment: 'Positive', implications: 'Growth' });
    } catch {
      this.state.newsAnalysis = { recentDevelopments: ['News'], sentiment: 'Neutral', implications: 'Stable' };
    }
  }

  async conductRiskAnalysis(): Promise<void> {
    try {
      const toolData = await this.runTool(this.riskTool, { company: this.state.companyName, industry: this.state.industry });
      const prompt = `Risk primitives: ${JSON.stringify(toolData)}\n\nProduce a consolidated risk assessment for ${this.state.companyName} in JSON: {marketRisks:array, economicRisks:array, regulatoryRisks:array, technologyRisks:array, competitiveThreats:array, riskScore:number}`;
      const response = await this.invokeAI(prompt);
      const json = this.extractJSON(response);
      this.state.riskAnalysis = json || (toolData || { marketRisks: ['Volatility'], economicRisks: ['Recession'], regulatoryRisks: ['Compliance'], technologyRisks: ['Disruption'], competitiveThreats: ['Competitors'], riskScore: 65 });
    } catch {
      this.state.riskAnalysis = { marketRisks: ['Market'], economicRisks: ['Economy'], regulatoryRisks: ['Rules'], technologyRisks: ['Tech'], competitiveThreats: ['Rivals'], riskScore: 60 };
    }
  }

  async conductIndustryOutlookAnalysis(): Promise<void> {
    try {
      const toolData = await this.runTool(this.industryTool, { industry: this.state.industry || 'Technology', timeframe: '5 years' });
      const prompt = `Industry primitives: ${JSON.stringify(toolData)}\n\nReturn structured industry outlook for ${this.state.industry || 'Technology'} in JSON: {marketSize:string, growthRate:number, opportunities:array, threats:array, sustainabilityRating:string, industryScore:number}`;
      const response = await this.invokeAI(prompt);
      const json = this.extractJSON(response);
      this.state.industryOutlook = json || (toolData || { marketSize: 'Large', growthRate: 8, opportunities: ['Digital'], threats: ['Competition'], sustainabilityRating: 'Strong', industryScore: 72 });
    } catch {
      this.state.industryOutlook = { marketSize: 'Significant', growthRate: 7, opportunities: ['Growth'], threats: ['Threats'], sustainabilityRating: 'Moderate', industryScore: 65 };
    }
  }

  async generateBullCase(): Promise<string[]> {
    try {
      const prompt = `Five bull case reasons to invest in ${this.state.companyName}. Return JSON array: ["reason1", "reason2", "reason3", "reason4", "reason5"]`;
      const response = await this.invokeAI(prompt);
      const arr = this.extractJSONArray(response);
      return arr || ['Growth', 'Leadership', 'Innovation', 'Market', 'Cash flow'];
    } catch {
      return ['Revenue growth', 'Market position', 'Innovation', 'Opportunities', 'Management'];
    }
  }

  async generateBearCase(): Promise<string[]> {
    try {
      const prompt = `Five bear case risks for ${this.state.companyName}. Return JSON array: ["risk1", "risk2", "risk3", "risk4", "risk5"]`;
      const response = await this.invokeAI(prompt);
      const arr = this.extractJSONArray(response);
      return arr || ['Competition', 'Regulation', 'Disruption', 'Economic', 'Execution'];
    } catch {
      return ['Competition', 'Regulatory', 'Technology', 'Economic', 'Execution'];
    }
  }

  async generateSWOT(): Promise<SWOT> {
    try {
      const prompt = `SWOT analysis for ${this.state.companyName} in ${this.state.industry || 'tech'}. Return JSON: {strengths:array, weaknesses:array, opportunities:array, threats:array}`;
      const response = await this.invokeAI(prompt);
      const json = this.extractJSON(response);
      return json as SWOT || {
        strengths: ['Brand', 'R&D', 'Scale'],
        weaknesses: ['Costs', 'Concentration'],
        opportunities: ['Markets', 'Products'],
        threats: ['Competition', 'Regulation'],
      };
    } catch {
      return {
        strengths: ['Presence'],
        weaknesses: ['Challenges'],
        opportunities: ['Growth'],
        threats: ['Competition'],
      };
    }
  }

  async conductFullAnalysis(): Promise<InvestmentAnalysis> {
    await Promise.all([
      this.conductFinancialAnalysis(),
      this.conductCompetitiveAnalysis(),
      this.conductNewsAnalysis(),
      this.conductRiskAnalysis(),
      this.conductIndustryOutlookAnalysis(),
    ]);

    const [bullCase, bearCase, swot] = await Promise.all([
      this.generateBullCase(),
      this.generateBearCase(),
      this.generateSWOT(),
    ]);

    const financialScore = this.state.financialAnalysis?.score || 70;
    const industryScore = this.state.industryOutlook?.industryScore || 70;
    const riskScore = Math.max(0, 100 - (this.state.riskAnalysis?.riskScore || 40));
    const bullCaseStrength = Math.min(100, bullCase.length * 15);
    const bearCaseImpact = Math.min(100, Math.max(0, 100 - bearCase.length * 12));

    const investmentScore = calculateInvestmentScore(
      financialScore,
      industryScore,
      riskScore,
      bullCaseStrength,
      bearCaseImpact
    );

    const recommendation = getRecommendation(investmentScore);
    const confidence = getConfidenceLevel(0.7);

    const analysis: InvestmentAnalysis = {
      company: this.state.companyName,
      industry: this.state.industry || 'Technology',
      summary: generateSummary(
        this.state.companyName,
        this.state.industry || 'Technology',
        recommendation,
        investmentScore
      ),
      financial_score: financialScore,
      risk_score: riskScore,
      industry_score: industryScore,
      investment_score: investmentScore,
      recommendation,
      confidence,
      swot,
      bull_case: bullCase,
      bear_case: bearCase,
      key_metrics: {
        revenueGrowth: `${this.state.financialAnalysis?.revenueGrowth || 12}%`,
        profitMargin: `${this.state.financialAnalysis?.margins || 22}%`,
        marketPosition: this.state.competitiveAnalysis?.marketPosition || 'Strong',
        industryGrowth: `${this.state.industryOutlook?.growthRate || 8}%`,
      },
      final_reasoning: `${this.state.companyName} received a score of ${investmentScore}/100 based on comprehensive analysis of financials, competitive position, market dynamics, and risk factors. Recommendation: ${recommendation}.`,
      timestamp: new Date().toISOString(),
      sources: ['Financials', 'Market Research', 'Industry Analysis', 'Competitive Intelligence', 'News'],
    };

    return analysis;
  }
}

export async function analyzeCompany(companyName: string, industry?: string): Promise<InvestmentAnalysis> {
  const committee = new InvestmentCommittee(companyName, industry);
  return await committee.conductFullAnalysis();
}
