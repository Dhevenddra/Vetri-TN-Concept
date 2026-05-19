import { ReactNode } from 'react';
import { ChevronLeft } from 'lucide-react';

interface ScreenHeaderProps {
  title?: string;
  /** Show the back chevron (left). */
  back?: boolean;
  /** Right slot — usually <TamilToggle />. */
  right?: ReactNode;
}

/**
 * iOS-style nav bar: back chevron left, centered title, right slot.
 * Matches adapted_privilege_card.png / settings_revolut.png discipline.
 */
export default function ScreenHeader({ title, back = true, right }: ScreenHeaderProps) {
  return (
    <div className="relative h-12 px-5 flex items-center justify-between">
      <div className="w-9 flex justify-start">
        {back && (
          <button
            type="button"
            className="w-9 h-9 -ml-2 flex items-center justify-center rounded-full text-ink transition-transform duration-120 active:scale-[0.96]"
            aria-label="Back"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={2.25} />
          </button>
        )}
      </div>
      {title && (
        <h2 className="text-body font-display font-semibold text-ink absolute left-1/2 -translate-x-1/2">
          {title}
        </h2>
      )}
      <div className="min-w-9 flex justify-end">{right}</div>
    </div>
  );
}
