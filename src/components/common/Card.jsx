import React from 'react';

export function Card({
  children,
  className = '',
  onClick,
  hoverable = false,
  highlighted = false,
  ...props
}) {
  const isClickable = Boolean(onClick);

  return (
    <div
      onClick={onClick}
      className={`bg-[var(--surface)] border ${
        highlighted ? 'border-[var(--primary)] ring-2 ring-[var(--primary-subtle)]' : 'border-[var(--border)]'
      } rounded-2xl p-4 transition-all duration-200 ${
        isClickable || hoverable
          ? 'cursor-pointer hover:border-[var(--primary-light)] hover:shadow-md active:scale-[0.99]'
          : 'shadow-[var(--card-shadow)]'
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
