import React from 'react';

export function ProgressBar({
  value = 0,
  max = 100,
  color = 'primary', // 'primary' | 'secondary' | 'accent' | 'success'
  height = 'h-2.5',
  showLabel = false,
  label = '',
  className = '',
}) {
  const percentage = Math.min(100, Math.max(0, max > 0 ? (value / max) * 100 : 0));

  const colorStyles = {
    primary: 'bg-[var(--primary)]',
    secondary: 'bg-[var(--secondary)]',
    accent: 'bg-[var(--accent)]',
    success: 'bg-[var(--success)]',
  };

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center text-xs font-medium text-[var(--text-muted)] mb-1.5">
          <span>{label}</span>
          <span>
            {value} / {max} ({Math.round(percentage)}%)
          </span>
        </div>
      )}
      <div className={`w-full bg-[var(--border)] rounded-full overflow-hidden ${height}`}>
        <div
          className={`${height} rounded-full ${
            percentage >= 100 ? 'transition-none' : 'transition-[width] duration-150 ease-out'
          } ${colorStyles[color] || colorStyles.primary}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
