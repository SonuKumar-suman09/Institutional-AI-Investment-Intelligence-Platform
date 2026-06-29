'use client';

interface MetricsTableProps {
  metrics: Record<string, any>;
}

export default function MetricsTable({ metrics }: MetricsTableProps) {
  if (!metrics || Object.keys(metrics).length === 0) {
    return null;
  }

  const entries = Object.entries(metrics);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Key Financial Metrics</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Metric</th>
              <th className="px-4 py-3 text-right font-semibold text-slate-700">Value</th>
            </tr>
          </thead>
          <tbody>
            {entries.map(([key, value]) => (
              <tr key={key} className="border-b border-slate-100 hover:bg-slate-50 transition">
                <td className="px-4 py-3 text-slate-700 font-medium">
                  {key
                    .replace(/([A-Z])/g, ' $1')
                    .replace(/^./, (str) => str.toUpperCase())
                    .trim()}
                </td>
                <td className="px-4 py-3 text-right text-slate-900 font-semibold">
                  {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
