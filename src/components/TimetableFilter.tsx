import React, { useState } from "react";
import { X } from "lucide-react";

interface TimetableFilterProps {
  onClose?: () => void;
}

const TimetableFilter: React.FC<TimetableFilterProps> = ({ onClose }) => {
  // State for form inputs
  const [intake, setIntake] = useState("");
  const [title, setTitle] = useState("");
  const [participant, setParticipant] = useState("");
  const [location, setLocation] = useState("");
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  // Toggle day selection
  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  // Clear all filters
  const clearAllFilters = () => {
    setIntake("");
    setTitle("");
    setParticipant("");
    setLocation("");
    setSelectedDays([]);
  };

  return (
    <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-sm">
      {/* Row 1: Intake and Title */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="flex flex-col">
          <label className="block mb-2 text-sm font-semibold text-neutral-700">
            Intake
          </label>
          <select
            value={intake}
            onChange={(e) => setIntake(e.target.value)}
            className="w-full px-4 py-3 pr-10 rounded-lg border border-neutral-300 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all appearance-none bg-no-repeat bg-right text-neutral-700 font-medium"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
              backgroundPosition: 'right 12px center',
              backgroundSize: '16px 16px'
            }}
          >
            <option value="" className="text-neutral-500 bg-white py-3 px-4 hover:bg-neutral-50">Select Intake</option>
            <option value="41" className="text-neutral-700 bg-white py-3 px-4 hover:bg-primary hover:text-white font-medium">Intake 41</option>
            <option value="42" className="text-neutral-700 bg-white py-3 px-4 hover:bg-primary hover:text-white font-medium">Intake 42</option>
            <option value="43" className="text-neutral-700 bg-white py-3 px-4 hover:bg-primary hover:text-white font-medium">Intake 43</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="block mb-2 text-sm font-semibold text-neutral-700">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-neutral-300 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
            placeholder="Search by course title..."
          />
        </div>
      </div>

      {/* Row 2: Participant and Location */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="flex flex-col">
          <label className="block mb-2 text-sm font-semibold text-neutral-700">
            Participant
          </label>
          <input
            type="text"
            value={participant}
            onChange={(e) => setParticipant(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-neutral-300 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
            placeholder="Search by lecturer name..."
          />
        </div>
        <div className="flex flex-col">
          <label className="block mb-2 text-sm font-semibold text-neutral-700">
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-neutral-300 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
            placeholder="Search by location..."
          />
        </div>
      </div>

      {/* Row 3: Dates */}
      <div className="mb-6">
        <label className="block mb-3 text-sm font-semibold text-neutral-700">
          Filter by Days
        </label>
        <div className="flex flex-wrap gap-3">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => toggleDay(day)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium border ${
                selectedDays.includes(day)
                  ? "bg-primary text-white border-primary hover:bg-primary-dark"
                  : "bg-neutral-50 text-neutral-700 border-neutral-300 hover:bg-neutral-100"
              }`}
            >
              {day}
              {selectedDays.includes(day) && (
                <X
                  size={14}
                  className="hover:text-neutral-300 cursor-pointer"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center pt-4 border-t border-neutral-200 gap-3 sm:gap-0">
        <button
          onClick={clearAllFilters}
          className="w-full sm:w-auto px-6 py-3 text-neutral-600 hover:text-neutral-800 font-medium transition-colors text-center sm:text-left"
        >
          Clear All Filters
        </button>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 bg-neutral-100 text-neutral-700 rounded-lg hover:bg-neutral-200 transition-colors font-medium"
          >
            Cancel
          </button>
          <button className="w-full sm:w-auto px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium">
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimetableFilter;
