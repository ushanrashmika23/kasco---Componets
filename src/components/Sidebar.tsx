import React from "react";
import {
  Calendar,
  Users,
  Menu,
} from "lucide-react";
import { SidebarBrand, SidebarItem } from './index';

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
      className={`flex flex-col z-100 ${isMinimized ? "w-16" : "w-64"
        } bg-surface h-screen py-6 fixed left-0 top-0 overflow-hidden border-r border-neutral-200 shadow-sm transition-all duration-500 ease-in-out z-50 ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
    >
      <SidebarBrand isMinimized={isMinimized} />

      <nav className="flex-1">
        <ul className={`space-y-2 transition-all duration-500 ease-in-out ${isMinimized ? "px-2" : "px-4"}`}>
          <SidebarItem
            icon={Calendar}
            label="Timetable"
            isActive={activePage === "timetable"}
            isMinimized={isMinimized}
            onClick={() => setActivePage("timetable")}
          />
          <SidebarItem
            icon={Users}
            label="Workforce"
            isActive={activePage === "workforce"}
            isMinimized={isMinimized}
            onClick={() => setActivePage("workforce")}
          />
        </ul>
      </nav>
      <div className={`mt-auto transition-all duration-500 ease-in-out ${isMinimized ? "px-2" : "px-4"}`}>
        <button
          className={`flex items-center w-full transition-all duration-500 ease-in-out ${
            isMinimized ? "px-2 py-3 justify-center" : "px-4 py-3"
          } text-left rounded-lg cursor-pointer border border-transparent hover:bg-primary/10 hover:border-primary/20 text-neutral-700 hover:text-primary`}
          onClick={() => setIsMinimized(!isMinimized)}
          title={isMinimized ? "Mini bar" : ""}
        >
          <Menu className={`transition-all duration-500 ease-in-out ${isMinimized ? "" : "mr-3"}`} size={20} />
          <span 
            className={`transition-all duration-500 ease-in-out ${
              isMinimized 
                ? "opacity-0 scale-95 w-0 overflow-hidden" 
                : "opacity-100 scale-100 w-auto"
            }`}
          >
            Mini bar
          </span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
