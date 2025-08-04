import React from 'react';
import { X, User, MapPin, Mail } from 'lucide-react';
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

interface StaffDetailsProps {
    staff: StaffMember;
    onClose: () => void;
}

const StaffDetails: React.FC<StaffDetailsProps> = ({ staff, onClose }) => {
    return (
        <>
            {/* Header */}
            <div className="bg-gradient-to-br from-primary via-primary-light to-secondary p-6 text-white relative mx-4 rounded-2xl mb-4">
                <button
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-all duration-200"
                    onClick={onClose}
                >
                    <X size={18} className="text-white" />
                </button>

                <div className="pr-12">
                    <h3 className="text-lg sm:text-xl font-bold leading-tight mb-1">
                        {staff.name}
                    </h3>
                    <div className="inline-flex items-center">
                        <User size={14} className="mr-1.5 text-white/90" />
                        <p className="text-white/90 text-sm font-medium">
                            {staff.occupation}
                        </p>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 pt-0 space-y-3 max-h-[50vh] overflow-y-auto">
                {/* Availability Status */}
                <div className="flex items-center p-4 bg-surface rounded-xl border border-neutral-100 hover:shadow-sm transition-all duration-200">
                    <div
                        className={`flex-shrink-0 w-12 h-12 ${staff.available ? "bg-green-50" : "bg-red-50"
                            } rounded-xl flex items-center justify-center`}
                    >
                        <StatusIndicator
                            status={staff.available ? 'available' : 'unavailable'}
                            size="lg"
                        />
                    </div>
                    <div className="ml-4">
                        <p className="text-xs sm:text-sm font-medium text-neutral-500 mb-0.5">
                            Status
                        </p>
                        <p
                            className={`text-sm sm:text-base font-semibold ${staff.available ? "text-success" : "text-error"
                                }`}
                        >
                            {staff.available ? "Available" : "Unavailable"}
                        </p>
                    </div>
                </div>

                {/* Location */}
                <div className="flex items-center p-4 bg-surface rounded-xl border border-neutral-100 hover:shadow-sm transition-all duration-200">
                    <div className="flex-shrink-0 w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                        <MapPin size={20} className="text-emerald-600" />
                    </div>
                    <div className="ml-4">
                        <p className="text-xs sm:text-sm font-medium text-neutral-500 mb-0.5">
                            Location
                        </p>
                        <p className="text-sm sm:text-base text-neutral-700 font-semibold">
                            {staff.location}
                        </p>
                    </div>
                </div>

                {/* Email */}
                <div className="flex items-center p-4 bg-surface rounded-xl border border-neutral-100 hover:shadow-sm transition-all duration-200">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                        <Mail size={20} className="text-blue-600" />
                    </div>
                    <div className="ml-4 flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-neutral-500 mb-0.5">
                            Email
                        </p>
                        <a
                            href={`mailto:${staff.email}`}
                            className="text-sm sm:text-base text-primary hover:text-primary-dark font-semibold underline break-all"
                        >
                            {staff.email}
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
};

export default StaffDetails;
