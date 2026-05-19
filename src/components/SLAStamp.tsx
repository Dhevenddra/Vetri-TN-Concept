interface SLAStampProps {
  /** SLA window in days. Default 15. */
  days?: number;
  className?: string;
}

/**
 * The civic-specific component. Appears on every service interaction —
 * a quiet promise that the state is bound by the Right to Services Act.
 * 📜 is one of the few sanctioned emoji (per build-rules).
 */
export default function SLAStamp({ days = 15, className = '' }: SLAStampProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-sm bg-tvk-peach/35 pl-2.5 pr-3 py-2 ${className}`}
    >
      <span className="text-[13px] leading-none">📜</span>
      <span className="text-caption text-ink-2">
        <span className="font-semibold text-ink">Right to Services Act</span>
        <span className="text-ink-3"> · Avg {days} days SLA</span>
      </span>
    </div>
  );
}
