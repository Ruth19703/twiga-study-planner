
import { useContext, useState } from "react";
import { Provider } from "react-redux";

import { AppProvider, AppContext } from "./context/AppContext";
import { store } from "./app/store";
import useThemeEffect from "./features/ui/useThemeEffect";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Subjects from "./pages/Subjects";
import Statistics from "./pages/Statistics";
import Login from "./pages/Login";

function AppContent() {
  const { state, dispatch } = useContext(AppContext);
  const theme = useThemeEffect();

  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    setActivePage("dashboard");
  };

  const handleNavigation = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  if (!state.user) {
    return <Login />;
  }

  const pageTitles = {
    dashboard: "Dashboard",
    tasks: "My Tasks",
    subjects: "My Subjects",
    statistics: "Study Statistics",
  };

  const renderPage = () => {
    switch (activePage) {
      case "tasks":
        return <Tasks />;

      case "subjects":
        return <Subjects />;

      case "statistics":
        return <Statistics />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div
      className={`min-h-screen ${
        theme === "dark"
          ? "bg-[#17251F] text-[#F3EBDD]"
          : "bg-[#F3EBDD] text-[#493D2D]"
      }`}
    >
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigation}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-64">
        <Header
          title={pageTitles[activePage]}
          onMenuClick={() => setSidebarOpen(true)}
          onSearch={setSearch}
          onLogout={handleLogout}
        />

        <main className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </Provider>
  );
}

export default App;
