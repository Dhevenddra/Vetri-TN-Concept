import { useId } from 'react';

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  className?: string;
}

/**
 * Minimal sparkline — thin coral→red gradient stroke, no axes, no grid,
 * no labels. Same visual family as the governance bar chart. Kept as a
 * hand SVG (not Recharts) so it stays light at 24px and many instances.
 */
export default function Sparkline({
  data,
  width = 64,
  height = 24,
  className = '',
}: SparklineProps) {
  const id = useId().replace(/:/g, '');
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pad = 2;
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (width - pad * 2);
    const y =
      pad + (1 - (v - min) / (max - min || 1)) * (height - pad * 2);
    return [x, y] as const;
  });
  const d = pts
    .map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ');

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF8A78" />
          <stop offset="100%" stopColor="#E5121C" />
        </linearGradient>
      </defs>
      <path
        d={d}
        fill="none"
        stroke={`url(#spark-${id})`}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
