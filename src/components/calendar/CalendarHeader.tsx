import React from 'react';

interface CalendarHeaderProps {
  days: string[];
  currentDayIndex: number;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({ days, currentDayIndex }) => {
  const COLUMN_WIDTH = 140; // px

  return (
    <div className="sticky top-0 z-50 bg-white">
      <table className="min-w-[1040px] w-full table-fixed border-separate border-spacing-0">
        <colgroup>
          <col style={{ width: 64 }} />
          {days.map((_, i) => (
            <col key={i} style={{ width: COLUMN_WIDTH }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th 
              className="w-16 h-14 border-r border-gray-500 bg-neutral-600 rounded-tl-xl sticky left-0 z-40" 
              style={{ left: 0, background: "var(--color-neutral-600)" }}
            >
              <span className="text-xs text-white font-bold">GMT</span>
            </th>
            {days.map((day, index) => {
              const today = new Date();
              const monday = new Date(today);
              monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
              const thisDay = new Date(monday);
              thisDay.setDate(monday.getDate() + index);
              const dayNumber = thisDay.getDate();
              
              return (
                <th
                  key={day}
                  className={
                    `h-14 px-4 border-r border-neutral-500 last:border-r-0 text-white font-bold text-sm lg:text-base select-none bg-neutral-600 sticky top-0 z-30` +
                    (index === currentDayIndex ? ' bg-primary/90' : '') +
                    (index === 6 ? ' rounded-tr-xl' : '')
                  }
                  style={{ width: COLUMN_WIDTH }}
                >
                  <span className="text-xs uppercase tracking-wide mb-0.5 mt-2 block">
                    {day.slice(0, 3)}
                  </span>
                  <span className="text-lg lg:text-xl font-extrabold leading-none block">
                    {dayNumber}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
      </table>
    </div>
  );
};

export default CalendarHeader;
