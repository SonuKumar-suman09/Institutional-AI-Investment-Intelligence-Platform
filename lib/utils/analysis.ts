// Utility functions for investment analysis

export const calculateInvestmentScore = (
  financialScore: number,
  industryScore: number,
  riskScore: number,
  bullCaseStrength: number,
  bearCaseImpact: number
): number => {
  const weights = {
    financial: 0.3,
    industry: 0.2,
    risk: 0.2,
    bull: 0.15,
    bear: 0.15,
  };

  const score =
    financialScore * weights.financial +
    industryScore * weights.industry +
    riskScore * weights.risk +
    bullCaseStrength * weights.bull +
    bearCaseImpact * weights.bear;

  return Math.round(score);
};

export const getRecommendation = (
  score: number
): 'STRONG INVEST' | 'INVEST' | 'HOLD/WATCH' | 'PASS' => {
  if (score >= 80) return 'STRONG INVEST';
  if (score >= 65) return 'INVEST';
  if (score >= 50) return 'HOLD/WATCH';
  return 'PASS';
};

export const getConfidenceLevel = (consistency: number): 'HIGH' | 'MEDIUM' | 'LOW' => {
  if (consistency >= 0.75) return 'HIGH';
  if (consistency >= 0.5) return 'MEDIUM';
  return 'LOW';
};

export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, '').substring(0, 100);
};

export const formatMetric = (value: number, format: 'percentage' | 'currency' | 'number'): string => {
  if (format === 'percentage') return `${(value * 100).toFixed(2)}%`;
  if (format === 'currency') return `$${value.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  return value.toLocaleString('en-US', { maximumFractionDigits: 2 });
};

export const aggregateScores = (scores: number[]): number => {
  if (scores.length === 0) return 0;
  const average = scores.reduce((a, b) => a + b, 0) / scores.length;
  return Math.round(average);
};

export const generateSummary = (
  company: string,
  industry: string,
  recommendation: string,
  score: number
): string => {
  return `${company} operates in the ${industry} sector and received an investment score of ${score}/100, resulting in a "${recommendation}" recommendation. This assessment is based on comprehensive analysis of financial performance, market position, competitive dynamics, and risk factors.`;
};

export const validateCompanyName = (name: string): boolean => {
  return name.length > 0 && name.length <= 100 && /^[a-zA-Z0-9\s\-&.]*$/.test(name);
};

export const retryAsync = async <T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 1000
): Promise<T> => {
  let lastError: Error | null = null;
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (i < retries - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay * (i + 1)));
      }
    }
  }
  throw lastError;
};

export const parseJSON = <T>(json: string): T | null => {
  try {
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
};
