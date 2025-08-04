import React, { useState } from "react";

interface TimetableFilters {
  title?: string;
  intake?: string;
  participantCount?: string;
  location?: string;
  days?: string[];
  degree?: string;
}

interface TimetableFilterProps {
  filters: TimetableFilters;
  onApply: (filters: TimetableFilters) => void;
  onClose: () => void;
}

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const TimetableFilter: React.FC<TimetableFilterProps> = ({
  filters = {},
  onApply,
  onClose,
}) => {
  // Initialize with all days selected if no days filter is provided
  const initialFilters = {
    ...filters,
    days: filters.days || DAYS // Default to all days if none specified
  };

  const [localFilters, setLocalFilters] = useState<TimetableFilters>(initialFilters);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setLocalFilters({
      ...localFilters,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckboxChange = (day: string) => {
    setLocalFilters((prev) => {
      const days = prev.days || [];
      if (days.includes(day)) {
        return { ...prev, days: days.filter((d) => d !== day) };
      } else {
        return { ...prev, days: [...days, day] };
      }
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-2xs border border-neutral-200 p-4 sm:p-6">
      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          onApply(localFilters);
        }}
      >
        {/* First row: text/select inputs */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-4">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-neutral-600 mb-1">
              Title
            </label>
            <input
              name="title"
              value={localFilters.title || ""}
              onChange={handleChange}
              className="w-full border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Event title"
            />
          </div>
          <div className="flex-1">
            <label className="block text-xs font-semibold text-neutral-600 mb-1">
              Intake
            </label>
            <select
              name="intake"
              value={localFilters.intake || ""}
              onChange={handleChange}
              className="w-full border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">All</option>
              <option value="39">39</option>
              <option value="40">40</option>
              <option value="41">41</option>
              <option value="42">42</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-xs font-semibold text-neutral-600 mb-1">
              Degree
            </label>
            <select
              name="degree"
              value={localFilters.degree || ""}
              onChange={handleChange}
              className="w-full border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">All</option>
              <option value="BScHons Computer Engineering">BScHons Computer Engineering</option>
              <option value="BScHons Computer Science">BScHons Computer Science</option>
              <option value="BScHons Software Engineering">BScHons Software Engineering</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-xs font-semibold text-neutral-600 mb-1">
              Participant Count
            </label>
            <input
              name="participantCount"
              type="number"
              min={0}
              value={localFilters.participantCount || ""}
              onChange={handleChange}
              className="w-full border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Participants"
            />
          </div>
          <div className="flex-1">
            <label className="block text-xs font-semibold text-neutral-600 mb-1">
              Location
            </label>
            <input
              name="location"
              value={localFilters.location || ""}
              onChange={handleChange}
              className="w-full border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Location"
            />
          </div>
        </div>
        {/* Second row: day buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs font-semibold text-neutral-600 mb-1">
              Days
            </label>
            <div className="flex flex-wrap gap-2">
              {DAYS.map((day) => {
                const selected = !!localFilters.days?.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => handleCheckboxChange(day)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors
                    ${selected
                        ? "bg-primary text-white border-primary"
                        : "bg-transparent text-primary border-primary hover:bg-primary/10"}`}
                    style={{ minWidth: 48 }}
                    aria-pressed={selected}
                  >
                    {day.slice(0, 3)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        {/* Third row: action buttons */}
        <div className="flex gap-2 mt-2 justify-between">
          <div className="flex gap-2 mt-2 sm:mt-6">
            <button
              type="button"
              className="bg-neutral-200 text-neutral-700 px-4 py-2 rounded-lg hover:bg-neutral-300 transition-colors"
              onClick={() => setLocalFilters({})}
            >
              Reset
            </button>
          </div>
          <div className="flex gap-2 mt-2 sm:mt-6">
            <button
              type="button"
              className="bg-neutral-200 text-neutral-700 px-4 py-2 rounded-lg hover:bg-neutral-300 transition-colors"
              onClick={onClose}
            >
              Close
            </button>
            <button
              type="submit"
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TimetableFilter;
