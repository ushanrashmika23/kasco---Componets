import React, { useState, useEffect } from "react";
import TimetableEventCard from "./src/components/TimetableEventCard";
import TimetableTimeIndicator from "./src/components/TimetableTimeIndicator";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const times = [
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  // "5:00 PM",
  // "6:00 PM",
];

// Helper function to get current day name
const getCurrentDayName = () => {
  const now = new Date();
  const jsDay = now.getDay(); // 0 = Sunday, 1 = Monday, etc.

  // Convert JavaScript day index to our business week format
  // JS: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  // Our days: Mon, Tue, Wed, Thu, Fri, Sat, Sun
  const dayMap = [
    "Sunday", // JS 0 -> Our index 6
    "Monday", // JS 1 -> Our index 0
    "Tuesday", // JS 2 -> Our index 1
    "Wednesday", // JS 3 -> Our index 2
    "Thursday", // JS 4 -> Our index 3
    "Friday", // JS 5 -> Our index 4
    "Saturday", // JS 6 -> Our index 5
  ];

  return dayMap[jsDay];
};

interface EventType {
  id: number;
  title: string;
  day: string;
  start: string;
  end: string;
  location: string;
  lecturer: string;
  type: string;
  // color: string;
  icon: string;
}

// Helper function to convert time string to minutes from 8:00 AM
const timeToMinutes = (timeStr: string): number => {
  const [time, period] = timeStr.split(" ");
  const [hours, minutes] = time.split(":").map(Number);

  let totalHours = hours;
  if (period === "PM" && hours !== 12) {
    totalHours += 12;
  } else if (period === "AM" && hours === 12) {
    totalHours = 0;
  }

  // Calculate minutes from 8:00 AM (480 minutes from midnight)
  const totalMinutes = totalHours * 60 + minutes;
  return totalMinutes - 480; // 8:00 AM = 480 minutes from midnight
};

// Helper function to check if two events overlap
const eventsOverlap = (event1: EventType, event2: EventType) => {
  const start1 = timeToMinutes(event1.start);
  const end1 = timeToMinutes(event1.end);
  const start2 = timeToMinutes(event2.start);
  const end2 = timeToMinutes(event2.end);

  return start1 < end2 && start2 < end1;
};

// Helper function to calculate overlap positioning for events in a day
const calculateEventPositioning = (dayEvents: EventType[]) => {
  const eventPositions: {
    [key: number]: { width: string; left: string; zIndex: number };
  } = {};

  // Sort events by start time
  const sortedEvents = [...dayEvents].sort(
    (a, b) => timeToMinutes(a.start) - timeToMinutes(b.start)
  );

  sortedEvents.forEach((event, index) => {
    let overlapCount = 0;

    // Count how many previous events this event overlaps with
    for (let i = 0; i < index; i++) {
      if (eventsOverlap(event, sortedEvents[i])) {
        overlapCount++;
      }
    }

    // Calculate width reduction (20px per overlap)
    const widthReduction = overlapCount * 20;

    eventPositions[event.id] = {
      width: `calc(100% - ${8 + widthReduction}px)`, // 8px is the original left-1 right-1 margin
      left: `4px`, // Keep all events aligned to the left
      zIndex: 10 + overlapCount,
    };
  });

  return eventPositions;
};

// Helper function to calculate event position and height
const getEventStyle = (event: EventType) => {
  const startMinutes = timeToMinutes(event.start);
  const endMinutes = timeToMinutes(event.end);
  const duration = endMinutes - startMinutes;

  // Each hour slot is 80px (h-20), so each minute is 80/60 = 1.333px
  const pixelsPerMinute = 80 / 60;

  const topOffset = startMinutes * pixelsPerMinute;
  const height = duration * pixelsPerMinute;

  return {
    top: `${topOffset}px`,
    height: `${height}px`,
  };
};

// Helper function to check if event is in the past
const isEventPast = (event: EventType) => {
  const now = new Date();
  const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
  const currentHours = now.getHours();
  const currentMinutes = now.getMinutes();
  const currentTotalMinutes = currentHours * 60 + currentMinutes;

  // Map day names to day numbers (matching our days array order)
  const dayMap: { [key: string]: number } = {
    Monday: 0,
    Tuesday: 1,
    Wednesday: 2,
    Thursday: 3,
    Friday: 4,
    Saturday: 5,
    Sunday: 6,
  };

  const eventDay = dayMap[event.day];

  // Convert current JS day to our day numbering
  const jsDay = currentDay; // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  const ourCurrentDay = jsDay === 0 ? 6 : jsDay - 1; // Convert: 0->6, 1->0, 2->1, etc.

  // If event is on a past day, it's definitely past
  if (eventDay < ourCurrentDay) {
    return true;
  }

  // If event is on a future day, it's definitely not past
  if (eventDay > ourCurrentDay) {
    return false;
  }

  // If event is today, check the time
  // Parse event end time
  const [time, period] = event.end.split(" ");
  const [hours, minutes] = time.split(":").map(Number);

  let eventEndHours = hours;
  if (period === "PM" && hours !== 12) {
    eventEndHours += 12;
  } else if (period === "AM" && hours === 12) {
    eventEndHours = 0;
  }

  const eventEndTotalMinutes = eventEndHours * 60 + minutes;

  return currentTotalMinutes > eventEndTotalMinutes;
};

// Helper function to check if event is currently ongoing
const isEventOngoing = (event: EventType) => {
  const now = new Date();
  const currentDay = now.getDay();
  const currentHours = now.getHours();
  const currentMinutes = now.getMinutes();
  const currentTotalMinutes = currentHours * 60 + currentMinutes;

  // Map day names to day numbers (matching our days array order)
  const dayMap: { [key: string]: number } = {
    Monday: 0,
    Tuesday: 1,
    Wednesday: 2,
    Thursday: 3,
    Friday: 4,
    Saturday: 5,
    Sunday: 6,
  };

  const eventDay = dayMap[event.day];

  // Convert current JS day to our day numbering
  const jsDay = currentDay; // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  const ourCurrentDay = jsDay === 0 ? 6 : jsDay - 1; // Convert: 0->6, 1->0, 2->1, etc.

  // Event must be today to be ongoing
  if (eventDay !== ourCurrentDay) {
    return false;
  }

  // Parse event start time
  const [startTime, startPeriod] = event.start.split(" ");
  const [startHours, startMinutes] = startTime.split(":").map(Number);

  let eventStartHours = startHours;
  if (startPeriod === "PM" && startHours !== 12) {
    eventStartHours += 12;
  } else if (startPeriod === "AM" && startHours === 12) {
    eventStartHours = 0;
  }

  const eventStartTotalMinutes = eventStartHours * 60 + startMinutes;

  // Parse event end time
  const [endTime, endPeriod] = event.end.split(" ");
  const [endHours, endMinutes] = endTime.split(":").map(Number);

  let eventEndHours = endHours;
  if (endPeriod === "PM" && endHours !== 12) {
    eventEndHours += 12;
  } else if (endPeriod === "AM" && endHours === 12) {
    eventEndHours = 0;
  }

  const eventEndTotalMinutes = eventEndHours * 60 + endMinutes;

  // Event is ongoing if current time is between start and end
  return (
    currentTotalMinutes >= eventStartTotalMinutes &&
    currentTotalMinutes <= eventEndTotalMinutes
  );
};

// Helper function to calculate progress percentage for ongoing events
const getEventProgress = (event: EventType) => {
  const now = new Date();
  const currentHours = now.getHours();
  const currentMinutes = now.getMinutes();
  const currentTotalMinutes = currentHours * 60 + currentMinutes;

  // Parse event start time
  const [startTime, startPeriod] = event.start.split(" ");
  const [startHours, startMinutes] = startTime.split(":").map(Number);

  let eventStartHours = startHours;
  if (startPeriod === "PM" && startHours !== 12) {
    eventStartHours += 12;
  } else if (startPeriod === "AM" && startHours === 12) {
    eventStartHours = 0;
  }

  const eventStartTotalMinutes = eventStartHours * 60 + startMinutes;

  // Parse event end time
  const [endTime, endPeriod] = event.end.split(" ");
  const [endHours, endMinutes] = endTime.split(":").map(Number);

  let eventEndHours = endHours;
  if (endPeriod === "PM" && endHours !== 12) {
    eventEndHours += 12;
  } else if (endPeriod === "AM" && endHours === 12) {
    eventEndHours = 0;
  }

  const eventEndTotalMinutes = eventEndHours * 60 + endMinutes;

  const totalDuration = eventEndTotalMinutes - eventStartTotalMinutes;
  const elapsedTime = currentTotalMinutes - eventStartTotalMinutes;

  return Math.min(Math.max((elapsedTime / totalDuration) * 100, 0), 100);
};

const TimetableCalendar: React.FC<{
  events: EventType[];
  onEventClick: (event: EventType) => void;
}> = ({ events, onEventClick }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  // Helper function to get current time position and state
  const getCurrentTimePosition = () => {
    const now = currentTime; // Use state-managed current time
    const hours = now.getHours();
    const minutes = now.getMinutes();

    // Each hour slot is 80px (h-20), so each minute is 80/60 = 1.333px
    const pixelsPerMinute = 80 / 60;

    // Active hours: 8 AM - 4 PM (show red moving line)
    if (hours >= 8 && hours < 16) {
      const currentMinutes = hours * 60 + minutes - 480; // 8:00 AM = 480 minutes from midnight
      const topOffset = currentMinutes * pixelsPerMinute;
      return {
        position: topOffset,
        color: "red",
        isActive: true,
      };
    }

    // After 4 PM until midnight (show muted line near 4 PM position)
    if (hours >= 16 && hours < 24) {
      const fourPMPosition = 9 * 80; // 9 hours × 80px per hour = 720px (near end of calendar)
      return {
        position: fourPMPosition,
        color: "gray",
        isActive: false,
      };
    }

    return null; // Don't show between midnight and 8 AM
  };

  const currentTimeData = getCurrentTimePosition();
  const currentDayName = getCurrentDayName();

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      {/* Scrollable container */}
      <div className="overflow-x-auto">
        <div className="min-w-[800px] p-4">
          {/* Header Row */}
          <div className="flex  text-white rounded-t-xl mb-1 -mx-4 -mt-4 px-4 pt-4 w-full">
            <div className="w-20 flex-shrink-0 border-r border-neutral-500 bg-neutral-600 rounded-tl-xl"></div>
            {days.map((day, index) => (
              <div
                key={day}
                className={`flex-1 min-w-28 pt-4 text-center font-medium py-3 text-sm cursor-pointer bg-neutral-600 ${index === days.length - 1 ? "rounded-tr-xl" : ""
                  } ${index > 0
                    ? "border-l border-neutral-500"
                    : "border-l border-neutral-600"
                  }`}
                style={{ minWidth: '112px' }}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="flex relative bg-white">
            {/* Time Column */}
            <div className="w-20 flex-shrink-0 relative border-r border-neutral-300">
              {/* Current Time Line in Time Column */}
              {currentTimeData && (
                <TimetableTimeIndicator
                  timeData={currentTimeData}
                  showTimeLabel={true}
                  showDot={true}
                  className="absolute left-0 right-0 z-50"
                />
              )}

              {times.map((time, timeIndex) => {
                // Calculate half hour time
                const [timeStr, period] = time.split(" ");
                const [hours] = timeStr.split(":");
                const halfHourTime = `${hours}:30 ${period}`;

                return (
                  <div key={time} className="relative">
                    <div
                      className={`h-20 flex items-start justify-end pt-1 pr-2 relative ${timeIndex > 0 ? "border-t border-neutral-200" : ""
                        }`}
                    >
                      {/* Hour label */}
                      <span className="text-xs sm:text-xs text-neutral-500 font-medium leading-tight cursor-default">
                        {time}
                      </span>

                      {/* Half hour indicator line */}
                      <div
                        className="absolute inset-x-0 top-10 h-px"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(to right, transparent, transparent 8px, #f5f5f5 8px, #f5f5f5 16px)",
                        }}
                      ></div>

                      {/* Half hour label */}
                      <span className="cursor-default absolute top-10 right-2 text-[10px] text-neutral-400 font-normal leading-tight transform -translate-y-1/2">
                        {halfHourTime}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Days Columns */}
            {days.map((day, dayIndex) => {
              const dayEvents = events.filter((event) => event.day === day);
              const eventPositions = calculateEventPositioning(dayEvents);

              return (
                <div
                  key={day}
                  className={`flex-1 min-w-28 relative ${dayIndex > 0
                    ? "border-l border-dashed border-neutral-300"
                    : "border-l border-neutral-200"
                    }`}
                >
                  {/* Current Time Line - Only show on current day */}
                  {currentTimeData && day === currentDayName && (
                    <TimetableTimeIndicator
                      timeData={currentTimeData}
                      showDot={true}
                      className="absolute left-0 right-0 z-50"
                    />
                  )}

                  {/* Time slots background */}
                  {times.map((_, timeIndex) => (
                    <div key={timeIndex} className="relative">
                      {/* Main hour slot */}
                      <div
                        className={`h-20 relative px-2 hover:bg-neutral-50 transition-colors ${timeIndex > 0 ? "border-t border-neutral-200" : ""
                          }`}
                      >
                        {/* Half hour indicator line */}
                        <div
                          className="absolute inset-x-0 top-10 h-px"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(to right, transparent, transparent 8px, #e5e5e5 8px, #e5e5e5 16px)",
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}

                  {/* Events positioned absolutely */}
                  {dayEvents.map((event) => {
                    const style = getEventStyle(event);
                    const isPast = isEventPast(event);
                    const isOngoing = isEventOngoing(event);
                    const progress = isOngoing ? getEventProgress(event) : 0;
                    const positioning = eventPositions[event.id] || {
                      width: "calc(100% - 8px)",
                      left: "4px",
                      zIndex: 10,
                    };

                    return (
                      <TimetableEventCard
                        key={event.id}
                        event={event}
                        style={style}
                        positioning={positioning}
                        isPast={isPast}
                        isOngoing={isOngoing}
                        progress={progress}
                        onClick={onEventClick}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimetableCalendar;
