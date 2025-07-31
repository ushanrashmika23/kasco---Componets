import React, { useState, useEffect } from "react";
import { Clock, MapPin } from "lucide-react";
import TimetableTimeIndicator from "./TimetableTimeIndicator";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const HOURS = [
  "12:00 AM", "1:00 AM", "2:00 AM", "3:00 AM", "4:00 AM", "5:00 AM",
  "6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
  "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM", "11:00 PM"
];

// Event interface matching the mock events structure
interface Event {
  id: number;
  title: string;
  day: string;
  start: string;
  end: string;
  location: string;
  lecturer: string;
  type: string;
}

interface TimetableCalendarProps {
  events: Event[];
  onEventClick: (event: Event) => void;
}

// Helper function to convert time string to minutes since midnight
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

// Helper function to check if two events overlap
function eventsOverlap(event1: Event, event2: Event): boolean {
  const start1 = timeToMinutes(event1.start);
  const end1 = timeToMinutes(event1.end);
  const start2 = timeToMinutes(event2.start);
  const end2 = timeToMinutes(event2.end);

  return start1 < end2 && start2 < end1;
}

// Calculate positioning for overlapping events
function calculateEventPositioning(events: Event[], dayName: string) {
  const dayEvents = events.filter(event => event.day === dayName);
  const positioned: (Event & { column?: number; totalColumns?: number })[] = [];

  dayEvents.forEach(event => {
    // Find overlapping events that are already positioned
    const overlapping = positioned.filter(posEvent =>
      eventsOverlap(event, posEvent)
    );

    // Find the first available column
    let column = 0;
    const usedColumns = overlapping.map(e => e.column || 0).sort((a, b) => a - b);

    for (const usedCol of usedColumns) {
      if (column === usedCol) {
        column++;
      } else {
        break;
      }
    }

    // Calculate width and position
    const maxColumns = Math.max(
      overlapping.length + 1,
      Math.max(...overlapping.map(e => e.totalColumns || 1))
    );

    // Update total columns for all overlapping events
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

// Get event state (past, ongoing, upcoming)
function getEventState(event: Event): 'past' | 'ongoing' | 'upcoming' {
  const now = new Date();
  const currentDay = now.getDay();
  const adjustedCurrentDay = currentDay === 0 ? 6 : currentDay - 1; // Adjust for Monday start
  const currentTime = now.getHours() * 60 + now.getMinutes();

  // Map day names to indices (Monday = 0, Sunday = 6)
  const dayNameToIndex: { [key: string]: number } = {
    'Monday': 0, 'Tuesday': 1, 'Wednesday': 2, 'Thursday': 3,
    'Friday': 4, 'Saturday': 5, 'Sunday': 6
  };

  const eventDayIndex = dayNameToIndex[event.day];
  const eventStart = timeToMinutes(event.start);
  const eventEnd = timeToMinutes(event.end);

  // Compare days first
  if (eventDayIndex < adjustedCurrentDay) {
    return 'past'; // Event is on a previous day
  } else if (eventDayIndex > adjustedCurrentDay) {
    return 'upcoming'; // Event is on a future day
  } else {
    // Same day - check time
    if (currentTime >= eventEnd) return 'past';
    if (currentTime >= eventStart && currentTime < eventEnd) return 'ongoing';
    return 'upcoming';
  }
}

// Calculate event progress percentage for ongoing events
function getEventProgress(event: Event): number {
  const now = new Date();
  const currentDay = now.getDay();
  const adjustedCurrentDay = currentDay === 0 ? 6 : currentDay - 1; // Adjust for Monday start
  const currentTime = now.getHours() * 60 + now.getMinutes();

  // Map day names to indices (Monday = 0, Sunday = 6)
  const dayNameToIndex: { [key: string]: number } = {
    'Monday': 0, 'Tuesday': 1, 'Wednesday': 2, 'Thursday': 3,
    'Friday': 4, 'Saturday': 5, 'Sunday': 6
  };

  const eventDayIndex = dayNameToIndex[event.day];

  // Only calculate progress if event is on current day
  if (eventDayIndex !== adjustedCurrentDay) {
    return 0;
  }

  const eventStart = timeToMinutes(event.start);
  const eventEnd = timeToMinutes(event.end);
  const eventDuration = eventEnd - eventStart;

  const elapsed = currentTime - eventStart;
  return Math.max(0, Math.min(100, (elapsed / eventDuration) * 100));
}


const TimetableCalendar: React.FC<TimetableCalendarProps> = ({ events, onEventClick }) => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // Update current time every minute for the red time indicator
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Get current day for highlighting
  const currentDay = new Date().getDay();
  const adjustedCurrentDay = currentDay === 0 ? 6 : currentDay - 1; // Adjust for Monday start

  // Calculate the start time in minutes for the first slot
  const firstHourMinutes = timeToMinutes(HOURS[0]);
  const hourSlotHeight = 80; // px per hour

  return (
    <div
      className="w-full bg-white rounded-xl shadow-lg border border-neutral-200 overflow-hidden pt-0"
    // style={{ height: 600, maxHeight: 600 }}
    >
      {/*TODO:EDIT HEIGHT FROM HERE*/}
      {/* Scrollable container for responsive horizontal scrolling */}
      <div className="overflow-x-auto">
        <div className="min-w-[800px] flex flex-col flex-1 min-h-0">
          {/* Header with days */}
          <div className="sticky top-0 z-20">
            <div className="flex">
              {/* Empty corner cell for time column */}
              <div className="w-16 h-14 border-r border-gray-500 bg-neutral-600 flex items-center justify-center flex-shrink-0 rounded-tl-xl">
                <span className="text-xs text-white font-bold">GMT</span>
              </div>

              {/* Day headers styled like WorkforcePage table header */}
              <div className="flex-1 grid grid-cols-7 bg-neutral-600 overflow-hidden">
                {DAYS.map((day, index) => {
                  // Calculate the date for each column (Monday = 0)
                  const today = new Date();
                  const monday = new Date(today);
                  // Set to Monday of this week
                  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
                  const thisDay = new Date(monday);
                  thisDay.setDate(monday.getDate() + index);
                  const dayNumber = thisDay.getDate();
                  return (
                    <div
                      key={day}
                      className={
                        `h-14 px-4 flex flex-col items-center justify-center border-r border-neutral-500 last:border-r-0 ` +
                        `text-white font-bold text-sm lg:text-base select-none` +
                        (index === adjustedCurrentDay ? ' bg-primary/90' : '')
                      }
                    >
                      <span className="text-xs uppercase tracking-wide mb-0.5 mt-2">{day.slice(0, 3)}</span>
                      <span className="text-lg lg:text-xl font-extrabold leading-none">{dayNumber}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Calendar grid (scrollable vertically) */}
          <div className="relative flex-1 min-h-0 overflow-y-auto">
            <div className="flex">
              {/* Time column */}
              <div className="w-16 bg-gray-50 border-r border-gray-200 flex-shrink-0">
                {HOURS.map((time) => (
                  <div key={time} className="relative">
                    {/* Hour slot */}
                    <div className="h-20 px-1 flex items-start justify-center text-xs text-gray-500 border-b-1 border-gray-200 pt-1">
                      <span className="font-medium leading-none text-center whitespace-nowrap">
                        {time.replace(' ', '')}
                      </span>
                    </div>
                    {/* Half hour label */}
                    <div className="absolute top-10 left-0 right-0 flex items-start justify-center">
                      <span className="text-xs text-gray-400 font-normal leading-none bg-gray-50 px-1" style={{ fontSize: '10px' }}>
                        {(() => {
                          const [timeStr, period] = time.split(' ');
                          const [hours] = timeStr.split(':');
                          return `${hours}:30${period.replace(' ', '')}`;
                        })()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Day columns container */}
              <div className="flex-1 grid grid-cols-7">
                {/* Day columns */}
                {DAYS.map((day, dayIndex) => {
                  const dayEvents = calculateEventPositioning(events, day);
                  const isToday = dayIndex === adjustedCurrentDay;

                  return (
                    <div
                      key={day}
                      className={`
                        border-r border-gray-200 last:border-r-0 relative
                        ${isToday ? 'bg-blue-50/30' : 'hover:bg-gray-50/50'}
                      `}
                    >
                      {/* Red time indicator - show only on current day */}
                      {isToday && (
                        <TimetableTimeIndicator
                          timeData={{
                            position: ((currentTime.getHours() * 60 + currentTime.getMinutes()) - firstHourMinutes) / 60 * hourSlotHeight,
                            color: "red",
                            isActive: true
                          }}
                          showDot={true}
                          showTimeLabel={true}
                          className="absolute left-0 right-0 z-50"
                        />
                      )}

                      {/* Hour slots */}
                      {HOURS.map((_, timeIndex) => (
                        <div key={timeIndex} className="relative">
                          <div className="h-20 border-b-1 border-gray-200 cursor-pointer transition-colors duration-150 hover:bg-blue-50/50">
                          </div>
                          {/* Half hour dashed line */}
                          <div className="absolute top-10 left-0 right-0 border-b border-dashed border-gray-300 pointer-events-none">
                          </div>
                        </div>
                      ))}                    {/* Events overlay */}
                      <div className="absolute inset-0 pointer-events-none ">
                        {dayEvents.map((event) => {
                          const startTime = timeToMinutes(event.start);
                          const endTime = timeToMinutes(event.end);
                          const duration = endTime - startTime;

                          // Calculate which hour index this event starts at
                          // Position within the hour grid - each hour slot is 80px, but offset by firstHourMinutes
                          const topPosition = ((startTime - firstHourMinutes) / 60) * hourSlotHeight;
                          const height = Math.max((duration / 60) * hourSlotHeight, 40);

                          // Stacked overlap: each upper event is 20px narrower than the one below
                          const stackDepth = event.column || 0;
                          const baseWidth = 100; // percent
                          const columnWidthPx = 100; // Assume each column is 100px wide (adjust if needed)
                          const width = baseWidth - (stackDepth * (5 / columnWidthPx) * 100);
                          // All overlap events align to the left
                          const leftOffset = 0;

                          const eventState = getEventState(event);
                          const progress = eventState === 'ongoing' ? getEventProgress(event) : 0;

                          // Add a custom black shadow spreading upward for overlapping (stacked) events
                          const overlapShadow = stackDepth > 0 ? 'custom-overlap-shadow' : '';

                          return (
                            <div
                              key={event.id}
                              className="absolute pointer-events-auto"
                              style={{
                                top: `${topPosition}px`,
                                height: `${height}px`,
                                left: `${leftOffset}%`,
                                width: `${width}%`,
                                marginTop: '2px',
                                zIndex: 10 + stackDepth,
                              }}
                            >
                              {/* Fresh Event Card with Dynamic Height */}
                              <div
                                className={`
                                h-full w-full rounded-lg shadow-md cursor-pointer
                                transition-all duration-200 hover:scale-[1.02]
                                border-l-4 p-2 text-white overflow-hidden relative
                                ${overlapShadow}
                                ${eventState === 'past'
                                    ? 'bg-gradient-to-r from-gray-400 to-gray-500 border-l-gray-600'
                                    : eventState === 'ongoing'
                                      ? 'bg-gradient-to-r from-gray-400 to-gray-500 border-l-gray-600'
                                      : 'bg-gradient-to-r from-blue-500 to-blue-600 border-l-blue-700'
                                  }
                              `}
                                style={stackDepth > 0 ? { boxShadow: '3px -4px 6px -2px rgba(0,0,0,0.3)' } : undefined}
                                onClick={() => onEventClick(event)}
                              >
                                {/* For ongoing events, show split background */}
                                {eventState === 'ongoing' && (
                                  <div
                                    className="absolute inset-x-0 bottom-0 bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-1000"
                                    style={{
                                      height: `${100 - progress}%`,
                                      borderRadius: 'inherit'
                                    }}
                                  />
                                )}

                                {/* Event Title */}
                                <div className={`mb-2 ${eventState === 'ongoing' ? 'relative z-10' : ''}`}>
                                  <h3 className="font-bold text-sm leading-tight text-white line-clamp-2">
                                    {event.title}
                                  </h3>
                                </div>

                                {/* Time */}
                                <div className={`flex items-center gap-1.5 mb-1 ${eventState === 'ongoing' ? 'relative z-10' : ''}`}>
                                  <Clock size={10} className="flex-shrink-0 text-white/70" />
                                  <span className="text-xs font-medium text-white/90 truncate">
                                    {event.start} - {event.end}
                                  </span>
                                </div>

                                {/* Location */}
                                {event.location && (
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
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimetableCalendar;