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
    // Determine background color - prioritize event.bg if available
    const getBackgroundStyle = () => {
        // For past events, use gray base with custom color overlay if available
        if (eventState === 'past') {
            if (event.bg) {
                // Create a much more muted border for past events with custom colors
                const mutedBorder = event.bg.replace(/^#/, '').length === 6
                    ? `#${event.bg.replace(/^#/, '').match(/.{2}/g)?.map(hex =>
                        Math.max(0, parseInt(hex, 16) - 80).toString(16).padStart(2, '0')
                    ).join('')}`
                    : '#9ca3af'; // fallback to gray

                return {
                    backgroundColor: '#9ca3af', // gray-400 base
                    borderColor: mutedBorder,
                };
            }
            return {
                backgroundColor: '#9ca3af', // gray-400
                borderColor: '#6b7280', // gray-500 (darker)
            };
        }

        // For ongoing events, use gray as base (progress will show custom color)
        if (eventState === 'ongoing') {
            const darkerBorder = event.bg
                ? (event.bg.replace(/^#/, '').length === 6
                    ? `#${event.bg.replace(/^#/, '').match(/.{2}/g)?.map(hex =>
                        Math.max(0, parseInt(hex, 16) - 40).toString(16).padStart(2, '0')
                    ).join('')}`
                    : event.bg)
                : '#6b7280';

            return {
                backgroundColor: '#9ca3af', // gray-400 base
                borderColor: darkerBorder,
            };
        }

        // For upcoming events, use custom color if available
        if (event.bg) {
            // Create a darker version of the background color for the border
            const darkerBorder = event.bg.replace(/^#/, '').length === 6
                ? `#${event.bg.replace(/^#/, '').match(/.{2}/g)?.map(hex =>
                    Math.max(0, parseInt(hex, 16) - 40).toString(16).padStart(2, '0')
                ).join('')}`
                : event.bg; // Fallback if not a valid hex color

            return {
                backgroundColor: event.bg,
                borderColor: darkerBorder,
            };
        }

        // Default blue for upcoming events without custom color
        return {};
    };

    const customStyle = getBackgroundStyle();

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
          ${(event.bg || eventState === 'past' || eventState === 'ongoing')
                        ? '' // Don't apply default classes if custom styling is applied
                        : 'bg-blue-500 border-blue-700' // Default blue for upcoming events
                    }
        `}
                style={customStyle}
                onClick={() => onClick(event)}
            >
                {/* Custom color overlay for past events */}
                {eventState === 'past' && event.bg && (
                    <div
                        className="absolute inset-0 opacity-10"
                        style={{
                            backgroundColor: event.bg,
                            borderRadius: 'inherit'
                        }}
                    />
                )}

                {/* Custom color overlay for upcoming events */}
                {eventState === 'upcoming' && event.bg && (
                    <div
                        className="absolute inset-0 opacity-15"
                        style={{
                            backgroundColor: event.bg,
                            borderRadius: 'inherit'
                        }}
                    />
                )}

                {/* Progress indicator for ongoing events */}
                {eventState === 'ongoing' && (
                    <div
                        className="absolute inset-x-0 bottom-0 transition-all duration-1000"
                        style={{
                            height: `${100 - progress}%`,
                            backgroundColor: event.bg || '#3b82f6', // Use custom color or default blue
                            borderRadius: 'inherit'
                        }}
                    />
                )}

                {/* Event content */}
                <div className={`mb-1 ${(eventState === 'ongoing' || (eventState === 'upcoming' && event.bg) || (eventState === 'past' && event.bg)) ? 'relative z-10' : ''}`}>
                    <h3 className="font-bold text-sm leading-tight text-white line-clamp-2">
                        {event.title}
                    </h3>
                </div>

                <div className={`flex items-center gap-1.5 ${isShortEvent ? 'mb-0' : 'mb-1'} ${(eventState === 'ongoing' || (eventState === 'upcoming' && event.bg) || (eventState === 'past' && event.bg)) ? 'relative z-10' : ''}`}>
                    <Clock size={10} className="flex-shrink-0 text-white/70" />
                    <span className="text-xs font-medium text-white/90 truncate">
                        {event.start} - {event.end}
                    </span>
                </div>

                {!isShortEvent && event.location && (
                    <div className={`flex items-center gap-1.5 ${(eventState === 'ongoing' || (eventState === 'upcoming' && event.bg) || (eventState === 'past' && event.bg)) ? 'relative z-10' : ''}`}>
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
