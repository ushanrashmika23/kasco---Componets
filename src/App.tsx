import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TimetablePage from "./pages/TimetablePage";
import WorkforcePage from "./pages/WorkforcePage";

function App() {
  const [activePage, setActivePage] = useState<"timetable" | "workforce">(
    "timetable"
  );
  const [sidebarMinimized, setSidebarMinimized] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage}
        isMinimized={sidebarMinimized}
        setIsMinimized={setSidebarMinimized}
      />
      <div className={`transition-all duration-300 ${sidebarMinimized ? 'ml-16' : 'ml-64'}`}>
        {activePage === "timetable" ? <TimetablePage /> : <WorkforcePage />}
      </div>
    </div>
  );
}

export default App;
