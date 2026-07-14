import { useState } from "react";
import { DataProvider } from "./context/DataContext";
import { CalendarPage } from "./components/Calendar/CalendarPage";
import { PlannerPage } from "./components/Planner/PlannerPage";
import "./App.css";

type Tab = "calendar" | "planner";

function App() {
  const [tab, setTab] = useState<Tab>("calendar");

  return (
    <DataProvider>
      <div className="app">
        <header className="app-header">
          <h1 className="app-logo">📅 Kalender</h1>
          <nav className="app-nav">
            <button
              className={`app-nav-btn${tab === "calendar" ? " app-nav-btn-active" : ""}`}
              onClick={() => setTab("calendar")}
            >
              Kalender
            </button>
            <button
              className={`app-nav-btn${tab === "planner" ? " app-nav-btn-active" : ""}`}
              onClick={() => setTab("planner")}
            >
              Planer
            </button>
          </nav>
        </header>
        <main className="app-main">{tab === "calendar" ? <CalendarPage /> : <PlannerPage />}</main>
      </div>
    </DataProvider>
  );
}

export default App;
