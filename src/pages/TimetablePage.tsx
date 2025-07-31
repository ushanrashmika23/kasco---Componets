import React, { useState } from "react";
import { Search, Filter, Download, Bell, Menu } from "lucide-react";
import TimetableCalendar from "../components/TimetableCalendar";
import TimetableFilter from "../components/TimetableFilter";
import TimetableEventDetails from "../components/TimetableEventDetails";

const mockEvents = [
  {
    id: 1,
    title: "Networking Basics",
    day: "Monday",
    start: "9:00 AM",
    end: "10:30 AM",
    location: "LT-A",
    lecturer: "Dr. Pradeep Kalansooriya",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 2,
    title: "Database Systems",
    day: "Wednesday",
    start: "10:45 AM",
    end: "12:15 PM",
    location: "LT-B",
    lecturer: "Prof. Nimal Perera",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 3,
    title: "Database Systems",
    day: "Wednesday",
    start: "2:30 PM",
    end: "4:00 PM",
    location: "LT-B",
    lecturer: "Prof. Nimal Perera",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 4,
    title: "Software Engineering",
    day: "Thursday",
    start: "1:00 PM",
    end: "2:30 PM",
    location: "LT-C",
    lecturer: "Ms. Sanduni Silva",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 5,
    title: "Operating Systems",
    day: "Saturday",
    start: "8:00 AM",
    end: "9:30 AM",
    location: "LT-D",
    lecturer: "Dr. Chamara Jayasuriya",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 6,
    title: "Web Development",
    day: "Tuesday",
    start: "2:45 PM",
    end: "4:00 PM",
    location: "LT-E",
    lecturer: "Mr. Kasun Fernando",
    type: "Practical",
    icon: "image",
  },
  {
    id: 7,
    title: "Data Structures",
    day: "Friday",
    start: "11:00 AM",
    end: "12:30 PM",
    location: "LT-F",
    lecturer: "Dr. Samanthi Wickramasinghe",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 8,
    title: "Machine Learning",
    day: "Friday",
    start: "12:00 PM",
    end: "1:30 PM",
    location: "LT-F",
    lecturer: "Dr. Samanthi Wickramasinghe",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 9,
    title: "Advanced Algorithms",
    day: "Friday",
    start: "12:15 PM",
    end: "3:30 PM",
    location: "LT-F",
    lecturer: "Dr. Samanthi Wickramasinghe",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 10,
    title: "Discrete Mathematics",
    day: "Monday",
    start: "11:00 AM",
    end: "12:30 PM",
    location: "LT-A",
    lecturer: "Dr. Pradeep Kalansooriya",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 11,
    title: "Computer Networks Lab",
    day: "Monday",
    start: "1:00 PM",
    end: "3:00 PM",
    location: "Lab-1",
    lecturer: "Ms. Sanduni Silva",
    type: "Practical",
    icon: "image",
  },
  {
    id: 12,
    title: "Mobile App Development",
    day: "Tuesday",
    start: "9:00 AM",
    end: "10:30 AM",
    location: "LT-E",
    lecturer: "Mr. Kasun Fernando",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 13,
    title: "Software Project Management",
    day: "Thursday",
    start: "10:00 AM",
    end: "11:30 AM",
    location: "LT-C",
    lecturer: "Ms. Sanduni Silva",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 14,
    title: "Artificial Intelligence",
    day: "Wednesday",
    start: "8:00 AM",
    end: "9:30 AM",
    location: "LT-B",
    lecturer: "Prof. Nimal Perera",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 15,
    title: "Cloud Computing",
    day: "Thursday",
    start: "3:00 PM",
    end: "4:00 PM",
    location: "LT-C",
    lecturer: "Ms. Sanduni Silva",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 16,
    title: "Cyber Security",
    day: "Saturday",
    start: "10:00 AM",
    end: "11:30 AM",
    location: "LT-D",
    lecturer: "Dr. Chamara Jayasuriya",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 17,
    title: "Human Computer Interaction",
    day: "Tuesday",
    start: "11:00 AM",
    end: "12:30 PM",
    location: "LT-E",
    lecturer: "Mr. Kasun Fernando",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 18,
    title: "Ethics in IT",
    day: "Monday",
    start: "3:00 PM",
    end: "4:00 PM",
    location: "LT-A",
    lecturer: "Dr. Pradeep Kalansooriya",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 19,
    title: "Parallel Computing",
    day: "Wednesday",
    start: "1:00 PM",
    end: "2:30 PM",
    location: "LT-B",
    lecturer: "Prof. Nimal Perera",
    type: "Lecture",
    icon: "image",
  },
  {
    id: 20,
    title: "Research Methods",
    day: "Friday",
    start: "8:00 AM",
    end: "9:30 AM",
    location: "LT-F",
    lecturer: "Dr. Samanthi Wickramasinghe",
    type: "Lecture",
    icon: "image",
  },
];

// ================== TimetablePage Component START ==================
interface TimetablePageProps {
  onMenuClick: () => void;
}

const TimetablePage: React.FC<TimetablePageProps> = ({ onMenuClick }) => {
  const [showFilter, setShowFilter] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<
    (typeof mockEvents)[0] | null
  >(null);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  return (
    <div className="w-full h-full p-4 lg:p-6">
      {/* ===== Header Section START ===== */}
      <div className="mb-6">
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
            <div className="relative flex-1 mr-4 hidden lg:block">
              <Search
                size={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400"
              />
              <input
                type="text"
                className="w-full bg-neutral-100 border-none pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface transition-all"
                placeholder="Search"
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
              />
            </div>
          </div>
        )}

        {/* Second Row: Title and Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center sm:gap-4">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-800">Timetable</h2>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 lg:space-x-3">
            <button
              className="flex items-center justify-center px-3 sm:px-4 lg:px-6 py-2.5 sm:py-3 bg-neutral-600 text-white rounded-lg hover:bg-neutral-700 transition-colors text-sm sm:text-sm lg:text-base"
              onClick={() => setShowFilter((p) => !p)}
            >
              <Filter className="mr-1.5 sm:mr-2" size={16} />
              <span>Filter</span>
            </button>
            <button className="flex items-center justify-center px-3 sm:px-4 lg:px-6 py-2.5 sm:py-3 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors text-sm sm:text-sm lg:text-base">
              <Download className="mr-1.5 sm:mr-2" size={16} />
              <span>Download</span>
            </button>
          </div>
        </div>
      </div>
      {/* ===== Header Section END ===== */}

      {/* ===== Filter Section START ===== */}
      {showFilter && (
        <div className="mb-6">
          <TimetableFilter onClose={() => setShowFilter(false)} />
        </div>
      )}
      {/* ===== Filter Section END ===== */}

      {/* ===== Main Content Section START ===== */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0 overflow-hidden">
          <TimetableCalendar
            events={mockEvents}
            onEventClick={setSelectedEvent}
          />
        </div>
        {/* Desktop event details sidebar */}
        {selectedEvent && (
          <div className="hidden lg:block flex-shrink-0">
            <TimetableEventDetails
              event={selectedEvent}
              onClose={() => setSelectedEvent(null)}
            />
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
