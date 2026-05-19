import { ReactNode } from 'react';

interface InputFieldProps {
  label?: string;
  value?: string;
  placeholder?: string;
  /** Left adornment, e.g. the 🇮🇳 +91 country chip. */
  left?: ReactNode;
  /** Active = focused look: red ring + blinking caret after the value. */
  active?: boolean;
  /** Trailing node (e.g. a calendar / chevron icon). */
  trailing?: ReactNode;
  className?: string;
}

/**
 * Soft cream-filled input. The siren.uix onboarding floor is flat; we
 * exceed it with e1 elevation, a calm focus ring, and a real caret.
 * (onboard_pinterest.png input treatment.)
 */
export default function InputField({
  label,
  value,
  placeholder,
  left,
  active = false,
  trailing,
  className = '',
}: InputFieldProps) {
  return (
    <div className={className}>
      {label && (
        <label className="block text-caption font-medium text-ink-3 mb-1.5 px-1">
          {label}
        </label>
      )}
      <div
        className={`flex items-center gap-2.5 h-[56px] px-4 rounded-md bg-surface-tint shadow-e1 transition-all duration-120 ${
          active ? 'ring-2 ring-tvk-red/70 bg-surface' : 'ring-1 ring-black/[0.03]'
        }`}
      >
        {left && <div className="shrink-0 text-body text-ink">{left}</div>}
        <div className="flex-1 flex items-center min-w-0">
          {value ? (
            <span className="text-body text-ink truncate">{value}</span>
          ) : (
            <span className="text-body text-ink-3 truncate">{placeholder}</span>
          )}
          {active && (
            <span className="caret-blink ml-0.5 w-[2px] h-5 bg-tvk-red rounded-full" />
          )}
        </div>
        {trailing && <div className="shrink-0 text-ink-3">{trailing}</div>}
      </div>
    </div>
  );
}
