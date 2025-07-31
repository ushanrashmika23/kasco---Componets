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

  return (
    <div className="w-full h-full p-4 lg:p-6">
      {/* ===== Header Section START ===== */}
      <div className="mb-6">
        {/* First Row: Menu Button, Search Box and Notification Icon */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center flex-1">
            {/* Mobile menu button */}
            <button
              className="lg:hidden mr-4 p-2 rounded-lg hover:bg-neutral-100 transition-colors"
              onClick={onMenuClick}
            >
              <Menu size={24} className="text-neutral-600" />
            </button>
            
            {/* Search - Full on desktop, icon only on mobile */}
            <div className="relative flex-1 mr-4">
              <Search
                size={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400"
              />
              <input
                type="text"
                className="w-full bg-neutral-100 border-none pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface transition-all hidden sm:block"
                placeholder="Search"
              />
              {/* Mobile search icon only */}
              <button className="sm:hidden p-3 bg-neutral-100 rounded-lg">
                <Search size={20} className="text-neutral-400" />
              </button>
            </div>
          </div>
          <button className="text-neutral-400 hover:text-primary transition-colors">
            <Bell size={24} />
          </button>
        </div>

        {/* Second Row: Title and Buttons */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <h2 className="text-3xl font-bold text-neutral-800">Timetable</h2>
          <div className="flex items-center space-x-3">
            <button
              className="flex items-center px-4 sm:px-6 py-3 bg-neutral-600 text-white rounded-lg hover:bg-neutral-700 transition-colors text-sm sm:text-base"
              onClick={() => setShowFilter((p) => !p)}
            >
              <Filter className="mr-2" size={16} />
              <span className="hidden sm:inline">Filter</span>
            </button>
            <button className="flex items-center px-4 sm:px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors text-sm sm:text-base">
              <Download className="mr-2" size={16} />
              <span className="hidden sm:inline">Download</span>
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
