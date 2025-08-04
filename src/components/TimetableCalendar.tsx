import React from "react";
import { CalendarGrid } from './index';
import type { TimetableEvent } from "../data/mockEvents";

interface TimetableCalendarProps {
  events: TimetableEvent[];
  onEventClick: (event: TimetableEvent) => void;
}

const TimetableCalendar: React.FC<TimetableCalendarProps> = ({ events, onEventClick }) => {
  return (
    <CalendarGrid
      events={events}
      onEventClick={onEventClick}
    />
  );
};

export default TimetableCalendar;