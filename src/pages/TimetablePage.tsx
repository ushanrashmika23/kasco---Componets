import { useState, useEffect } from "react";
import mockEvents, { type TimetableEvent } from "../data/mockEvents";
import TimetableFilter from "../components/TimetableFilter";
import TimetableCalendar from "../components/TimetableCalendar";
import TimetableEventDetails from "../components/TimetableEventDetails";
import { Filter, Download } from "lucide-react";
import { PageHeader, Button, IconButton } from "../components";
import html2pdf from "html2pdf.js";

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
  degree?: string;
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
      // Default to all days selected and intake 42 if no saved filters
      const defaultFilters = {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        intake: "42"
      };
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
      // Exclude events with TBD as start or end time
      if (event.start === 'TBD' || event.end === 'TBD') return false;
      if (filters.title && !event.title.toLowerCase().includes(filters.title.toLowerCase())) return false;
      if (filters.intake && String(event.intake) !== filters.intake) return false;
      if (filters.participantCount && String(event.participantCount) !== filters.participantCount) return false;
      if (filters.location && !event.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
      if (filters.days && filters.days.length > 0 && !filters.days.includes(event.day)) return false;
      if (filters.degree && event.degree !== filters.degree) return false;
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

  // Handle download functionality - Generate PDF using html2pdf.js
  const handleDownload = async () => {
    const currentDate = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Generate filter information
    const activeFilters = Object.entries(filters)
      .filter(([key, value]) => {
        if (key === 'days' && Array.isArray(value)) {
          return value.length > 0 && value.length < 7; // Show only if not all days selected
        }
        return value && value !== '';
      })
      .map(([key, value]) => {
        if (key === 'days' && Array.isArray(value)) {
          return `Days: ${value.join(', ')}`;
        }
        return `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`;
      });

    // Create a temporary div element to hold the HTML content
    const element = document.createElement('div');

    // Get week number from events (assuming all events are from the same week)
    const weekNumber = filteredEvents.length > 0 ? filteredEvents[0].week : 1;

    element.innerHTML = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #2d3748; line-height: 1.6; background: white; margin: 0; padding: 0;">
        
        <!-- PDF-Friendly Header -->
        <div style="background: #1a365d; color: white; padding: 30px; text-align: center; page-break-inside: avoid;">
          <h1 style="font-size: 28px; font-weight: 700; margin: 0 0 8px 0;">KASCO TIMETABLE</h1>
          <p style="font-size: 16px; margin: 0 0 12px 0; font-weight: 300;">General Sir JohnKotelawala Defence University</p>
          <div style="font-size: 14px; font-weight: 400;">Week ${weekNumber} | Generated on ${currentDate}</div>
        </div>
        
        <!-- Summary Stats -->
        <div style="background: #f7fafc; padding: 25px; border-bottom: 2px solid #e2e8f0; page-break-inside: avoid;">
          <div style="display: table; width: 100%; table-layout: fixed;">
            <div style="display: table-row;">
              <div style="display: table-cell; text-align: center; padding: 0 15px;">
                <div style="font-size: 24px; font-weight: 700; color: #1a365d; margin-bottom: 5px;">${filteredEvents.length}</div>
                <div style="font-size: 13px; color: #4a5568; font-weight: 500; text-transform: uppercase;">Total Events</div>
              </div>
              <div style="display: table-cell; text-align: center; padding: 0 15px;">
                <div style="font-size: 24px; font-weight: 700; color: #1a365d; margin-bottom: 5px;">${new Set(filteredEvents.map(e => e.day)).size}</div>
                <div style="font-size: 13px; color: #4a5568; font-weight: 500; text-transform: uppercase;">Active Days</div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- General Filters -->
        ${activeFilters.length > 0 || searchTerm ? `
        <div style="background: #e7f0fa; padding: 20px; border-bottom: 1px solid #e2e8f0; page-break-inside: avoid;;">
          <div style="font-size: 14px; font-weight: 600; color: #2563eb; margin-bottom: 10px;">General Filters:</div>
          <div style="font-size: 12px; color: #1e293b;">
            ${activeFilters.join(' | ')}${searchTerm ? (activeFilters.length > 0 ? ' | ' : '') + `Search: "${searchTerm}"` : ''}
          </div>
        </div>
        ` : ''}
        
        <!-- Main Content -->
        <div style="padding: 30px; border-radius: 0 0 12px 12px; background: white;">
          ${generateListHTML(filteredEvents)}
        </div>
        
        <!-- Simple Footer -->
        <div style="background: #f7fafc; padding: 15px; text-align: center; border-top: 1px solid #e2e8f0; page-break-inside: avoid;">
          <p style="font-size: 11px; color: #718096; margin: 0;">KASCO Timetable System | ${new Date().getFullYear()}</p>
        </div>
      </div>
    `;

    // Configure html2pdf options
    const options = {
      margin: [10, 10, 10, 10],
      filename: `KASCO-Timetable-${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      // Generate and download the PDF
      await html2pdf().from(element).set(options).save();
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  // Helper function to generate PDF-friendly list HTML
  const generateListHTML = (events: TimetableEvent[]) => {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

    return days.map(day => {
      const dayEvents = events
        .filter(event => event.day === day)
        .sort((a, b) => a.start.localeCompare(b.start));

      if (dayEvents.length === 0) return '';

      return `
        <!-- Day Section -->
        <div style="margin-bottom: 35px; page-break-inside: avoid;">
          <!-- Day Header -->
          <div style="background: #1a365d; color: white; padding: 12px 20px; margin-bottom: 15px;">
            <h2 style="font-size: 18px; font-weight: 600; margin: 0; display: inline-block;">${day}</h2>
            <span style="float: right; font-size: 14px; font-weight: 400;">${dayEvents.length} event${dayEvents.length !== 1 ? 's' : ''}</span>
          </div>
          
          <!-- Events Table -->
          <table style="width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 20px;">
            <thead>
              <tr style="background: #f7fafc;">
                <th style="border: 1px solid #e2e8f0; padding: 10px; text-align: left; font-weight: 600; width: 25%;">Event Title</th>
                <th style="border: 1px solid #e2e8f0; padding: 10px; text-align: left; font-weight: 600; width: 15%;">Time</th>
                <th style="border: 1px solid #e2e8f0; padding: 10px; text-align: left; font-weight: 600; width: 15%;">Location</th>
                <th style="border: 1px solid #e2e8f0; padding: 10px; text-align: left; font-weight: 600; width: 20%;">Lecturer</th>
                <th style="border: 1px solid #e2e8f0; padding: 10px; text-align: center; font-weight: 600; width: 10%;">Type</th>
                <th style="border: 1px solid #e2e8f0; padding: 10px; text-align: center; font-weight: 600; width: 8%;">Intake</th>
                <th style="border: 1px solid #e2e8f0; padding: 10px; text-align: center; font-weight: 600; width: 7%;">Week</th>
              </tr>
            </thead>
            <tbody>
              ${dayEvents.map((event, index) => `
                <tr style="${index % 2 === 1 ? 'background: #f8fafc;' : 'background: white;'}">
                  <td style="border: 1px solid #e2e8f0; padding: 10px; vertical-align: top;">
                    <div style="font-weight: 600; color: #2d3748; margin-bottom: 3px;">${event.title}</div>
                    <div style="font-size: 11px; color: #718096;">Participants: ${event.participantCount}</div>
                  </td>
                  <td style="border: 1px solid #e2e8f0; padding: 10px; vertical-align: top; text-align: center;">
                    <div style="font-weight: 600; color: #2d3748;">${event.start}</div>
                    <div style="font-size: 10px; color: #718096;">to</div>
                    <div style="font-weight: 600; color: #2d3748;">${event.end}</div>
                  </td>
                  <td style="border: 1px solid #e2e8f0; padding: 10px; vertical-align: top; color: #4a5568;">${event.location}</td>
                  <td style="border: 1px solid #e2e8f0; padding: 10px; vertical-align: top; color: #4a5568;">${event.lecturer}</td>
                  <td style="border: 1px solid #e2e8f0; padding: 10px; vertical-align: top; text-align: center;">
                    <span style="
                      color: ${event.type.toLowerCase() === 'practical' ? '#2f855a' : '#2563eb'};
                      font-size: 10px;
                      font-weight: 600;
                      text-transform: uppercase;
                      letter-spacing: 0.5px;
                    ">${event.type}</span>
                  </td>
                  <td style="border: 1px solid #e2e8f0; padding: 10px; vertical-align: top; text-align: center; font-weight: 600; color: #2d3748;">${event.intake}</td>
                  <td style="border: 1px solid #e2e8f0; padding: 10px; vertical-align: top; text-align: center; font-weight: 700; color: #1a365d; font-size: 14px;">${event.week}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }).filter(dayHtml => dayHtml !== '').join('');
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
        selectedIntake={filters.intake}
        onIntakeToggle={() => setShowFilter((prev) => !prev)}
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
