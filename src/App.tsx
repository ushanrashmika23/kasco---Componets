import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TimetablePage from "./pages/TimetablePage";
import WorkforcePage from "./pages/WorkforcePage";

function App() {
  const [activePage, setActivePage] = useState<"timetable" | "workforce">(
    "timetable"
  );
  const [sidebarMinimized, setSidebarMinimized] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage}
        isMinimized={sidebarMinimized}
        setIsMinimized={setSidebarMinimized}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      <div className={`transition-all duration-300 ${
        sidebarMinimized 
          ? 'lg:ml-16' 
          : 'lg:ml-64'
      } ml-0`}>
        {activePage === "timetable" ? (
          <TimetablePage 
            onMenuClick={() => setSidebarOpen(true)}
          />
        ) : (
          <WorkforcePage 
            onMenuClick={() => setSidebarOpen(true)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
