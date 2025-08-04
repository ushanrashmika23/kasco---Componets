import React, { useRef, useState, useEffect } from "react";
import CalendarHeader from './CalendarHeader';
import TimeSlot from './TimeSlot';
import type { TimetableEvent } from "../../data/mockEvents";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const HOURS = [
    "12:00 AM", "1:00 AM", "2:00 AM", "3:00 AM", "4:00 AM", "5:00 AM",
    "6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
    "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM", "11:00 PM"
];

interface CalendarGridProps {
    events: TimetableEvent[];
    onEventClick: (event: TimetableEvent) => void;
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

function eventsOverlap(event1: TimetableEvent, event2: TimetableEvent): boolean {
    const start1 = timeToMinutes(event1.start);
    const end1 = timeToMinutes(event1.end);
    const start2 = timeToMinutes(event2.start);
    const end2 = timeToMinutes(event2.end);

    return start1 < end2 && start2 < end1;
}

function calculateEventPositioning(events: TimetableEvent[], dayName: string) {
    const dayEvents = events.filter(event => event.day === dayName);
    const positioned: (TimetableEvent & { column?: number; totalColumns?: number })[] = [];

    dayEvents.forEach(event => {
        const overlapping = positioned.filter(posEvent =>
            eventsOverlap(event, posEvent)
        );

        let column = 0;
        const usedColumns = overlapping.map(e => e.column || 0).sort((a, b) => a - b);

        for (const usedCol of usedColumns) {
            if (column === usedCol) {
                column++;
            } else {
                break;
            }
        }

        const maxColumns = Math.max(
            overlapping.length + 1,
            Math.max(...overlapping.map(e => e.totalColumns || 1))
        );

        overlapping.forEach(e => {
            e.totalColumns = maxColumns;
        });

        positioned.push({
            ...event,
            column,
            totalColumns: maxColumns
        });
    });

    return positioned;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({ events, onEventClick }) => {
    const [currentTime, setCurrentTime] = useState<Date>(new Date());
    const headerScrollRef = useRef<HTMLDivElement>(null);
    const gridScrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    // Auto-scroll to current time on page load
    useEffect(() => {
        const scrollToCurrentTime = () => {
            const grid = gridScrollRef.current;
            if (!grid) return;

            const now = new Date();
            const currentHour = now.getHours();
            const currentMinutes = now.getMinutes();

            // Convert current time to minutes from midnight
            const currentTimeInMinutes = currentHour * 60 + currentMinutes;

            // Find the closest hour slot
            let targetHourIndex = 0;
            for (let i = 0; i < HOURS.length; i++) {
                const hourMinutes = timeToMinutes(HOURS[i]);
                if (currentTimeInMinutes >= hourMinutes) {
                    targetHourIndex = i;
                } else {
                    break;
                }
            }

            // Calculate scroll position
            // Each hour slot is 80px high, and we want to center the current time
            const hourSlotHeight = 80;
            const scrollTop = Math.max(0, (targetHourIndex * hourSlotHeight) - (grid.clientHeight / 2));

            // Smooth scroll to the calculated position
            grid.scrollTo({
                top: scrollTop,
                behavior: 'smooth'
            });
        };

        // Delay the scroll to ensure the component is fully rendered
        const timeoutId = setTimeout(scrollToCurrentTime, 100);

        return () => clearTimeout(timeoutId);
    }, []);

    // Sync horizontal scroll between header and grid
    useEffect(() => {
        const header = headerScrollRef.current;
        const grid = gridScrollRef.current;
        if (!header || !grid) return;

        let isScrollingGrid = false;
        let isScrollingHeader = false;

        const onGridScroll = () => {
            if (isScrollingHeader) return;
            isScrollingGrid = true;
            header.scrollLeft = grid.scrollLeft;
            requestAnimationFrame(() => {
                isScrollingGrid = false;
            });
        };

        const onHeaderScroll = () => {
            if (isScrollingGrid) return;
            isScrollingHeader = true;
            grid.scrollLeft = header.scrollLeft;
            requestAnimationFrame(() => {
                isScrollingHeader = false;
            });
        };

        grid.addEventListener("scroll", onGridScroll, { passive: true });
        header.addEventListener("scroll", onHeaderScroll, { passive: true });

        return () => {
            grid.removeEventListener("scroll", onGridScroll);
            header.removeEventListener("scroll", onHeaderScroll);
        };
    }, []);

    // Get current day for highlighting
    const currentDay = new Date().getDay();
    const adjustedCurrentDay = currentDay === 0 ? 6 : currentDay - 1;

    // Calculate the start time in minutes for the first slot
    const firstHourMinutes = timeToMinutes(HOURS[0]);
    const hourSlotHeight = 80; // px

    return (
        <div className="w-full bg-white rounded-xl shadow-lg border border-neutral-200 overflow-hidden pt-0 pb-6 rounded-b-xl">
            {/* Header */}
            <div
                ref={headerScrollRef}
                className="overflow-x-auto scrollbar-none [scrollbar-width:none]"
                style={{
                    msOverflowStyle: "none",
                    scrollbarWidth: "none",
                }}
            >
                <CalendarHeader days={DAYS} currentDayIndex={adjustedCurrentDay} />
            </div>

            {/* Calendar Grid */}
            <div
                ref={gridScrollRef}
                className="overflow-x-auto overflow-y-auto scrollbar-none [scrollbar-width:none]"
                style={{
                    maxHeight: "calc(100vh - 320px)",
                    msOverflowStyle: "none",
                    scrollbarWidth: "none",
                }}
            >
                <table className="min-w-[1040px] w-full table-fixed border-separate border-spacing-0">
                    <colgroup>
                        <col style={{ width: 64 }} />
                        {DAYS.map((_, i) => (
                            <col key={i} style={{ width: 140 }} />
                        ))}
                    </colgroup>
                    <tbody>
                        {HOURS.map((time, hourIdx) => (
                            <tr key={time}>
                                {/* Time column */}
                                <td
                                    className="w-16 bg-gray-50 border-r border-gray-200 align-top sticky left-0 z-30"
                                    style={{ left: 0, background: "var(--color-neutral-50)" }}
                                >
                                    <div className="h-20 px-1 flex items-start justify-center text-xs text-gray-500 border-b-1 border-gray-200 pt-1 font-medium leading-none text-center whitespace-nowrap">
                                        {time.replace(' ', '')}
                                    </div>
                                    {/* Half hour label */}
                                    {/* <div className="absolute top-10 left-0 right-0 flex items-start justify-center">
                                        <span className="text-xs text-gray-400 font-normal leading-none bg-gray-50 px-1" style={{ fontSize: '10px' }}>
                                            {(() => {
                                                const [timeStr, period] = time.split(' ');
                                                const [hours] = timeStr.split(':');
                                                return `${hours}:30${period.replace(' ', '')}`;
                                            })()}
                                        </span>
                                    </div> */}
                                </td>

                                {/* Day columns */}
                                {DAYS.map((day, dayIndex) => {
                                    const dayEvents = calculateEventPositioning(events, day);
                                    const isToday = dayIndex === adjustedCurrentDay;

                                    return (
                                        <TimeSlot
                                            key={`${day}-${hourIdx}`}
                                            hourIndex={hourIdx}
                                            events={dayEvents}
                                            currentTime={currentTime}
                                            isToday={isToday}
                                            onEventClick={onEventClick}
                                            firstHourMinutes={firstHourMinutes}
                                            hourSlotHeight={hourSlotHeight}
                                        />
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CalendarGrid;
