import { useData } from "../../context/DataContext";
import { computeDaySchedule } from "../../lib/scheduler";
import { formatDuration, timeToMinutes } from "../../lib/time";

interface DayScheduleProps {
  date: string;
}

export function DaySchedule({ date }: DayScheduleProps) {
  const { tasks, events, dayStart, setDayStart, toggleTaskDone, deleteTask, deleteEvent } = useData();
  const dayTasks = tasks.filter((t) => t.date === date);
  const dayEvents = events.filter((e) => e.date === date);
  const schedule = computeDaySchedule(dayTasks, dayEvents, dayStart);

  const active = schedule.filter((s) => !s.done);
  const done = schedule.filter((s) => s.done);

  function remove(item: { kind: "task" | "event"; id: string; taskId?: string }) {
    if (item.kind === "event") deleteEvent(item.id);
    else deleteTask(item.taskId!);
  }

  return (
    <div className="day-schedule">
      <div className="day-schedule-header">
        <h3>Tagesplan</h3>
        <label className="day-start-input">
          Start
          <input type="time" value={dayStart} onChange={(e) => setDayStart(e.target.value)} />
        </label>
      </div>

      {active.length === 0 && (
        <p className="empty-hint">
          Noch keine Aufgaben oder Termine für diesen Tag. Füge unten welche hinzu.
        </p>
      )}

      <ol className="schedule-list">
        {active.map((item) => (
          <li key={item.id} className="schedule-item">
            <span className="schedule-item-dot" style={{ background: item.color }} />
            <span className="schedule-item-time">
              {item.start}–{item.end}
            </span>
            <span className="schedule-item-title">{item.title}</span>
            <span className="schedule-item-meta">
              {item.categoryLabel}
              {item.fixed ? " · fest" : ""} ·{" "}
              {formatDuration(timeToMinutes(item.end) - timeToMinutes(item.start))}
            </span>
            {item.kind === "task" && (
              <button
                className="btn-icon schedule-item-check"
                title="Erledigt"
                onClick={() => toggleTaskDone(item.taskId!)}
              >
                ✓
              </button>
            )}
            <button className="btn-icon schedule-item-delete" title="Löschen" onClick={() => remove(item)}>
              ✕
            </button>
          </li>
        ))}
      </ol>

      {done.length > 0 && (
        <div className="schedule-done">
          <h4>Erledigt</h4>
          <ul className="schedule-done-list">
            {done.map((item) => (
              <li key={item.id}>
                <span className="schedule-item-dot" style={{ background: item.color }} />
                <span className="schedule-item-title schedule-item-title-done">{item.title}</span>
                <button
                  className="btn-icon"
                  title="Wieder öffnen"
                  onClick={() => toggleTaskDone(item.taskId!)}
                >
                  ↺
                </button>
                <button className="btn-icon" title="Löschen" onClick={() => remove(item)}>
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
