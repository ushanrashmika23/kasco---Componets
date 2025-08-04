import React from 'react';

interface StatusIndicatorProps {
  status: 'available' | 'unavailable' | 'ongoing' | 'past' | 'upcoming';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  size = 'md',
  showLabel = false,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };
  
  const statusConfig = {
    available: {
      color: 'bg-success',
      label: 'Available',
    },
    unavailable: {
      color: 'bg-error',
      label: 'Unavailable',
    },
    ongoing: {
      color: 'bg-warning',
      label: 'Ongoing',
    },
    past: {
      color: 'bg-neutral-400',
      label: 'Past',
    },
    upcoming: {
      color: 'bg-primary',
      label: 'Upcoming',
    },
  };
  
  const config = statusConfig[status];
  
  return (
    <div className={`inline-flex items-center ${className}`}>
      <span
        className={`${sizeClasses[size]} ${config.color} rounded-full flex-shrink-0`}
      />
      {showLabel && (
        <span className="ml-2 text-xs text-neutral-600 font-medium">
          {config.label}
        </span>
      )}
    </div>
  );
};

export default StatusIndicator;
