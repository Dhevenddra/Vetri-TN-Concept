import { Home, LayoutGrid, Megaphone, User, Plus } from 'lucide-react';

type NavKey = 'home' | 'services' | 'issues' | 'profile';

interface FloatingNavProps {
  active?: NavKey;
  /** Show the red badge dot on Issues. */
  issuesBadge?: boolean;
}

const ITEMS: { key: NavKey; label: string; Icon: typeof Home }[] = [
  { key: 'home', label: 'Home', Icon: Home },
  { key: 'services', label: 'Services', Icon: LayoutGrid },
  { key: 'issues', label: 'Issues', Icon: Megaphone },
  { key: 'profile', label: 'Profile', Icon: User },
];

/**
 * Full-width glassmorphic bottom nav — sticky to the screen base, frosted
 * translucent surface, 4 evenly-spaced destinations on a 5-column grid
 * with an elevated red action button in the centre slot (the screen's
 * single e3 red bloom + a quick-complaint shortcut).
 */
export default function FloatingNav({ active = 'home', issuesBadge = true }: FloatingNavProps) {
  const left = ITEMS.slice(0, 2);
  const right = ITEMS.slice(2);

  const Item = ({ item }: { item: (typeof ITEMS)[number] }) => {
    const on = item.key === active;
    return (
      <button
        type="button"
        className="relative flex flex-col items-center justify-end gap-1 pb-0.5 transition-transform duration-120 active:scale-[0.94]"
      >
        {item.key === 'issues' && issuesBadge && (
          <span className="absolute top-0 right-[26%] w-2 h-2 rounded-full bg-tvk-red ring-2 ring-white" />
        )}
        <item.Icon
          className={on ? 'text-tvk-red' : 'text-ink-3'}
          style={{ width: 23, height: 23 }}
          strokeWidth={on ? 2.5 : 2}
          fill={on ? 'currentColor' : 'none'}
        />
        <span
          className={`text-[10px] font-medium ${on ? 'text-tvk-red' : 'text-ink-3'}`}
        >
          {item.label}
        </span>
      </button>
    );
  };

  return (
    <div className="sticky bottom-0 z-40 mt-4">
      <div
        className="grid grid-cols-5 items-end px-2 pt-3 pb-6 border-t border-black/[0.06]"
        style={{
          background: 'rgba(255, 248, 243, 0.72)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          boxShadow: '0 -8px 28px rgba(15,17,21,0.06)',
        }}
      >
        {left.map((i) => (
          <Item key={i.key} item={i} />
        ))}

        {/* Centre slot — elevated red action (quick complaint) */}
        <div className="flex justify-center">
          <button
            type="button"
            aria-label="Raise a complaint"
            className="-translate-y-5 w-14 h-14 rounded-full bg-tvk-red text-white flex items-center justify-center red-bloom ring-4 ring-white/70 transition-transform duration-120 active:scale-[0.94]"
          >
            <Plus className="w-7 h-7" strokeWidth={2.5} />
          </button>
        </div>

        {right.map((i) => (
          <Item key={i.key} item={i} />
        ))}
      </div>
    </div>
  );
}
