import { useData } from "../../context/DataContext";
import { computeDaySchedule } from "../../lib/scheduler";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "../../types";
import { formatDuration, timeToMinutes } from "../../lib/time";

interface DayScheduleProps {
  date: string;
}

export function DaySchedule({ date }: DayScheduleProps) {
  const { tasks, dayStart, setDayStart, toggleTaskDone, deleteTask } = useData();
  const dayTasks = tasks.filter((t) => t.date === date);
  const schedule = computeDaySchedule(dayTasks, dayStart);

  const active = schedule.filter((s) => !s.done);
  const done = schedule.filter((s) => s.done);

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
        <p className="empty-hint">Noch keine Aufgaben für diesen Tag. Füge unten welche hinzu.</p>
      )}

      <ol className="schedule-list">
        {active.map((item) => (
          <li key={item.id} className="schedule-item">
            <span className="schedule-item-dot" style={{ background: CATEGORY_COLORS[item.category] }} />
            <span className="schedule-item-time">
              {item.start}–{item.end}
            </span>
            <span className="schedule-item-title">{item.title}</span>
            <span className="schedule-item-meta">
              {CATEGORY_LABELS[item.category]}
              {item.fixed ? " · fest" : ""} ·{" "}
              {formatDuration(timeToMinutes(item.end) - timeToMinutes(item.start))}
            </span>
            <button
              className="btn-icon schedule-item-check"
              title="Erledigt"
              onClick={() => toggleTaskDone(item.taskId)}
            >
              ✓
            </button>
            <button
              className="btn-icon schedule-item-delete"
              title="Löschen"
              onClick={() => deleteTask(item.taskId)}
            >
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
                <span
                  className="schedule-item-dot"
                  style={{ background: CATEGORY_COLORS[item.category] }}
                />
                <span className="schedule-item-title schedule-item-title-done">{item.title}</span>
                <button className="btn-icon" title="Wieder öffnen" onClick={() => toggleTaskDone(item.taskId)}>
                  ↺
                </button>
                <button className="btn-icon" title="Löschen" onClick={() => deleteTask(item.taskId)}>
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
