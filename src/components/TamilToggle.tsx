import { useState } from 'react';

interface TamilToggleProps {
  defaultValue?: 'en' | 'ta';
  onChange?: (value: 'en' | 'ta') => void;
}

export default function TamilToggle({ defaultValue = 'en', onChange }: TamilToggleProps) {
  const [value, setValue] = useState<'en' | 'ta'>(defaultValue);

  const handle = (next: 'en' | 'ta') => {
    setValue(next);
    onChange?.(next);
  };

  return (
    <div className="inline-flex items-center bg-surface-tint rounded-full p-1 shadow-e1">
      <button
        type="button"
        onClick={() => handle('en')}
        className={`px-3 py-1 text-caption rounded-full transition-all duration-120 ${
          value === 'en'
            ? 'bg-surface text-ink shadow-e1 font-semibold'
            : 'text-ink-3'
        }`}
      >
        Eng
      </button>
      <button
        type="button"
        onClick={() => handle('ta')}
        className={`px-3 py-1 text-caption rounded-full transition-all duration-120 font-tamil ${
          value === 'ta'
            ? 'bg-surface text-ink shadow-e1 font-semibold'
            : 'text-ink-3'
        }`}
      >
        தமிழ்
      </button>
    </div>
  );
}
