import { useState } from "react";
import type { CalendarView } from "../../types";
import { addDays, formatDateLong, monthLabel, startOfWeek, todayKey } from "../../lib/time";
import { MonthView } from "./MonthView";
import { HourGrid } from "./HourGrid";
import { EventModal } from "./EventModal";

export function CalendarPage() {
  const [view, setView] = useState<CalendarView>("month");
  const [anchor, setAnchor] = useState<string>(todayKey());
  const [showEventModal, setShowEventModal] = useState(false);

  function goToday() {
    setAnchor(todayKey());
  }

  function step(delta: number) {
    if (view === "month") {
      const [y, m] = anchor.split("-").map(Number);
      const d = new Date(y, m - 1 + delta, 1);
      setAnchor(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`);
    } else if (view === "week") {
      setAnchor(addDays(anchor, delta * 7));
    } else {
      setAnchor(addDays(anchor, delta));
    }
  }

  function selectDate(date: string) {
    setAnchor(date);
    setView("day");
  }

  const weekDates = Array.from({ length: 7 }, (_, i) => addDays(startOfWeek(anchor), i));

  let title = "";
  if (view === "month") {
    title = `${monthLabel(anchor)} ${anchor.slice(0, 4)}`;
  } else if (view === "week") {
    title = `${formatDateLong(weekDates[0])} – ${formatDateLong(weekDates[6])}`;
  } else {
    title = formatDateLong(anchor);
  }

  return (
    <div className="calendar-page">
      <div className="calendar-toolbar">
        <div className="calendar-toolbar-nav">
          <button className="btn-secondary" onClick={goToday}>
            Heute
          </button>
          <button className="btn-icon" onClick={() => step(-1)} aria-label="Zurück">
            ‹
          </button>
          <button className="btn-icon" onClick={() => step(1)} aria-label="Weiter">
            ›
          </button>
          <h2 className="calendar-title">{title}</h2>
        </div>
        <div className="calendar-toolbar-actions">
          <div className="view-switch">
            {(["month", "week", "day"] as CalendarView[]).map((v) => (
              <button
                key={v}
                className={`view-switch-btn${view === v ? " view-switch-btn-active" : ""}`}
                onClick={() => setView(v)}
              >
                {v === "month" ? "Monat" : v === "week" ? "Woche" : "Tag"}
              </button>
            ))}
          </div>
          <button className="btn-primary" onClick={() => setShowEventModal(true)}>
            + Termin
          </button>
        </div>
      </div>

      {view === "month" && <MonthView monthAnchor={anchor} onSelectDate={selectDate} />}
      {view === "week" && <HourGrid dates={weekDates} onSelectDate={selectDate} />}
      {view === "day" && <HourGrid dates={[anchor]} />}

      {showEventModal && <EventModal date={anchor} onClose={() => setShowEventModal(false)} />}
    </div>
  );
}
