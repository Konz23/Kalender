import { useData } from "../../context/DataContext";
import { getDayAgenda } from "../../lib/agenda";
import {
  addDays,
  dayOfMonth,
  daysInMonth,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  todayKey,
} from "../../lib/time";

const WEEKDAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

interface MonthViewProps {
  monthAnchor: string; // any date within the month
  onSelectDate: (date: string) => void;
}

export function MonthView({ monthAnchor, onSelectDate }: MonthViewProps) {
  const { events, tasks, dayStart } = useData();
  const firstOfMonth = startOfMonth(monthAnchor);
  const gridStart = startOfWeek(firstOfMonth);
  const totalDays = daysInMonth(monthAnchor);
  const lastOfMonth = addDays(firstOfMonth, totalDays - 1);
  const gridEndExclusive = addDays(startOfWeek(lastOfMonth), 7);

  const cells: string[] = [];
  let cursor = gridStart;
  while (cursor < gridEndExclusive) {
    cells.push(cursor);
    cursor = addDays(cursor, 1);
  }

  const today = todayKey();

  return (
    <div className="month-view">
      <div className="month-grid-header">
        {WEEKDAYS.map((w) => (
          <div key={w} className="month-grid-header-cell">
            {w}
          </div>
        ))}
      </div>
      <div className="month-grid">
        {cells.map((date) => {
          const agenda = getDayAgenda(date, events, tasks, dayStart);
          const inMonth = isSameMonth(date, monthAnchor);
          const isToday = date === today;
          return (
            <button
              key={date}
              className={`month-cell${inMonth ? "" : " month-cell-outside"}${
                isToday ? " month-cell-today" : ""
              }`}
              onClick={() => onSelectDate(date)}
            >
              <span className="month-cell-day">{dayOfMonth(date)}</span>
              <div className="month-cell-items">
                {agenda.slice(0, 3).map((item) => (
                  <span
                    key={item.id}
                    className="month-chip"
                    style={{ background: item.color }}
                    title={`${item.start}${item.end ? "–" + item.end : ""} ${item.title}`}
                  >
                    {item.start && <b>{item.start}</b>} {item.title}
                  </span>
                ))}
                {agenda.length > 3 && (
                  <span className="month-chip-more">+{agenda.length - 3} mehr</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
