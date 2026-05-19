interface SectionLabelProps {
  children: string;
}

/**
 * Small-caps section header. Restraint reference: settings_revolut.png —
 * section labels are quiet, uppercase, ink-3, generous space below.
 */
export default function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="text-caption font-semibold uppercase tracking-[0.08em] text-ink-3 px-1 mb-2">
      {children}
    </p>
  );
}
