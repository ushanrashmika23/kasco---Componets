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

interface StaffRowProps {
  staff: StaffMember;
  onClick: (staff: StaffMember) => void;
}

const StaffRow: React.FC<StaffRowProps> = ({ staff, onClick }) => {
  return (
    <tr
      className={`${staff.available ? "bg-success-opacity" : "bg-error-opacity"
        } border-b border-neutral-200 hover:bg-neutral-50 transition-colors cursor-pointer`}
      onClick={() => onClick(staff)}
    >
      <td className="px-4 lg:px-6 py-4">
        <div className="flex items-center">
          <StatusIndicator 
            status={staff.available ? 'available' : 'unavailable'} 
            size="md"
            className="mr-2"
          />
          <span className="text-neutral-600 text-xs lg:text-sm">
            {staff.available ? "Available" : "Unavailable"}
          </span>
        </div>
      </td>
      <td className="px-4 lg:px-6 py-4 text-neutral-800 font-medium text-sm lg:text-base">
        {staff.name}
      </td>
      <td className="px-4 lg:px-6 py-4 text-neutral-600 text-sm lg:text-base">
        {staff.occupation}
      </td>
      <td className="px-4 lg:px-6 py-4 text-neutral-600 text-sm lg:text-base">
        {staff.location}
      </td>
      <td className="px-4 lg:px-6 py-4">
        <a
          href={`mailto:${staff.email}`}
          className="text-primary hover:text-primary-dark underline transition-colors text-xs lg:text-sm break-all"
          onClick={(e) => e.stopPropagation()}
        >
          {staff.email}
        </a>
      </td>
    </tr>
  );
};

export default StaffRow;
