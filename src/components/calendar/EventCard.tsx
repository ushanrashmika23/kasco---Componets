import React from 'react';
import { Clock, MapPin } from 'lucide-react';
import type { TimetableEvent } from '../../data/mockEvents';

interface EventCardProps {
    event: TimetableEvent;
    onClick: (event: TimetableEvent) => void;
    style?: React.CSSProperties;
    className?: string;
    isShortEvent?: boolean;
    eventState: 'past' | 'ongoing' | 'upcoming';
    progress?: number;
}

const EventCard: React.FC<EventCardProps> = ({
    event,
    onClick,
    style,
    className = '',
    isShortEvent = false,
    eventState,
    progress = 0,
}) => {
    return (
        <div
            className={`absolute pointer-events-auto group hover:!z-[100] ${className}`}
            style={style}
        >
            <div
                className={`
            h-full w-full rounded-lg shadow-md cursor-pointer
            transition-all duration-200 hover:scale-[1.02]
            border-2 p-2 text-white overflow-visible relative
            group-hover:shadow-xl group-hover:shadow-black/30
          ${eventState === 'past'
                        ? 'bg-gray-400 border-gray-600'
                        : eventState === 'ongoing'
                            ? 'bg-gray-400 border-gray-600'
                            : 'bg-blue-500 border-blue-700'
                    }
        `}
                onClick={() => onClick(event)}
            >
                {/* Progress indicator for ongoing events */}
                {eventState === 'ongoing' && (
                    <div
                        className="absolute inset-x-0 bottom-0 bg-blue-500 transition-all duration-1000"
                        style={{
                            height: `${100 - progress}%`,
                            borderRadius: 'inherit'
                        }}
                    />
                )}

                {/* Event content */}
                <div className={`mb-1 ${eventState === 'ongoing' ? 'relative z-10' : ''}`}>
                    <h3 className="font-bold text-sm leading-tight text-white line-clamp-2">
                        {event.title}
                    </h3>
                </div>

                <div className={`flex items-center gap-1.5 ${isShortEvent ? 'mb-0' : 'mb-1'} ${eventState === 'ongoing' ? 'relative z-10' : ''}`}>
                    <Clock size={10} className="flex-shrink-0 text-white/70" />
                    <span className="text-xs font-medium text-white/90 truncate">
                        {event.start} - {event.end}
                    </span>
                </div>

                {!isShortEvent && event.location && (
                    <div className={`flex items-center gap-1.5 ${eventState === 'ongoing' ? 'relative z-10' : ''}`}>
                        <MapPin size={10} className="flex-shrink-0 text-white/70" />
                        <span className="text-xs text-white/90 truncate">{event.location}</span>
                    </div>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none z-30" />
            </div>
        </div>
    );
};

export default EventCard;
