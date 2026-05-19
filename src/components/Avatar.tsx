interface AvatarProps {
  initials: string;
  /** Tailwind gradient classes, e.g. "from-tvk-peach to-tvk-coral". */
  gradient?: string;
  size?: number;
}

/**
 * Initials avatar on a soft gradient — used in Family + Settings.
 * Gradient (not photo) keeps the civic tone warm but not personal.
 */
export default function Avatar({
  initials,
  gradient = 'from-tvk-peach to-tvk-coral',
  size = 44,
}: AvatarProps) {
  return (
    <div
      className={`shrink-0 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-semibold`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </div>
  );
}
