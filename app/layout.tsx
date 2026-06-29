import type { Metadata } from 'next';
import { IBM_Plex_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import AppShell from '@/components/AppShell';

const bodyFont = IBM_Plex_Sans({ subsets: ['latin'], variable: '--font-body', weight: ['400', '500', '600', '700'] });
const headingFont = Space_Grotesk({ subsets: ['latin'], variable: '--font-heading', weight: ['500', '700'] });

export const metadata: Metadata = {
  title: 'InvestIQ - Multi-Agent AI Investment Committee',
  description:
    'Professional institutional-grade investment analysis powered by multi-agent AI system. Comprehensive research, risk assessment, and investment recommendations.',
  keywords: [
    'investment',
    'analysis',
    'AI',
    'research',
    'financial',
    'committee',
    'institutional',
  ],
  authors: [{ name: 'InvestIQ' }],
  openGraph: {
    title: 'InvestIQ - Investment Committee AI',
    description: 'Institutional-grade investment research powered by AI',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📊</text></svg>" />
      </head>
      <body className={`${bodyFont.variable} ${headingFont.variable} bg-slate-50 antialiased`}>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
