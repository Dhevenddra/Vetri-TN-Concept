interface PillTabProps {
  options: string[];
  value: string;
  onChange?: (v: string) => void;
  className?: string;
}

/**
 * Segmented control. The active segment is a white pill with e1 lift on
 * a surface-tint track — exactly the Virtual / Physical tab in
 * adapted_privilege_card.png.
 */
export default function PillTab({ options, value, onChange, className = '' }: PillTabProps) {
  return (
    <div
      className={`inline-flex w-full items-center bg-surface-tint rounded-full p-1 ${className}`}
    >
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange?.(opt)}
            className={`flex-1 text-caption font-semibold py-2.5 rounded-full transition-all duration-120 ${
              active ? 'bg-surface text-ink shadow-e1' : 'text-ink-3'
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
