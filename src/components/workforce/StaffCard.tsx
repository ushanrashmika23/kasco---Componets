import React from 'react';
import StatusIndicator from '../ui/StatusIndicator';

interface StaffMember {
  name: string;
  occupation: string;
  location: string;
  email: string;
  available: boolean;
  department: string;
  faculty: string;
}

interface StaffCardProps {
  staff: StaffMember;
  onClick: (staff: StaffMember) => void;
}

const StaffCard: React.FC<StaffCardProps> = ({ staff, onClick }) => {
  return (
    <div
      onClick={() => onClick(staff)}
      className="bg-white rounded-lg shadow-sm border border-neutral-200 p-4 hover:shadow-md transition-all cursor-pointer"
    >
      <div className="flex items-center">
        {/* Availability indicator */}
        <div className="flex-shrink-0 mr-3">
          <StatusIndicator 
            status={staff.available ? 'available' : 'unavailable'} 
            size="md"
          />
        </div>

        {/* Staff info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm sm:text-base font-semibold text-neutral-800 truncate">
            {staff.name}
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 truncate">
            {staff.occupation}
          </p>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            {staff.available ? "Available" : "Unavailable"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StaffCard;
