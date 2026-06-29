import { NextRequest, NextResponse } from 'next/server';
import { analyzeCompany } from '@/lib/agents/investment-committee';
import { retryAsync, validateCompanyName } from '@/lib/utils/analysis';
import { InvestmentAnalysis } from '@/types';
import { z } from 'zod';

export const runtime = 'nodejs';
export const maxDuration = 300;

const requestSchema = z.object({
  companyName: z.string().min(1).max(100),
  industry: z.string().max(80).optional(),
  analysisDepth: z.enum(['quick', 'standard', 'deep']).optional(),
});

const RATE_LIMIT_PER_MINUTE = 20;
const requestLog = new Map<string, number[]>();

function checkRateLimit(identifier: string): boolean {
  const now = Date.now();
  const oneMinuteAgo = now - 60_000;
  const hits = (requestLog.get(identifier) || []).filter((t) => t > oneMinuteAgo);
  if (hits.length >= RATE_LIMIT_PER_MINUTE) {
    requestLog.set(identifier, hits);
    return false;
  }
  hits.push(now);
  requestLog.set(identifier, hits);
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'local';
    if (!checkRateLimit(ip)) {
      return NextResponse.json({ error: 'Rate limit exceeded. Please retry in one minute.' }, { status: 429 });
    }

    const body = await request.json();
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request body', details: parsed.error.flatten() }, { status: 400 });
    }
    const { companyName, industry } = parsed.data;

    // Validation
    if (!companyName || !validateCompanyName(companyName)) {
      return NextResponse.json(
        { error: 'Invalid company name. Must be 1-100 characters and contain only letters, numbers, spaces, hyphens, and periods.' },
        { status: 400 }
      );
    }

    // Conduct analysis
    const analysis: InvestmentAnalysis = await retryAsync(
      () => analyzeCompany(companyName, industry),
      2,
      500
    );

    return NextResponse.json(analysis, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('Analysis API error:', error);
    return NextResponse.json(
      {
        error: 'Analysis failed',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const companyName = searchParams.get('company');
  const industry = searchParams.get('industry');

  const ip = request.headers.get('x-forwarded-for') || 'local';
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: 'Rate limit exceeded. Please retry in one minute.' }, { status: 429 });
  }

  if (!companyName) {
    return NextResponse.json(
      { error: 'Company name is required' },
      { status: 400 }
    );
  }

  if (!validateCompanyName(companyName)) {
    return NextResponse.json(
      { error: 'Invalid company name format' },
      { status: 400 }
    );
  }

  try {
    const analysis = await retryAsync(
      () => analyzeCompany(companyName, industry || undefined),
      2,
      500
    );
    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze company' },
      { status: 500 }
    );
  }
}
