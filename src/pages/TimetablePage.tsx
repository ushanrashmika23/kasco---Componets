import { useState, useEffect } from "react";
import mockEvents, { type TimetableEvent } from "../data/mockEvents";
import TimetableFilter from "../components/TimetableFilter";
import TimetableCalendar from "../components/TimetableCalendar";
import TimetableEventDetails from "../components/TimetableEventDetails";
import { Bell, Download, Filter, Menu, Search } from "lucide-react";

// ================== TimetablePage Component START ==================
interface TimetablePageProps {
  onMenuClick: () => void;
  events: TimetableEvent[];
  onEventClick: (event: TimetableEvent) => void;
}

interface TimetableFilters {
  title?: string;
  intake?: string;
  participantCount?: string;
  location?: string;
  days?: string[];
}

const FILTERS_KEY = "kasco-timetable-filters";

const TimetablePage: React.FC<TimetablePageProps> = ({ onMenuClick }) => {
  const [showFilter, setShowFilter] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<
    (typeof mockEvents)[0] | null
  >(null);
  const [filters, setFilters] = useState<TimetableFilters>({});
  const [filteredEvents, setFilteredEvents] = useState<TimetableEvent[]>(mockEvents);
  const [searchTerm, setSearchTerm] = useState("");
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  // Load filters from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(FILTERS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      setFilters(parsed);
      setFilteredEvents(applyFilters(mockEvents, parsed, searchTerm));
    }
  }, []);

  // Filtering logic
  function applyFilters(
    events: TimetableEvent[],
    filters: TimetableFilters,
    search: string
  ) {
    return events.filter((event) => {
      if (filters.title && !event.title.toLowerCase().includes(filters.title.toLowerCase())) return false;
      if (filters.intake && String(event.intake) !== filters.intake) return false;
      if (filters.participantCount && String(event.participantCount) !== filters.participantCount) return false;
      if (filters.location && !event.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
      if (filters.days && filters.days.length > 0 && !filters.days.includes(event.day)) return false;
      if (
        search &&
        !(
          event.title.toLowerCase().includes(search.toLowerCase()) ||
          event.location.toLowerCase().includes(search.toLowerCase()) ||
          (event.lecturer && event.lecturer.toLowerCase().includes(search.toLowerCase()))
        )
      ) {
        return false;
      }
      return true;
    });
  }

  // Update filteredEvents when filters or searchTerm change
  useEffect(() => {
    setFilteredEvents(applyFilters(mockEvents, filters, searchTerm));
  }, [filters, searchTerm]);

  // Handler for filter apply
  const handleApplyFilter = (newFilters: TimetableFilters) => {
    setFilters(newFilters);
    setFilteredEvents(applyFilters(mockEvents, newFilters, searchTerm));
    localStorage.setItem(FILTERS_KEY, JSON.stringify(newFilters));
    setShowFilter(false);
  };

  // Handler for search
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="w-full h-full flex flex-col p-4 lg:p-6 min-h-0">
      {/* ===== Header Section START ===== */}
      <div className="mb-6 flex-shrink-0">
        {/* First Row: Menu Button, Logo/Title, Search, and Notification Icon */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center flex-1">
            {/* Mobile menu button */}
            <button
              className="lg:hidden mr-3 sm:mr-4 p-1.5 sm:p-2 rounded-lg hover:bg-neutral-100 transition-colors"
              onClick={onMenuClick}
            >
              <Menu size={20} className="text-neutral-600 sm:w-6 sm:h-6" />
            </button>

            {/* Mobile Logo and KASCO text */}
            <div className="flex items-center lg:hidden">
              <img src="./kdu.png" alt="KDU Logo" className="h-6 sm:h-8 mr-2 sm:mr-3" />
              <span className="font-bold text-lg sm:text-xl text-neutral-800">KASCO</span>
            </div>

            {/* Desktop Search - Full width on desktop, hidden on mobile */}
            <div className="relative w-[60%] mr-4 hidden lg:block">
              <Search
                size={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400"
              />
              <input
                type="text"
                className="w-full border-none pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface transition-all"
                style={{ background: 'linear-gradient(to right, var(--color-neutral-100) 60%, transparent 100%)' }}
                placeholder="Search"
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* Mobile search icon only */}
            <button
              className="lg:hidden p-2 sm:p-3 bg-neutral-100 rounded-lg hover:bg-neutral-200 transition-colors"
              onClick={() => setShowMobileSearch(!showMobileSearch)}
            >
              <Search size={18} className="text-neutral-400 sm:w-5 sm:h-5" />
            </button>

            <button className="text-neutral-400 hover:text-primary transition-colors p-1 sm:p-0">
              <Bell size={20} className="sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Search Box - Shows when search icon is clicked */}
        {showMobileSearch && (
          <div className="lg:hidden mt-4">
            <div className="relative">
              <Search
                size={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400"
              />
              <input
                type="text"
                className="w-full bg-neutral-100 border-none pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface transition-all text-sm sm:text-base"
                placeholder="Search events..."
                autoFocus
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
          </div>
        )}

        {/* Second Row: Title and Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center sm:gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-800">Timetable</h2>
            {/* Mobile: Filter icon button */}
            <div className="flex items-center gap-5">
              <button
                className="flex items-center justify-center p-2 rounded-lg transition-colors bg-neutral-100 text-neutral-700 hover:bg-neutral-200 sm:hidden ml-2"
                onClick={() => setShowFilter((p) => !p)}
                aria-label="Filter"
              >
                <Filter size={20} />
              </button>
              {/* Mobile: Download icon button */}
              <button
                className="flex items-center justify-center p-2 rounded-lg transition-colors bg-[var(--color-success)] text-white hover:bg-[var(--color-success)]/90 sm:hidden ml-2"
                aria-label="Download"
              >
                <Download size={20} />
              </button>
            </div>
          </div>
          {/* Desktop: Full buttons */}
          <div className="hidden sm:flex flex-row items-center space-x-2 lg:space-x-3">
            <button
              className="flex items-center justify-center px-4 lg:px-6 py-2.5 sm:py-3 bg-neutral-600 text-white rounded-lg hover:bg-neutral-700 transition-colors text-sm lg:text-base"
              onClick={() => setShowFilter((p) => !p)}
            >
              <Filter className="mr-2" size={16} />
              <span>Filter</span>
            </button>
            <button className="flex items-center justify-center px-4 lg:px-6 py-2.5 sm:py-3 bg-[var(--color-success)] text-white rounded-lg hover:bg-[var(--color-success)]/90 transition-colors text-sm lg:text-base">
              <Download className="mr-2" size={16} />
              <span>Download</span>
            </button>
          </div>
        </div>
      </div>
      {/* ===== Header Section END ===== */}

      {/* ===== Filter Section START ===== */}
      {showFilter && (
        <div className="mb-6">
          <TimetableFilter
            onClose={() => setShowFilter(false)}
            filters={filters || {}} // <-- Ensure filters is always an object
            onApply={handleApplyFilter}
          />
        </div>
      )}
      {/* ===== Filter Section END ===== */}

      {/* ===== Main Content Section START ===== */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0 flex flex-col min-h-0">
          <div className="flex-1 min-h-0 overflow-y-auto">
            <TimetableCalendar
              events={filteredEvents}
              onEventClick={setSelectedEvent}
            />
          </div>
        </div>
        {/* Desktop event details sidebar */}
        {selectedEvent && (
          <div
            className="hidden lg:flex flex-col flex-shrink-0 sticky top-0 self-start z-30"
            style={{ width: 380, maxHeight: '100vh', height: '100%' }}
          >
            <div className="flex-1 flex flex-col min-h-0">
              <TimetableEventDetails
                event={selectedEvent}
                onClose={() => setSelectedEvent(null)}
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Event Details Modal - Slide up from bottom */}
      {selectedEvent && (
        <div className="lg:hidden">
          <TimetableEventDetails
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
            isMobile={true}
          />
        </div>
      )}
      {/* ===== Main Content Section END ===== */}
    </div>
  );
};

export default TimetablePage;
