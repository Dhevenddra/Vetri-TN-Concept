interface StepIndicatorProps {
  current: number;
  total: number;
  /** Optional trailing label, e.g. "Department" → "Step 1 of 3 · Department". */
  label?: string;
}

/**
 * Onboarding progress. The siren.uix floor uses a flat green sliver;
 * we exceed it — a thin track on surface-tint with a peach→red fill,
 * rounded ends, and a quiet "Step n of N" line.
 */
export default function StepIndicator({ current, total, label }: StepIndicatorProps) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="px-6 pt-2">
      <div className="flex items-baseline justify-between mb-2">
        <p className="text-caption font-semibold text-ink-2">
          Step <span className="text-tvk-red">{current}</span> of {total}
          {label && <span className="text-ink-3 font-medium"> · {label}</span>}
        </p>
        <p className="text-caption text-ink-3 font-mono">{pct}%</p>
      </div>
      <div className="h-1.5 rounded-full bg-surface-tint overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-tvk-peach via-tvk-coral to-tvk-red transition-all duration-280 ease-out-expo"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
