import React from 'react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  onClick,
  className = '',
  icon: Icon,
  type = 'button',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-[0.98] select-none touch-target focus:outline-none';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 rounded-xl gap-1.5 min-h-[36px]',
    md: 'text-sm px-4 py-2.5 rounded-2xl gap-2 min-h-[44px]',
    lg: 'text-base px-6 py-3.5 rounded-2xl gap-2.5 min-h-[50px] font-semibold',
  };

  const variantStyles = {
    primary:
      'bg-[var(--primary)] text-white sepia:text-[#FFFDF7] shadow-sm hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed',
    secondary:
      'bg-[var(--secondary)] text-white shadow-sm hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed',
    outline:
      'border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--surface-hover)] disabled:opacity-50 disabled:cursor-not-allowed',
    ghost:
      'bg-transparent text-[var(--text)] hover:bg-[var(--surface-hover)] disabled:opacity-40 disabled:cursor-not-allowed',
    subtle:
      'bg-[var(--primary-subtle)] text-[var(--primary-text)] hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-1" />
      ) : Icon ? (
        <Icon className={size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-5 h-5' : 'w-4.5 h-4.5'} />
      ) : null}
      {children}
    </button>
  );
}
