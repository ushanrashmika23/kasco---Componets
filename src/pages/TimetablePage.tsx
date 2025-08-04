import { useState, useEffect } from "react";
import mockEvents, { type TimetableEvent } from "../data/mockEvents";
import TimetableFilter from "../components/TimetableFilter";
import TimetableCalendar from "../components/TimetableCalendar";
import TimetableEventDetails from "../components/TimetableEventDetails";
import { Filter, Download } from "lucide-react";
import { PageHeader, Button, IconButton } from "../components";
import { TimetableHTMLExporter } from "../utils/TimetableHTMLExporter";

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
    } else {
      // Default to all days selected if no saved filters
      const defaultFilters = { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] };
      setFilters(defaultFilters);
      setFilteredEvents(applyFilters(mockEvents, defaultFilters, searchTerm));
    }
  }, [searchTerm]);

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
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  // Handle download functionality using the HTML exporter utility
  const handleDownload = () => {
    TimetableHTMLExporter.downloadHTML({
      events: filteredEvents,
      filters,
      searchTerm
    });
  };

  return (
    <div className="w-full h-full flex flex-col p-4 lg:p-6 min-h-0">
      {/* ===== Header Section START ===== */}
      <PageHeader
        title="Timetable"
        onMenuClick={onMenuClick}
        searchValue={searchTerm}
        onSearchChange={handleSearchChange}
        searchPlaceholder="Search events..."
        showMobileSearch={showMobileSearch}
        onToggleMobileSearch={() => setShowMobileSearch(!showMobileSearch)}
        rightActions={
          <>
            {/* Mobile: Icon buttons */}
            <div className="flex items-center gap-2 sm:hidden">
              <IconButton
                icon={Filter}
                onClick={() => setShowFilter((p) => !p)}
                variant="neutral"
                aria-label="Filter"
              />
              <IconButton
                icon={Download}
                onClick={handleDownload}
                variant="success"
                aria-label="Download"
              />
            </div>
            {/* Desktop: Full buttons */}
            <div className="hidden sm:flex flex-row items-center space-x-2 lg:space-x-3">
              <Button
                icon={Filter}
                variant="neutral"
                onClick={() => setShowFilter((p) => !p)}
              >
                Filter
              </Button>
              <Button
                icon={Download}
                variant="success"
                onClick={handleDownload}
              >
                Download
              </Button>
            </div>
          </>
        }
      />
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
