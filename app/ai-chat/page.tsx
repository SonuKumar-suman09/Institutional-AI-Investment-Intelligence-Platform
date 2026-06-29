import ModulePlaceholder from '@/components/ModulePlaceholder';

export default function AIChatPage() {
  return (
    <ModulePlaceholder
      title="AI Chat"
      subtitle="Ask direct investment questions and receive institutional-style responses grounded in the latest analysis."
    >
      <div className="glass-card p-6 text-sm text-slate-700 dark:text-slate-300">
        <p className="font-semibold">Try prompts:</p>
        <ul className="mt-2 space-y-2">
          <li>Should I buy NVIDIA for a 5-year horizon?</li>
          <li>Why is Tesla considered high beta?</li>
          <li>Compare Amazon and Apple on margins and moat.</li>
          <li>Explain ROE in simple terms with examples.</li>
        </ul>
      </div>
    </ModulePlaceholder>
  );
}
