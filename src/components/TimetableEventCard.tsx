import React from "react";
import { BookOpen, Monitor, Users, Clock, MapPin } from "lucide-react";

interface EventType {
    id: number;
    title: string;
    day: string;
    start: string;
    end: string;
    location: string;
    lecturer: string;
    type: string;
    icon: string;
}

interface TimetableEventCardProps {
    event: EventType;
    style: {
        top: string;
        height: string;
    };
    positioning: {
        width: string;
        left: string;
        zIndex: number;
    };
    isPast: boolean;
    isOngoing: boolean;
    progress: number;
    onClick: (event: EventType) => void;
}

const getEventIcon = (type: string) => {
    switch (type.toLowerCase()) {
        case "lecture":
            return <BookOpen size={10} />;
        case "practical":
            return <Monitor size={10} />;
        case "tutorial":
            return <Users size={10} />;
        default:
            return <Clock size={10} />;
    }
};

const TimetableEventCard: React.FC<TimetableEventCardProps> = ({
    event,
    style,
    positioning,
    isPast,
    isOngoing,
    progress,
    onClick,
}) => {
    return (
        <button
            className={`absolute rounded-lg shadow-md text-left text-white p-2 cursor-pointer hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02] overflow-hidden ${isPast
                ? "bg-gradient-to-b from-neutral-400 to-neutral-500"
                : isOngoing
                    ? "bg-gradient-to-b from-primary to-primary-light"
                    : "bg-gradient-to-b from-primary to-primary-light"
                }`}
            style={{
                ...style,
                width: positioning.width,
                left: positioning.left,
                zIndex: positioning.zIndex,
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.zIndex = "100";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.zIndex = positioning.zIndex.toString();
            }}
            onClick={() => onClick(event)}
        >
            {/* Progress indicator for ongoing events */}
            {isOngoing && (
                <div
                    className="absolute inset-0 bg-gradient-to-b from-neutral-400 to-transparent rounded-lg"
                    style={{
                        background: `linear-gradient(to bottom, #A3A3A3 ${progress}%, transparent ${progress}%)`,
                        zIndex: -1,
                    }}
                />
            )}

            <div className="flex items-start justify-between mb-1 relative z-10">
                <div className="flex items-center min-w-0 flex-1">
                    <div className="flex-shrink-0 mr-1.5">{getEventIcon(event.type)}</div>
                    <span className="font-semibold text-xs leading-tight">
                        {event.title}
                    </span>
                </div>
            </div>

            <div className="flex items-center mb-1 relative z-10">
                <Clock size={8} className="flex-shrink-0 mr-1 opacity-75" />
                <span className="text-xs opacity-90">
                    {event.start} - {event.end}
                </span>
            </div>

            <div className="flex items-center mb-1 relative z-10">
                <MapPin size={8} className="flex-shrink-0 mr-1 opacity-75" />
                <span className="text-xs opacity-80 truncate">{event.location}</span>
            </div>

            {/* Optional lecturer information - currently commented out
      <div className="flex items-center">
        <div className="flex-shrink-0 w-2 h-2 bg-white/30 rounded-full mr-1"></div>
        <span className="text-xs opacity-75 truncate">
          {event.lecturer}
        </span>
      </div> */}
        </button>
    );
};

export default TimetableEventCard;
