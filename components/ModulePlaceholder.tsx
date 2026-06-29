import { ReactNode } from 'react';

export default function ModulePlaceholder({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <section className="space-y-6 animate-fade-in-slow">
      <div className="glass-card p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">InvestIQ Enterprise Module</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-slate-100">{title}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}
