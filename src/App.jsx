import { useState } from "react";
import Sidebar from "./components/common/Sidebar";
import Navbar from "./components/common/Navbar";
import { AuthProvider } from "./auth/AuthContext";
import AppRoutes from "./routes/appRoutes";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <AuthProvider>
      <div className={darkMode ? 'dark' : ''}>
        <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 overflow-hidden">
          {/* Navbar at top */}
          <Navbar
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          {/* Content area */}
          <div className="flex flex-1 overflow-hidden">
            {/* Sticky sidebar below navbar */}
            {sidebarOpen && (
              <div className="h-full overflow-y-auto">
                <Sidebar darkMode={darkMode} />
              </div>
            )}

            {/* Main content scrolls independently */}
            <main className="flex-1 overflow-y-auto p-6">
              <AppRoutes />
            </main>
          </div>
        </div>
      </div>
    </AuthProvider>
  );
}

export default App;
