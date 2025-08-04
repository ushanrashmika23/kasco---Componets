import React from 'react';
import TimetableTimeIndicator from '../TimetableTimeIndicator';
import EventCard from './EventCard';
import type { TimetableEvent } from '../../data/mockEvents';

interface TimeSlotProps {
    hourIndex: number;
    events: (TimetableEvent & { column?: number; totalColumns?: number })[];
    currentTime: Date;
    isToday: boolean;
    onEventClick: (event: TimetableEvent) => void;
    firstHourMinutes: number;
    hourSlotHeight: number;
}

// Helper functions
function timeToMinutes(timeStr: string): number {
    if (!timeStr) return 0;

    const [time, period] = timeStr.split(' ');
    if (!time || !period) return 0;

    const timeParts = time.split(':');
    const hours = parseInt(timeParts[0]) || 0;
    const minutes = parseInt(timeParts[1]) || 0;

    let totalHours = hours;
    if (period === 'PM' && hours !== 12) {
        totalHours += 12;
    } else if (period === 'AM' && hours === 12) {
        totalHours = 0;
    }

    return totalHours * 60 + minutes;
}

function getEventState(event: TimetableEvent): 'past' | 'ongoing' | 'upcoming' {
    const now = new Date();
    const currentDay = now.getDay();
    const adjustedCurrentDay = currentDay === 0 ? 6 : currentDay - 1;
    const currentTime = now.getHours() * 60 + now.getMinutes();

    const dayNameToIndex: { [key: string]: number } = {
        'Monday': 0, 'Tuesday': 1, 'Wednesday': 2, 'Thursday': 3,
        'Friday': 4, 'Saturday': 5, 'Sunday': 6
    };

    const eventDayIndex = dayNameToIndex[event.day];
    const eventStart = timeToMinutes(event.start);
    const eventEnd = timeToMinutes(event.end);

    if (eventDayIndex < adjustedCurrentDay) {
        return 'past';
    } else if (eventDayIndex > adjustedCurrentDay) {
        return 'upcoming';
    } else {
        if (currentTime >= eventEnd) return 'past';
        if (currentTime >= eventStart && currentTime < eventEnd) return 'ongoing';
        return 'upcoming';
    }
}

function getEventProgress(event: TimetableEvent): number {
    const now = new Date();
    const currentDay = now.getDay();
    const adjustedCurrentDay = currentDay === 0 ? 6 : currentDay - 1;
    const currentTime = now.getHours() * 60 + now.getMinutes();

    const dayNameToIndex: { [key: string]: number } = {
        'Monday': 0, 'Tuesday': 1, 'Wednesday': 2, 'Thursday': 3,
        'Friday': 4, 'Saturday': 5, 'Sunday': 6
    };

    const eventDayIndex = dayNameToIndex[event.day];

    if (eventDayIndex !== adjustedCurrentDay) {
        return 0;
    }

    const eventStart = timeToMinutes(event.start);
    const eventEnd = timeToMinutes(event.end);
    const eventDuration = eventEnd - eventStart;

    const elapsed = currentTime - eventStart;
    return Math.max(0, Math.min(100, (elapsed / eventDuration) * 100));
}

const TimeSlot: React.FC<TimeSlotProps> = ({
    hourIndex,
    events,
    currentTime,
    isToday,
    onEventClick,
    firstHourMinutes,
    hourSlotHeight,
}) => {
    const COLUMN_WIDTH = 140; // px

    // Find events that start within this hour
    const eventsInThisHour = events.filter(event => {
        const start = timeToMinutes(event.start);
        return Math.floor((start - firstHourMinutes) / 60) === hourIndex;
    });

    // Check if we should show time indicator
    const currentMinutes = currentTime.getHours() * 60 + currentTime.getMinutes();
    const slotStart = firstHourMinutes + hourIndex * 60;
    const slotEnd = slotStart + 60;
    const showTimeIndicator =
        isToday && currentMinutes >= slotStart && currentMinutes < slotEnd;

    return (
        <td
            className={`
        border-r border-gray-200 last:border-r-0 relative align-top
        ${isToday ? 'bg-blue-50/30' : 'hover:bg-gray-50/50'}
        p-0
      `}
            style={{ minWidth: COLUMN_WIDTH, width: COLUMN_WIDTH }}
        >
            <div className="h-20 w-full border-b-1 border-gray-200 cursor-pointer transition-colors duration-150 hover:bg-blue-50/50 relative">
                {/* Time indicator */}
                {showTimeIndicator && (
                    <TimetableTimeIndicator
                        timeData={{
                            position: ((currentMinutes - slotStart) / 60) * hourSlotHeight,
                            color: "red",
                            isActive: true,
                        }}
                        showDot={true}
                        showTimeLabel={true}
                        className="absolute left-0 right-0 z-50"
                    />
                )}

                {/* Events overlay */}
                <div className="absolute inset-0 pointer-events-none">
                    {eventsInThisHour.map((event) => {
                        const startTime = timeToMinutes(event.start);
                        const endTime = timeToMinutes(event.end);
                        const duration = endTime - startTime;

                        const stackDepth = event.column || 0;
                        const baseWidth = 100;
                        const width = baseWidth - (stackDepth * 5);
                        const leftOffset = 0;

                        const eventState = getEventState(event);
                        const progress = eventState === 'ongoing' ? getEventProgress(event) : 0;

                        const topPosition = ((startTime % 60) / 60) * hourSlotHeight;
                        const height = Math.max((duration / 60) * hourSlotHeight, 40);
                        const isShortEvent = duration <= 60;

                        return (
                            <EventCard
                                key={event.id}
                                event={event}
                                onClick={onEventClick}
                                style={{
                                    top: `${topPosition}px`,
                                    height: `${height}px`,
                                    left: `${leftOffset}%`,
                                    width: `${width}%`,
                                    marginTop: '2px',
                                    zIndex: 10 + stackDepth,
                                }}
                                isShortEvent={isShortEvent}
                                eventState={eventState}
                                progress={progress}
                            />
                        );
                    })}
                </div>

                {/* Half hour dashed line */}
                <div className="absolute top-10 left-0 right-0 border-b border-dashed border-gray-300 pointer-events-none" />
            </div>
        </td>
    );
};

export default TimeSlot;
