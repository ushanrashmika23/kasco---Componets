import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TimetablePage from "./pages/TimetablePage";
import WorkforcePage from "./pages/WorkforcePage";
import DeveloperPage from "./pages/DeveloperPage";
import { Footer } from "./components";
// import type { TimetableEvent } from "./data/mockEvents";


function App() {
  const [activePage, setActivePage] = useState<"timetable" | "workforce" | "developer">("timetable");
  const [sidebarMinimized, setSidebarMinimized] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen h-screen bg-background flex">
      {activePage !== "developer" && (
        <Sidebar
          activePage={activePage as "timetable" | "workforce"}
          setActivePage={(page) => setActivePage(page)}
          isMinimized={sidebarMinimized}
          setIsMinimized={setSidebarMinimized}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />
      )}

      {/* Mobile overlay */}
      {sidebarOpen && activePage !== "developer" && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main
        className={`flex-1 flex flex-col min-h-0 transition-all duration-300 ${
          activePage !== "developer" 
            ? (sidebarMinimized ? 'lg:ml-16' : 'lg:ml-64') + ' ml-0'
            : ''
        }`}
        style={{ height: '100vh', overflow: 'hidden' }}
      >
        <div className="flex-1 min-h-0">
          {activePage === "timetable" ? (
            <TimetablePage onMenuClick={() => setSidebarOpen(true)} events={[]} onEventClick={function (): void {
              throw new Error("Function not implemented.");
            } } />
          ) : activePage === "workforce" ? (
            <WorkforcePage onMenuClick={() => setSidebarOpen(true)} />
          ) : (
            <DeveloperPage onBack={() => setActivePage("timetable")} />
          )}
        </div>
        {activePage !== "developer" && (
          <Footer onDeveloperClick={() => setActivePage("developer")} />
        )}
      </main>
    </div>
  );
}

export default App;
