import { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

interface RowItemProps {
  icon?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Right side: value text, chip, toggle. Defaults to a chevron. */
  right?: ReactNode;
  /** Hide the default chevron when no custom right is given. */
  noChevron?: boolean;
  /** Soft icon tile tint. */
  tone?: 'neutral' | 'red' | 'coral' | 'success' | 'warn';
  className?: string;
  onClick?: () => void;
}

const toneMap = {
  neutral: 'bg-surface-tint text-ink-2',
  red: 'bg-tvk-red/10 text-tvk-red',
  coral: 'bg-tvk-coral/15 text-tvk-coral',
  success: 'bg-status-success/10 text-status-success',
  warn: 'bg-status-warn/12 text-status-warn',
};

/**
 * The list atom — icon tile, title + subtitle, right value/chevron.
 * Spacing and the ink-3 chevron come straight from settings_revolut.png.
 */
export default function RowItem({
  icon,
  title,
  subtitle,
  right,
  noChevron = false,
  tone = 'neutral',
  className = '',
  onClick,
}: RowItemProps) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3.5 py-3 transition-all duration-120 active:scale-[0.99] ${className}`}
    >
      {icon && (
        <div
          className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${toneMap[tone]}`}
        >
          {icon}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-body font-medium text-ink truncate">{title}</p>
        {subtitle && (
          <p className="text-caption text-ink-3 truncate mt-0.5">{subtitle}</p>
        )}
      </div>
      <div className="shrink-0 flex items-center gap-2">
        {right}
        {!right && !noChevron && (
          <ChevronRight className="w-5 h-5 text-ink-3" strokeWidth={2} />
        )}
      </div>
    </div>
  );
}
