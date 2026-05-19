import { ReactNode } from 'react';

interface HeroAction {
  label: string;
  icon: ReactNode;
}

interface HeroStat {
  value: string;
  label: string;
}

interface HeroGradientCardProps {
  label: string;
  /** Big single number (Family strip). Ignored when `stats` is given. */
  amount?: string;
  sub?: ReactNode;
  /** Civic-pulse mode: three stats instead of one money number (Home). */
  stats?: HeroStat[];
  actions?: HeroAction[];
  /** 'full' = home hero, 'strip' = the smaller Family header card. */
  variant?: 'full' | 'strip';
  className?: string;
}

/**
 * THE signature element. complete_design_vibe.png is the north star:
 * one bold gradient moment, a soft red bloom beneath it, white pills,
 * an emblem watermark — everything else on the screen stays quiet.
 * Used exactly twice: Home (full) and Family (strip).
 */
export default function HeroGradientCard({
  label,
  amount,
  sub,
  stats,
  actions,
  variant = 'full',
  className = '',
}: HeroGradientCardProps) {
  const isStrip = variant === 'strip';
  return (
    <div
      className={`relative overflow-hidden bg-hero-gradient shadow-e3 ${
        isStrip ? 'rounded-xl p-5' : 'rounded-2xl p-6'
      } ${className}`}
    >
      {/* Inner sheen — the soft light bloom seen in the references */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(70% 60% at 18% 30%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 58%)',
        }}
      />

      {/* TN civic seal watermark, top-right, 15% */}
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        className={`absolute text-white pointer-events-none ${
          isStrip ? 'w-16 h-16 top-3 right-3' : 'w-24 h-24 top-4 right-4'
        }`}
        style={{ opacity: 0.15 }}
      >
        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="1" />
        <path
          d="M50 16 L54 40 L78 40 L58 54 L66 78 L50 63 L34 78 L42 54 L22 40 L46 40 Z"
          fill="currentColor"
        />
      </svg>

      <div className="relative">
        <p
          className={`text-white/80 font-medium ${
            isStrip ? 'text-caption' : 'text-caption'
          }`}
        >
          {label}
        </p>
        {stats ? (
          <div className="flex mt-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex-1 ${
                  i > 0 ? 'pl-4 border-l border-white/20' : 'pr-2'
                }`}
              >
                <p className="text-white font-display font-semibold text-[34px] leading-none">
                  {s.value}
                </p>
                <p className="text-white/70 text-[11px] leading-tight mt-1.5">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <>
            <p
              className={`text-white font-display tracking-tight mt-1 ${
                isStrip ? 'text-[28px] leading-tight' : 'text-[44px] leading-[1.05]'
              }`}
            >
              {amount}
            </p>
            {sub && (
              <p className="text-white/75 text-caption mt-1.5 font-medium">
                {sub}
              </p>
            )}
          </>
        )}

        {actions && actions.length > 0 && (
          <div className="flex gap-2.5 mt-5">
            {actions.map((a) => (
              <button
                key={a.label}
                type="button"
                className="flex-1 flex items-center justify-center gap-1.5 bg-white text-ink text-caption font-semibold py-3 rounded-full transition-transform duration-120 active:scale-[0.96]"
              >
                {a.icon}
                {a.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
