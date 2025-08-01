import React, { useState, useMemo } from "react";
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
import { staff } from "./../data/data";

interface StaffMember {
  name: string;
  occupation: string;
  location: string;
  email: string;
  available: boolean;
  department: string;
  faculty: string;
}

const mockStaff: StaffMember[] = staff;

interface WorkforceFilters {
  faculty?: string;
  department?: string;
  occupation?: string;
  available?: string;
}

interface WorkforcePageProps {
  onMenuClick: () => void;
}

const WorkforcePage: React.FC<WorkforcePageProps> = ({ onMenuClick }) => {
  const [showFilter, setShowFilter] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  // Filter state as object (like TimetablePage)
  const [filters, setFilters] = useState<WorkforceFilters>({});
  const [searchTerm, setSearchTerm] = useState("");

  // Filtering logic
  const filteredStaff = useMemo(() => {
    return mockStaff.filter((member) => {
      if (
        filters.faculty &&
        !member.faculty.toLowerCase().includes(filters.faculty.toLowerCase())
      )
        return false;
      if (
        filters.department &&
        !member.department.toLowerCase().includes(filters.department.toLowerCase())
      )
        return false;
      if (
        filters.occupation &&
        !member.occupation.toLowerCase().includes(filters.occupation.toLowerCase())
      )
        return false;
      if (
        filters.available &&
        String(member.available) !== filters.available
      )
        return false;
      if (
        searchTerm &&
        !(
          member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          member.occupation.toLowerCase().includes(searchTerm.toLowerCase()) ||
          member.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          member.email.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
        return false;
      return true;
    });
  }, [filters, searchTerm]);

  // Handler for filter apply
  const handleApplyFilter = (e: React.FormEvent) => {
    e.preventDefault();
    setShowFilter(false);
  };

  // Handler for filter field change
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handler for reset
  const handleResetFilter = () => {
    setFilters({});
  };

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

            {/* Desktop Search */}
            <div className="relative flex-1 mr-4 hidden lg:block">
              <Search
                size={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400"
              />
              <input
                type="text"
                className="w-full bg-neutral-100 border-none pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface transition-all"
                placeholder="Search"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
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

        {/* Mobile Search Box */}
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
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Second Row: Title and Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center sm:gap-4">
          <div className="flex items-center gap-2 justify-between">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-800">
              Workforce
            </h2>
            {/* Mobile: Filter icon button */}
            <button
              className="flex items-center justify-center p-2 rounded-lg transition-colors bg-neutral-100 text-neutral-700 hover:bg-neutral-200 sm:hidden ml-2"
              onClick={() => setShowFilter((p) => !p)}
              aria-label="Filter"
            >
              <Filter size={20} />
            </button>
          </div>
          {/* Desktop: Full Filter button */}
          <div className="hidden sm:flex flex-row items-center space-x-2 lg:space-x-3">
            <button
              className="flex items-center justify-center px-4 lg:px-6 py-2.5 sm:py-3 bg-neutral-600 text-white rounded-lg hover:bg-neutral-700 transition-colors text-sm lg:text-base"
              onClick={() => setShowFilter((p) => !p)}
            >
              <Filter className="mr-2" size={16} />
              <span>Filter</span>
            </button>
          </div>
        </div>
      </div>
      {/* ===== Header Section END ===== */}

      {/* ===== Filter Section START ===== */}
      {showFilter && (
        <form
          className="bg-white rounded-xl shadow-xl border border-neutral-200 p-4 sm:p-6 mb-6"
          onSubmit={handleApplyFilter}
        >
          {/* First row: text/select inputs */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-neutral-600 mb-1">
                Faculty
              </label>
              <input
                name="faculty"
                value={filters.faculty || ""}
                onChange={handleFilterChange}
                className="w-full border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Faculty"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-neutral-600 mb-1">
                Department
              </label>
              <input
                name="department"
                value={filters.department || ""}
                onChange={handleFilterChange}
                className="w-full border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Department"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-neutral-600 mb-1">
                Occupation
              </label>
              <input
                name="occupation"
                value={filters.occupation || ""}
                onChange={handleFilterChange}
                className="w-full border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Occupation"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-neutral-600 mb-1">
                Availability
              </label>
              <select
                name="available"
                value={filters.available || ""}
                onChange={handleFilterChange}
                className="w-full border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All</option>
                <option value="true">Available</option>
                <option value="false">Unavailable</option>
              </select>
            </div>
          </div>
          {/* Second row: action buttons */}
          <div className="flex flex-row justify-between gap-2 mt-4">
            <button
              type="button"
              className="bg-neutral-200 text-neutral-700 px-4 py-2 rounded-lg hover:bg-neutral-300 transition-colors"
              onClick={handleResetFilter}
            >
              Reset
            </button>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors"
              >
                Apply
              </button>
              <button
                type="button"
                className="bg-neutral-200 text-neutral-700 px-4 py-2 rounded-lg hover:bg-neutral-300 transition-colors"
                onClick={() => setShowFilter(false)}
              >
                Close
              </button>
            </div>
          </div>
        </form>
      )}
      {/* ===== Filter Section END ===== */}

      {/* ===== Main Content Section START ===== */}
      {/* Mobile Card View */}
      <div className="lg:hidden space-y-3">
        {filteredStaff.map((member, i) => (
          <div
            key={i}
            onClick={() => setSelectedStaff(member)}
            className="bg-white rounded-lg shadow-sm border border-neutral-200 p-4 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex items-center">
              {/* Availability indicator */}
              <div className="flex-shrink-0 mr-3">
                <span
                  className={`inline-block w-3 h-3 rounded-full ${member.available ? "bg-success" : "bg-error"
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
              {filteredStaff.map((member, i) => (
                <tr
                  className={`${member.available ? "bg-success-opacity" : "bg-error-opacity"
                    } border-b border-neutral-200 hover:bg-neutral-50 transition-colors cursor-pointer`}
                  key={i}
                  onClick={() => setSelectedStaff(member)}
                >
                  <td className="px-4 lg:px-6 py-4">
                    <span
                      className={`inline-block w-3 h-3 rounded-full ${member.available ? "bg-success" : "bg-error"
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
                    className={`flex-shrink-0 w-12 h-12 ${selectedStaff.available ? "bg-green-50" : "bg-red-50"
                      } rounded-xl flex items-center justify-center`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full ${selectedStaff.available ? "bg-success" : "bg-error"
                        }`}
                    />
                  </div>
                  <div className="ml-4">
                    <p className="text-xs sm:text-sm font-medium text-neutral-500 mb-0.5">
                      Status
                    </p>
                    <p
                      className={`text-sm sm:text-base font-semibold ${selectedStaff.available ? "text-success" : "text-error"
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
