import { useData } from "../../context/DataContext";
import { getDayAgenda } from "../../lib/agenda";
import { dayOfMonth, timeToMinutes, todayKey, weekdayLabel } from "../../lib/time";

const HOUR_START = 6;
const HOUR_END = 22;
const HOUR_HEIGHT = 48; // px per hour

interface HourGridProps {
  dates: string[];
  onSelectDate?: (date: string) => void;
}

export function HourGrid({ dates, onSelectDate }: HourGridProps) {
  const { events, tasks, dayStart } = useData();
  const hours = Array.from({ length: HOUR_END - HOUR_START + 1 }, (_, i) => i + HOUR_START);
  const today = todayKey();
  const bodyHeight = HOUR_HEIGHT * hours.length;

  return (
    <div className="hour-grid">
      <div className="hour-grid-header-row">
        <div className="hour-grid-corner" />
        {dates.map((date) => (
          <button
            key={date}
            className={`hour-grid-day-header${date === today ? " hour-grid-day-header-today" : ""}`}
            onClick={() => onSelectDate?.(date)}
          >
            <span>{weekdayLabel(date)}</span>
            <span className="hour-grid-day-number">{dayOfMonth(date)}</span>
          </button>
        ))}
      </div>
      <div className="hour-grid-body">
        <div className="hour-grid-labels-col" style={{ height: bodyHeight }}>
          {hours.map((h) => (
            <div key={h} className="hour-grid-label" style={{ height: HOUR_HEIGHT }}>
              {String(h).padStart(2, "0")}:00
            </div>
          ))}
        </div>
        <div className="hour-grid-days-row">
          {dates.map((date) => {
            const agenda = getDayAgenda(date, events, tasks, dayStart);
            return (
              <div key={date} className="hour-grid-day-column" style={{ height: bodyHeight }}>
                {hours.map((h) => (
                  <div
                    key={h}
                    className="hour-grid-row-line"
                    style={{ top: (h - HOUR_START) * HOUR_HEIGHT }}
                  />
                ))}
                {agenda.map((item) => {
                  const startMin = timeToMinutes(item.start) - HOUR_START * 60;
                  const endMin = item.end
                    ? timeToMinutes(item.end) - HOUR_START * 60
                    : startMin + 30;
                  const top = (startMin / 60) * HOUR_HEIGHT;
                  const height = Math.max(18, ((endMin - startMin) / 60) * HOUR_HEIGHT);
                  return (
                    <div
                      key={item.id}
                      className={`hour-grid-block${item.done ? " hour-grid-block-done" : ""}`}
                      style={{ top, height, background: item.color }}
                      title={`${item.start}–${item.end} ${item.title}`}
                    >
                      <span className="hour-grid-block-time">{item.start}</span>
                      <span className="hour-grid-block-title">{item.title}</span>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
