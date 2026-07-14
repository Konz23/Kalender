import { useState } from "react";
import { addDays, formatDateLong, todayKey } from "../../lib/time";
import { TaskForm } from "./TaskForm";
import { DaySchedule } from "./DaySchedule";

export function PlannerPage() {
  const [date, setDate] = useState(todayKey());

  return (
    <div className="planner-page">
      <div className="calendar-toolbar">
        <div className="calendar-toolbar-nav">
          <button className="btn-secondary" onClick={() => setDate(todayKey())}>
            Heute
          </button>
          <button className="btn-icon" onClick={() => setDate(addDays(date, -1))} aria-label="Vorheriger Tag">
            ‹
          </button>
          <button className="btn-icon" onClick={() => setDate(addDays(date, 1))} aria-label="Nächster Tag">
            ›
          </button>
          <h2 className="calendar-title">{formatDateLong(date)}</h2>
        </div>
      </div>

      <div className="planner-content">
        <TaskForm date={date} />
        <DaySchedule date={date} />
      </div>
    </div>
  );
}
