import { ReactNode } from 'react';

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'red' | 'black';
  fullWidth?: boolean;
  className?: string;
}

export default function PrimaryButton({
  children,
  onClick,
  variant = 'red',
  fullWidth = true,
  className = '',
}: PrimaryButtonProps) {
  const base =
    'py-4 px-6 text-base font-semibold rounded-md transition-all duration-120 ease-out-expo active:scale-[0.96]';
  const styles =
    variant === 'red'
      ? 'bg-tvk-red text-white red-bloom hover:bg-tvk-red-deep'
      : 'bg-ink text-white hover:bg-ink-2 shadow-e2';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${base} ${styles} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {children}
    </button>
  );
}
