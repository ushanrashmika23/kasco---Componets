import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TimetablePage from "./pages/TimetablePage";
import WorkforcePage from "./pages/WorkforcePage";
// import type { TimetableEvent } from "./data/mockEvents";


function App() {
  const [activePage, setActivePage] = useState<"timetable" | "workforce">("timetable");
  const [sidebarMinimized, setSidebarMinimized] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen h-screen bg-background flex">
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

      <main
        className={`flex-1 flex flex-col min-h-0 transition-all duration-300 ${sidebarMinimized ? 'lg:ml-16' : 'lg:ml-64'} ml-0`}
        style={{ height: '100vh', overflow: 'hidden' }}
      >
        <div className="flex-1 min-h-0">
          {activePage === "timetable" ? (
            <TimetablePage onMenuClick={() => setSidebarOpen(true)} events={[]} onEventClick={function (): void {
              throw new Error("Function not implemented.");
            } } />
          ) : (
            <WorkforcePage onMenuClick={() => setSidebarOpen(true)} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
