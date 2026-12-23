import React from 'react';

interface ProgressRingProps {
  value: number; // 0..100
  size?: number;
  stroke?: number;
  color: string;
  trackColor?: string;
  labelClassName?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  value,
  size = 44,
  stroke = 4.5,
  color,
  trackColor = 'rgba(255,255,255,0.65)',
  labelClassName = 'text-[10.5px] font-bold text-[#17171C]',
}) => {
  const clamped = Math.max(0, Math.min(100, value));
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (clamped / 100) * circ;

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={trackColor}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <span className={`absolute tabular-nums ${labelClassName}`}>{clamped}%</span>
    </div>
  );
};
