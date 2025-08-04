import React, { useState, useMemo } from "react";
import {
  Filter,
} from "lucide-react";
import { staff } from "./../data/data";
import { PageHeader, Button, IconButton, BottomSheet, StaffCard, StaffRow, StaffDetails } from "../components";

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
      <PageHeader
        title="Workforce"
        onMenuClick={onMenuClick}
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search staff..."
        showMobileSearch={showMobileSearch}
        onToggleMobileSearch={() => setShowMobileSearch(!showMobileSearch)}
        rightActions={
          <>
            {/* Mobile: Icon button */}
            <IconButton
              icon={Filter}
              onClick={() => setShowFilter((p) => !p)}
              variant="neutral"
              className="sm:hidden"
              aria-label="Filter"
            />
            {/* Desktop: Full button */}
            <div className="hidden sm:flex">
              <Button
                icon={Filter}
                variant="neutral"
                onClick={() => setShowFilter((p) => !p)}
              >
                Filter
              </Button>
            </div>
          </>
        }
      />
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
          <StaffCard
            key={i}
            staff={member}
            onClick={setSelectedStaff}
          />
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-neutral-600 text-white text-left">
                <th className="px-4 lg:px-6 py-3 font-medium text-sm lg:text-base">
                  Status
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
                <StaffRow
                  key={i}
                  staff={member}
                  onClick={setSelectedStaff}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Staff Details Bottom Sheet Modal - Mobile Only */}
      {selectedStaff && (
        <div className="lg:hidden">
          <BottomSheet
            isOpen={!!selectedStaff}
            onClose={() => setSelectedStaff(null)}
          >
            <StaffDetails
              staff={selectedStaff}
              onClose={() => setSelectedStaff(null)}
            />
          </BottomSheet>
        </div>
      )}
      {/* ===== Main Content Section END ===== */}
    </div>
  );
};

export default WorkforcePage;
