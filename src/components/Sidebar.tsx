import React from "react";
import {
  Calendar,
  Users,
  Menu,
  // HelpCircle,
  // Settings,
  // LogOut,
} from "lucide-react";

interface SidebarProps {
  activePage: "timetable" | "workforce";
  setActivePage: (page: "timetable" | "workforce") => void;
  isMinimized: boolean;
  setIsMinimized: (minimized: boolean) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  setActivePage,
  isMinimized,
  setIsMinimized,
  isOpen,
}) => {
  return (
    <aside
      className={`flex flex-col ${
        isMinimized ? "w-16" : "w-64"
      } bg-surface h-screen py-6 fixed left-0 top-0 overflow-hidden border-r border-neutral-200 shadow-sm transition-all duration-300 z-50 ${
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
    >
      <div
        className={`flex items-center ${
          isMinimized ? "px-2 justify-center" : "px-6"
        } mb-10`}
      >
        {!isMinimized && (
          <img src="./kdu.png" alt="Kasco Logo" className="h-10 mr-4" />
        )}
        {!isMinimized && (
          <span className="font-bold text-3xl text-neutral-800">Kasco</span>
        )}
        {isMinimized && (
          <img src="./kdu.png" alt="Kasco Logo" className="h-8" />
        )}
      </div>
      <nav className="flex-1">
        <ul className={`space-y-2 ${isMinimized ? "px-2" : "px-4"}`}>
          <li>
            <button
              className={`flex items-center w-full ${
                isMinimized ? "px-2 py-3 justify-center" : "px-4 py-3"
              } text-left rounded-lg cursor-pointer border border-transparent transition-colors duration-150 ${
                activePage === "timetable"
                  ? "bg-primary text-white shadow-sm"
                  : "hover:bg-primary/10 hover:border-primary/20 text-neutral-700 hover:text-primary"
              }`}
              onClick={() => setActivePage("timetable")}
              title={isMinimized ? "Timetable" : ""}
            >
              <Calendar className={isMinimized ? "" : "mr-3"} size={20} />
              {!isMinimized && "Timetable"}
            </button>
          </li>
          <li>
            <button
              className={`flex items-center w-full ${
                isMinimized ? "px-2 py-3 justify-center" : "px-4 py-3"
              } text-left rounded-lg cursor-pointer border border-transparent transition-colors duration-150 ${
                activePage === "workforce"
                  ? "bg-primary text-white shadow-sm"
                  : "hover:bg-primary/10 hover:border-primary/20 text-neutral-700 hover:text-primary"
              }`}
              onClick={() => setActivePage("workforce")}
              title={isMinimized ? "Workforce" : ""}
            >
              <Users className={isMinimized ? "" : "mr-3"} size={20} />
              {!isMinimized && "Workforce"}
            </button>
          </li>
        </ul>
      </nav>
      <div className={`mt-auto ${isMinimized ? "px-2" : "px-4"} space-y-2`}>
        <button
          className={`flex items-center w-full ${
            isMinimized ? "px-2 py-3 justify-center" : "px-4 py-3"
          } text-left rounded-lg text-neutral-600 hover:text-primary hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-colors duration-150 cursor-pointer`}
          onClick={() => setIsMinimized(!isMinimized)}
          title={isMinimized ? "Expand sidebar" : "Minimize sidebar"}
        >
          <Menu className={isMinimized ? "" : "mr-3"} size={20} />
          {!isMinimized && "Mini bar"}
        </button>
        {/* <button
          className={`flex items-center w-full ${
            isMinimized ? "px-2 py-3 justify-center" : "px-4 py-3"
          } text-left rounded-lg text-neutral-600 hover:text-primary hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-colors duration-150 cursor-pointer`}
          title={isMinimized ? "Help center" : ""}
        >
          <HelpCircle className={isMinimized ? "" : "mr-3"} size={20} />
          {!isMinimized && "Help center"}
        </button>
        <button
          className={`flex items-center w-full ${
            isMinimized ? "px-2 py-3 justify-center" : "px-4 py-3"
          } text-left rounded-lg text-neutral-600 hover:text-primary hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-colors duration-150 cursor-pointer`}
          title={isMinimized ? "Settings" : ""}
        >
          <Settings className={isMinimized ? "" : "mr-3"} size={20} />
          {!isMinimized && "Settings"}
        </button>
        <button
          className={`flex items-center w-full ${
            isMinimized ? "px-2 py-3 justify-center" : "px-4 py-3"
          } text-left rounded-lg text-error hover:text-error hover:bg-error/10 border border-transparent hover:border-error/20 transition-colors duration-150 mt-4 cursor-pointer`}
          title={isMinimized ? "Sign out" : ""}
        >
          <LogOut className={isMinimized ? "" : "mr-3"} size={20} />
          {!isMinimized && "Sign out"}
        </button> */}
      </div>
    </aside>
  );
};

export default Sidebar;
