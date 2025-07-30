import React, { useState } from "react";
import { Search, Filter, Bell } from "lucide-react";

const mockStaff = Array(6).fill({
  name: "Dr. Pradeep Kalansooriya",
  occupation: "Senior Lecturer Grade I",
  location: "Dean Office, FOC (FOM 1st Floor)",
  email: "pradeepkalansooriya@kdu.ac.lk",
  available: true,
});

const WorkforcePage: React.FC = () => {
  const [showFilter, setShowFilter] = useState(false);

  return (
    <div className="w-full h-full p-6">
      {/* ===== Header Section START ===== */}
      <div className="mb-6">
        {/* First Row: Search Box and Notification Icon */}
        <div className="flex justify-between items-center mb-4">
          <div className="relative">
            <Search
              size={20}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400"
            />
            <input
              type="text"
              className="bg-neutral-100 border-none pl-10 pr-4 py-3 rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface transition-all"
              placeholder="Search"
            />
          </div>
          <button className="text-neutral-400 hover:text-primary transition-colors">
            <Bell size={24} />
          </button>
        </div>
        
        {/* Second Row: Title and Buttons */}
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-neutral-800">Workforce</h2>
          <div className="flex items-center space-x-3">
            <button
              className="flex items-center px-6 py-3 bg-neutral-600 text-white rounded-lg hover:bg-neutral-700 transition-colors"
              onClick={() => setShowFilter((p) => !p)}
            >
              <Filter className="mr-2" size={16} />
              Filter
            </button>
          </div>
        </div>
      </div>
      {/* ===== Header Section END ===== */}

      {/* ===== Filter Section START ===== */}
      {showFilter && (
        <div className="bg-neutral-100 p-6 rounded-xl mb-6 shadow-sm">
          <div className="flex flex-wrap gap-6 mb-4">
            <div>
              <label className="block mb-2 font-medium text-neutral-700">Faculty</label>
              <input
                className="px-3 py-2 rounded-lg border border-neutral-300 bg-surface focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                value="Faculty of computing"
                readOnly
              />
            </div>
            <div>
              <label className="block mb-2 font-medium text-neutral-700">Department</label>
              <input
                className="px-3 py-2 rounded-lg border border-neutral-300 bg-surface focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                value="Computer Science"
                readOnly
              />
            </div>
            <div>
              <label className="block mb-2 font-medium text-neutral-700">Occupation</label>
              <input
                className="px-3 py-2 rounded-lg border border-neutral-300 bg-surface focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                value="Senior lecturer"
                readOnly
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button className="bg-neutral-600 text-white px-8 py-3 rounded-lg hover:bg-neutral-700 transition-colors">
              Apply
            </button>
          </div>
        </div>
      )}
      {/* ===== Filter Section END ===== */}

      {/* ===== Main Content Section START ===== */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-neutral-600 text-white text-left">
              <th className="px-6 py-3 font-medium"> </th>
              <th className="px-6 py-3 font-medium">Name</th>
              <th className="px-6 py-3 font-medium">Occupation</th>
              <th className="px-6 py-3 font-medium">Location</th>
              <th className="px-6 py-3 font-medium">Email</th>
            </tr>
          </thead>
          <tbody>
            {mockStaff.map((member, i) => (
              <tr className="border-b border-neutral-200 hover:bg-neutral-50 transition-colors" key={i}>
                <td className="px-6 py-4">
                  <span className="inline-block w-3 h-3 rounded-full bg-success mr-2" />
                  <span className="text-neutral-600">Available</span>
                </td>
                <td className="px-6 py-4 text-neutral-800 font-medium">{member.name}</td>
                <td className="px-6 py-4 text-neutral-600">{member.occupation}</td>
                <td className="px-6 py-4 text-neutral-600">{member.location}</td>
                <td className="px-6 py-4">
                  <a href={`mailto:${member.email}`} className="text-primary hover:text-primary-dark underline transition-colors">
                    {member.email}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* ===== Main Content Section END ===== */}
    </div>
  );
};

export default WorkforcePage;