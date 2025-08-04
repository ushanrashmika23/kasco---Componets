import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface IconButtonProps {
  icon: LucideIcon;
  onClick?: () => void;
  size?: number;
  variant?: 'primary' | 'neutral' | 'ghost' | 'success';
  className?: string;
  disabled?: boolean;
  'aria-label'?: string;
  title?: string;
}

const IconButton: React.FC<IconButtonProps> = ({
  icon: Icon,
  onClick,
  size = 20,
  variant = 'ghost',
  className = '',
  disabled = false,
  'aria-label': ariaLabel,
  title,
}) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-primary-dark focus:ring-primary p-2',
    neutral: 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 focus:ring-neutral-500 p-2',
    ghost: 'text-neutral-400 hover:text-primary hover:bg-primary/10 focus:ring-primary p-1',
    success: 'bg-success text-white hover:bg-success/90 focus:ring-success p-2',
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;
  
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
      title={title}
    >
      <Icon size={size} />
    </button>
  );
};

export default IconButton;
