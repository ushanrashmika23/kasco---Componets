import React, { useState } from "react";
import { Search, Filter, Bell } from "lucide-react";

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
              <label className="block mb-2 font-medium text-neutral-700">
                Faculty
              </label>
              <input
                className="px-3 py-2 rounded-lg border border-neutral-300 bg-surface focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                value="Faculty of computing"
                readOnly
              />
            </div>
            <div>
              <label className="block mb-2 font-medium text-neutral-700">
                Department
              </label>
              <input
                className="px-3 py-2 rounded-lg border border-neutral-300 bg-surface focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                value="Computer Science"
                readOnly
              />
            </div>
            <div>
              <label className="block mb-2 font-medium text-neutral-700">
                Occupation
              </label>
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
              <tr
                className={`${
                  member.available ? "bg-success-opacity" : "bg-error-opacity"
                } border-b border-neutral-200 hover:bg-neutral-50 transition-colors cursor-pointer`}
                key={i}
              >
                <td className="px-6 py-4">
                  <span
                    className={`inline-block w-3 h-3 rounded-full ${
                      member.available ? "bg-success" : "bg-error"
                    } mr-2`}
                  />
                  <span className="text-neutral-600">
                    {member.available ? "Available" : "Unavailable"}
                  </span>
                </td>
                <td className="px-6 py-4 text-neutral-800 font-medium">
                  {member.name}
                </td>
                <td className="px-6 py-4 text-neutral-600">
                  {member.occupation}
                </td>
                <td className="px-6 py-4 text-neutral-600">
                  {member.location}
                </td>
                <td className="px-6 py-4">
                  <a
                    href={`mailto:${member.email}`}
                    className="text-primary hover:text-primary-dark underline transition-colors"
                  >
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
