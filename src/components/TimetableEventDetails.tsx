import React from "react";
import { Clock, MapPin, BookOpen, User, X, Monitor, Users } from "lucide-react";

interface Props {
  event: {
    title: string;
    start: string;
    end: string;
    location: string;
    lecturer: string;
    type: string;
  };
  onClose: () => void;
  isMobile?: boolean;
}

const TimetableEventDetails: React.FC<Props> = ({ event, onClose, isMobile = false }) => {
  // Helper function to get the appropriate icon for event type
  const getEventTypeIcon = () => {
    const type = event.type.toLowerCase();
    if (type === 'practical') return Monitor;
    if (type === 'lecture') return BookOpen;
    return Users;
  };

  const EventTypeIcon = getEventTypeIcon();

  if (isMobile) {
    return (
      <>
        {/* Mobile Overlay */}
        <div
          className="fixed inset-0 bg-black/50 z-50"
          onClick={onClose}
        />

        {/* Mobile slide-up modal */}
        <div className="fixed inset-x-0 bottom-0 z-50 transform translate-y-0 transition-transform duration-300 ease-in-out animate-in slide-in-from-bottom">
          <div className="bg-white rounded-t-3xl shadow-2xl border-t border-neutral-200 max-h-[80vh] overflow-hidden">
            {/* Handle bar */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1 bg-neutral-300 rounded-full"></div>
            </div>

            {/* Header */}
            <div className="bg-gradient-to-br from-primary via-primary-light to-secondary p-6 text-white relative mx-4 rounded-2xl mb-4">
              <button
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-all duration-200"
                onClick={onClose}
              >
                <X size={18} className="text-white" />
              </button>

              <div className="pr-12">
                <h3 className="text-xl font-bold leading-tight mb-1">
                  {event.title}
                </h3>
                <div className="inline-flex items-center">
                  <EventTypeIcon size={12} className="mr-1.5 text-white/90" />
                  <p className="text-white/90 text-xs font-medium capitalize">
                    {event.type}
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 pt-0 space-y-3 max-h-[50vh] overflow-y-auto">
              <div className="flex items-center p-4 bg-surface rounded-xl border border-neutral-100 hover:shadow-sm transition-all duration-200 cursor-pointer">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Clock size={20} className="text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-xs font-medium text-neutral-500 mb-0.5">Time</p>
                  <p className="text-sm text-neutral-700 font-semibold">
                    {event.start} - {event.end}
                  </p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-surface rounded-xl border border-neutral-100 hover:shadow-sm transition-all duration-200 cursor-pointer">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                  <MapPin size={20} className="text-emerald-600" />
                </div>
                <div className="ml-4">
                  <p className="text-xs font-medium text-neutral-500 mb-0.5">
                    Location
                  </p>
                  <p className="text-sm text-neutral-700 font-semibold">
                    {event.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-surface rounded-xl border border-neutral-100 hover:shadow-sm transition-all duration-200 cursor-pointer">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                  <User size={20} className="text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-xs font-medium text-neutral-500 mb-0.5">
                    Lecturer
                  </p>
                  <p className="text-sm text-neutral-700 font-semibold">
                    {event.lecturer}
                  </p>
                </div>
              </div>
            </div>

            {/* Safe area for mobile */}
            <div className="h-8"></div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="w-full h-full flex flex-col bg-white rounded-xl shadow-lg border border-neutral-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary via-primary-light to-secondary p-6 text-white relative flex-shrink-0">
        <button
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-all duration-200"
          onClick={onClose}
        >
          <X size={18} className="text-white" />
        </button>

        <div className="pr-12">
          <h3 className="text-xl font-bold leading-tight mb-1">
            {event.title}
          </h3>
          <div className="inline-flex items-center">
            <EventTypeIcon size={12} className="mr-1.5 text-white/90" />
            <p className="text-white/90 text-xs font-medium capitalize">
              {event.type}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 p-6 space-y-3 overflow-y-auto">
        <div className="flex items-center p-4 bg-surface rounded-xl border border-neutral-100 hover:shadow-sm transition-all duration-200 cursor-pointer">
          <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
            <Clock size={20} className="text-blue-600" />
          </div>
          <div className="ml-4">
            <p className="text-xs font-medium text-neutral-500 mb-0.5">Time</p>
            <p className="text-sm text-neutral-700 font-semibold">
              {event.start} - {event.end}
            </p>
          </div>
        </div>

        <div className="flex items-center p-4 bg-surface rounded-xl border border-neutral-100 hover:shadow-sm transition-all duration-200 cursor-pointer">
          <div className="flex-shrink-0 w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
            <MapPin size={20} className="text-emerald-600" />
          </div>
          <div className="ml-4">
            <p className="text-xs font-medium text-neutral-500 mb-0.5">
              Location
            </p>
            <p className="text-sm text-neutral-700 font-semibold">
              {event.location}
            </p>
          </div>
        </div>

        <div className="flex items-center p-4 bg-surface rounded-xl border border-neutral-100 hover:shadow-sm transition-all duration-200 cursor-pointer">
          <div className="flex-shrink-0 w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
            <User size={20} className="text-purple-600" />
          </div>
          <div className="ml-4">
            <p className="text-xs font-medium text-neutral-500 mb-0.5">
              Lecturer
            </p>
            <p className="text-sm text-neutral-700 font-semibold">
              {event.lecturer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimetableEventDetails;
