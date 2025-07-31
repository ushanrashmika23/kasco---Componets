import React, { useState } from "react";
import {
  Search,
  Filter,
  Bell,
  Menu,
  X,
  MapPin,
  Mail,
  User,
} from "lucide-react";

interface StaffMember {
  name: string;
  occupation: string;
  location: string;
  email: string;
  available: boolean;
}

const mockStaff: StaffMember[] = [
  {
    name: "Dr. Pradeep Kalansooriya",
    occupation: "Senior Lecturer Grade I",
    location: "Dean Office, FOC (FOM 1st Floor)",
    email: "pradeepkalansooriya@kdu.ac.lk",
    available: true,
  },
  {
    name: "Ms. Nadeesha Perera",
    occupation: "Lecturer",
    location: "Room 203, FOC",
    email: "nadeeshaperera@kdu.ac.lk",
    available: true,
  },
  {
    name: "Mr. Chamara Silva",
    occupation: "Assistant Lecturer",
    location: "Room 205, FOC",
    email: "chamarasilva@kdu.ac.lk",
    available: false,
  },
  {
    name: "Dr. Ishara Fernando",
    occupation: "Senior Lecturer",
    location: "Room 210, FOC",
    email: "isharafernando@kdu.ac.lk",
    available: true,
  },
  {
    name: "Ms. Dilani Jayasinghe",
    occupation: "Lecturer",
    location: "Room 207, FOC",
    email: "dilanijayasinghe@kdu.ac.lk",
    available: true,
  },
  {
    name: "Mr. Ruwan Gunasekara",
    occupation: "Assistant Lecturer",
    location: "Room 208, FOC",
    email: "ruwangunasekara@kdu.ac.lk",
    available: false,
  },
  {
    name: "Dr. Malith Jayawardena",
    occupation: "Senior Lecturer",
    location: "Room 212, FOC",
    email: "malithjayawardena@kdu.ac.lk",
    available: true,
  },
  {
    name: "Ms. Sanduni Wickramasinghe",
    occupation: "Lecturer",
    location: "Room 214, FOC",
    email: "sanduniwickramasinghe@kdu.ac.lk",
    available: true,
  },
  {
    name: "Mr. Nuwan Peris",
    occupation: "Assistant Lecturer",
    location: "Room 215, FOC",
    email: "nuwanperis@kdu.ac.lk",
    available: true,
  },
  {
    name: "Dr. Chamika Ranasinghe",
    occupation: "Senior Lecturer",
    location: "Room 216, FOC",
    email: "chamikaranasinghe@kdu.ac.lk",
    available: false,
  },
  {
    name: "Ms. Tharushi Senanayake",
    occupation: "Lecturer",
    location: "Room 217, FOC",
    email: "tharushisenanayake@kdu.ac.lk",
    available: true,
  },
  {
    name: "Mr. Dilan Fernando",
    occupation: "Assistant Lecturer",
    location: "Room 218, FOC",
    email: "dilanfernando@kdu.ac.lk",
    available: true,
  },
  {
    name: "Dr. Samanthi Jayasuriya",
    occupation: "Senior Lecturer",
    location: "Room 219, FOC",
    email: "samanthijayasuriya@kdu.ac.lk",
    available: true,
  },
  {
    name: "Ms. Hiruni Wijesinghe",
    occupation: "Lecturer",
    location: "Room 220, FOC",
    email: "hiruniwijesinghe@kdu.ac.lk",
    available: false,
  },
  {
    name: "Mr. Kasun Pathirana",
    occupation: "Assistant Lecturer",
    location: "Room 221, FOC",
    email: "kasunpathirana@kdu.ac.lk",
    available: true,
  },
  {
    name: "Dr. Nirosha Perera",
    occupation: "Senior Lecturer",
    location: "Room 222, FOC",
    email: "niroshaperera@kdu.ac.lk",
    available: true,
  },
  {
    name: "Ms. Gayani Samarasinghe",
    occupation: "Lecturer",
    location: "Room 223, FOC",
    email: "gayanisamarasinghe@kdu.ac.lk",
    available: true,
  },
  {
    name: "Mr. Janith Silva",
    occupation: "Assistant Lecturer",
    location: "Room 224, FOC",
    email: "janithsilva@kdu.ac.lk",
    available: false,
  },
  {
    name: "Dr. Ruwanthi Gunawardena",
    occupation: "Senior Lecturer",
    location: "Room 225, FOC",
    email: "ruwanthigunawardena@kdu.ac.lk",
    available: true,
  },
  {
    name: "Ms. Chamali Perera",
    occupation: "Lecturer",
    location: "Room 226, FOC",
    email: "chamaliperera@kdu.ac.lk",
    available: true,
  },
  {
    name: "Mr. Isuru Jayasinghe",
    occupation: "Assistant Lecturer",
    location: "Room 227, FOC",
    email: "isurujayasinghe@kdu.ac.lk",
    available: true,
  },
  {
    name: "Dr. Suresh Fernando",
    occupation: "Senior Lecturer",
    location: "Room 228, FOC",
    email: "sureshfernando@kdu.ac.lk",
    available: false,
  },
  {
    name: "Ms. Nisansala Gunasekara",
    occupation: "Lecturer",
    location: "Room 229, FOC",
    email: "nisansalagunasekara@kdu.ac.lk",
    available: true,
  },
  {
    name: "Mr. Chathura Perera",
    occupation: "Assistant Lecturer",
    location: "Room 230, FOC",
    email: "chathuraperera@kdu.ac.lk",
    available: true,
  },
  {
    name: "Dr. Pramuditha Jayasundara",
    occupation: "Senior Lecturer",
    location: "Room 231, FOC",
    email: "pramudithajayasundara@kdu.ac.lk",
    available: true,
  },
  {
    name: "Ms. Udari Wickramasinghe",
    occupation: "Lecturer",
    location: "Room 232, FOC",
    email: "udariwickramasinghe@kdu.ac.lk",
    available: true,
  },
  {
    name: "Mr. Thilina Perera",
    occupation: "Assistant Lecturer",
    location: "Room 233, FOC",
    email: "thilinaperera@kdu.ac.lk",
    available: false,
  },
  {
    name: "Dr. Dinesh Jayawardena",
    occupation: "Senior Lecturer",
    location: "Room 234, FOC",
    email: "dineshjayawardena@kdu.ac.lk",
    available: true,
  },
  {
    name: "Ms. Chamari Silva",
    occupation: "Lecturer",
    location: "Room 235, FOC",
    email: "chamarisilva@kdu.ac.lk",
    available: true,
  },
  {
    name: "Mr. Nadeesha Fernando",
    occupation: "Assistant Lecturer",
    location: "Room 236, FOC",
    email: "nadeeshafernando@kdu.ac.lk",
    available: true,
  },
  {
    name: "Dr. Prabath Gunasekara",
    occupation: "Senior Lecturer",
    location: "Room 237, FOC",
    email: "prabathgunasekara@kdu.ac.lk",
    available: true,
  },
  {
    name: "Ms. Dinithi Jayasuriya",
    occupation: "Lecturer",
    location: "Room 238, FOC",
    email: "dinithijayasuriya@kdu.ac.lk",
    available: false,
  },
  {
    name: "Mr. Sahan Perera",
    occupation: "Assistant Lecturer",
    location: "Room 239, FOC",
    email: "sahanperera@kdu.ac.lk",
    available: true,
  },
];

interface WorkforcePageProps {
  onMenuClick: () => void;
}

const WorkforcePage: React.FC<WorkforcePageProps> = ({ onMenuClick }) => {
  const [showFilter, setShowFilter] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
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
              <img
                src="./kdu.png"
                alt="KDU Logo"
                className="h-6 sm:h-8 mr-2 sm:mr-3"
              />
              <span className="font-bold text-lg sm:text-xl text-neutral-800">
                KASCO
              </span>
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
                placeholder="Search staff..."
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Second Row: Title and Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center sm:gap-4">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-800">
            Workforce
          </h2>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 lg:space-x-3">
            <button
              className="flex items-center justify-center px-3 sm:px-4 lg:px-6 py-2.5 sm:py-3 bg-neutral-600 text-white rounded-lg hover:bg-neutral-700 transition-colors text-sm sm:text-sm lg:text-base"
              onClick={() => setShowFilter((p) => !p)}
            >
              <Filter className="mr-1.5 sm:mr-2" size={16} />
              <span>Filter</span>
            </button>
          </div>
        </div>
      </div>
      {/* ===== Header Section END ===== */}

      {/* ===== Filter Section START ===== */}
      {showFilter && (
        <div className="bg-neutral-100 p-4 lg:p-6 rounded-xl mb-6 shadow-sm">
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 lg:gap-6 mb-4">
            <div className="flex-1 min-w-[200px]">
              <label className="block mb-2 font-medium text-neutral-700 text-sm lg:text-base">
                Faculty
              </label>
              <input
                className="w-full px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg border border-neutral-300 bg-surface focus:outline-none focus:ring-2 focus:ring-primary transition-all text-xs sm:text-sm lg:text-base"
                value="Faculty of computing"
                readOnly
              />
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block mb-2 font-medium text-neutral-700 text-sm lg:text-base">
                Department
              </label>
              <input
                className="w-full px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg border border-neutral-300 bg-surface focus:outline-none focus:ring-2 focus:ring-primary transition-all text-xs sm:text-sm lg:text-base"
                value="Computer Science"
                readOnly
              />
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="block mb-2 font-medium text-neutral-700 text-sm lg:text-base">
                Occupation
              </label>
              <input
                className="w-full px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg border border-neutral-300 bg-surface focus:outline-none focus:ring-2 focus:ring-primary transition-all text-xs sm:text-sm lg:text-base"
                value="Senior lecturer"
                readOnly
              />
            </div>
          </div>
          <div className="flex justify-center sm:justify-end">
            <button className="w-full sm:w-auto bg-neutral-600 text-white px-6 lg:px-8 py-3 rounded-lg hover:bg-neutral-700 transition-colors text-sm lg:text-base">
              Apply
            </button>
          </div>
        </div>
      )}
      {/* ===== Filter Section END ===== */}

      {/* ===== Main Content Section START ===== */}
      {/* Mobile Card View */}
      <div className="lg:hidden space-y-3">
        {mockStaff.map((member, i) => (
          <div
            key={i}
            onClick={() => setSelectedStaff(member)}
            className="bg-white rounded-lg shadow-sm border border-neutral-200 p-4 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex items-center">
              {/* Availability indicator */}
              <div className="flex-shrink-0 mr-3">
                <span
                  className={`inline-block w-3 h-3 rounded-full ${
                    member.available ? "bg-success" : "bg-error"
                  }`}
                />
              </div>

              {/* Staff info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-800 truncate">
                  {member.name}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 truncate">
                  {member.occupation}
                </p>
                <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                  {member.available ? "Available" : "Unavailable"}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-neutral-600 text-white text-left">
                <th className="px-4 lg:px-6 py-3 font-medium text-sm lg:text-base">
                  {" "}
                </th>
                <th className="px-4 lg:px-6 py-3 font-medium text-sm lg:text-base">
                  Name
                </th>
                <th className="px-4 lg:px-6 py-3 font-medium text-sm lg:text-base">
                  Occupation
                </th>
                <th className="px-4 lg:px-6 py-3 font-medium text-sm lg:text-base">
                  Location
                </th>
                <th className="px-4 lg:px-6 py-3 font-medium text-sm lg:text-base">
                  Email
                </th>
              </tr>
            </thead>
            <tbody>
              {mockStaff.map((member, i) => (
                <tr
                  className={`${
                    member.available ? "bg-success-opacity" : "bg-error-opacity"
                  } border-b border-neutral-200 hover:bg-neutral-50 transition-colors cursor-pointer`}
                  key={i}
                  onClick={() => setSelectedStaff(member)}
                >
                  <td className="px-4 lg:px-6 py-4">
                    <span
                      className={`inline-block w-3 h-3 rounded-full ${
                        member.available ? "bg-success" : "bg-error"
                      } mr-2`}
                    />
                    <span className="text-neutral-600 text-xs lg:text-sm">
                      {member.available ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-neutral-800 font-medium text-sm lg:text-base">
                    {member.name}
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-neutral-600 text-sm lg:text-base">
                    {member.occupation}
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-neutral-600 text-sm lg:text-base">
                    {member.location}
                  </td>
                  <td className="px-4 lg:px-6 py-4">
                    <a
                      href={`mailto:${member.email}`}
                      className="text-primary hover:text-primary-dark underline transition-colors text-xs lg:text-sm break-all"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {member.email}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Staff Details Bottom Sheet Modal - Mobile Only */}
      {selectedStaff && (
        <div className="lg:hidden">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setSelectedStaff(null)}
          />

          {/* Bottom Sheet */}
          <div className="fixed inset-x-0 bottom-0 z-50 transform translate-y-0 transition-transform duration-300 ease-in-out animate-in slide-in-from-bottom">
            <div className="bg-white rounded-t-3xl shadow-2xl border-t border-neutral-200 max-h-[80vh] overflow-hidden">
              {/* Handle bar */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-12 h-1 bg-neutral-300 rounded-full"></div>
              </div>

              {/* Header */}
              <div className="bg-gradient-to-br from-primary via-primary-light to-secondary p-6 text-white relative mx-4 rounded-2xl mb-4">
                <button
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-all duration-200"
                  onClick={() => setSelectedStaff(null)}
                >
                  <X size={18} className="text-white" />
                </button>

                <div className="pr-12">
                  <h3 className="text-lg sm:text-xl font-bold leading-tight mb-1">
                    {selectedStaff.name}
                  </h3>
                  <div className="inline-flex items-center">
                    <User size={14} className="mr-1.5 text-white/90" />
                    <p className="text-white/90 text-sm font-medium">
                      {selectedStaff.occupation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 pt-0 space-y-3 max-h-[50vh] overflow-y-auto">
                {/* Availability Status */}
                <div className="flex items-center p-4 bg-surface rounded-xl border border-neutral-100 hover:shadow-sm transition-all duration-200">
                  <div
                    className={`flex-shrink-0 w-12 h-12 ${
                      selectedStaff.available ? "bg-green-50" : "bg-red-50"
                    } rounded-xl flex items-center justify-center`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full ${
                        selectedStaff.available ? "bg-success" : "bg-error"
                      }`}
                    />
                  </div>
                  <div className="ml-4">
                    <p className="text-xs sm:text-sm font-medium text-neutral-500 mb-0.5">
                      Status
                    </p>
                    <p
                      className={`text-sm sm:text-base font-semibold ${
                        selectedStaff.available ? "text-success" : "text-error"
                      }`}
                    >
                      {selectedStaff.available ? "Available" : "Unavailable"}
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center p-4 bg-surface rounded-xl border border-neutral-100 hover:shadow-sm transition-all duration-200">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                    <MapPin size={20} className="text-emerald-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-xs sm:text-sm font-medium text-neutral-500 mb-0.5">
                      Location
                    </p>
                    <p className="text-sm sm:text-base text-neutral-700 font-semibold">
                      {selectedStaff.location}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center p-4 bg-surface rounded-xl border border-neutral-100 hover:shadow-sm transition-all duration-200">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Mail size={20} className="text-blue-600" />
                  </div>
                  <div className="ml-4 flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-neutral-500 mb-0.5">
                      Email
                    </p>
                    <a
                      href={`mailto:${selectedStaff.email}`}
                      className="text-sm sm:text-base text-primary hover:text-primary-dark font-semibold underline break-all"
                    >
                      {selectedStaff.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Safe area for mobile */}
              <div className="h-8"></div>
            </div>
          </div>
        </div>
      )}
      {/* ===== Main Content Section END ===== */}
    </div>
  );
};

export default WorkforcePage;
