'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  Briefcase,
  Building2,
  CandlestickChart,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Newspaper,
  Radar,
  Settings,
  Star,
} from 'lucide-react';
import clsx from 'clsx';
import ThemeToggle from './ThemeToggle';

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/company-analysis', label: 'Company Analysis', icon: Building2 },
  { href: '/portfolio-intelligence', label: 'Portfolio Intelligence', icon: Briefcase },
  { href: '/risk-center', label: 'Risk Center', icon: Radar },
  { href: '/market-news', label: 'Market News', icon: Newspaper },
  { href: '/watchlist', label: 'Watchlist', icon: Star },
  { href: '/compare-companies', label: 'Compare Companies', icon: CandlestickChart },
  { href: '/ai-chat', label: 'AI Chat', icon: MessageSquare },
  { href: '/reports', label: 'Reports', icon: FileText },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_#dbeafe_0%,_#f8fafc_35%,_#e2e8f0_100%)] dark:bg-[radial-gradient(circle_at_top_right,_#0f172a_0%,_#020617_45%,_#0b1220_100%)]">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-72 border-r border-slate-200/60 bg-white/60 p-6 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/60 lg:block">
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-xl bg-gradient-to-br from-sky-600 to-cyan-500 p-2 text-white">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">InvestIQ Enterprise</h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">Institutional AI Investment Intelligence Platform</p>
            </div>
          </div>
          <nav className="space-y-2">
            {nav.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition',
                    active
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/70 px-4 py-3 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/70 sm:px-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">InvestIQ Enterprise</p>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Institutional AI Investment Intelligence Platform</h2>
              </div>
              <ThemeToggle />
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
