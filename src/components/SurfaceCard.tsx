import { ReactNode } from 'react';

interface SurfaceCardProps {
  children: ReactNode;
  className?: string;
  /** e1 = subtle, e2 = raised (default). Locked elevation rules. */
  elevation?: 'e1' | 'e2';
  onClick?: () => void;
}

/**
 * White surface, lg radius, e2 elevation. The building block for
 * everything that isn't the hero card. (settings_revolut.png rhythm.)
 */
export default function SurfaceCard({
  children,
  className = '',
  elevation = 'e2',
  onClick,
}: SurfaceCardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-surface rounded-lg ${
        elevation === 'e2' ? 'shadow-e2' : 'shadow-e1'
      } ${className}`}
    >
      {children}
    </div>
  );
}
