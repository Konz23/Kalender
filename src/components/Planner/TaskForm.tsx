import { useState, type FormEvent } from "react";
import { useData } from "../../context/DataContext";
import { CATEGORY_LABELS, PRIORITY_LABELS, type Priority, type TaskCategory } from "../../types";

const CATEGORIES = Object.keys(CATEGORY_LABELS) as TaskCategory[];
const PRIORITIES = [1, 2, 3] as Priority[];
const DURATION_PRESETS = [10, 15, 30, 45, 60, 90, 120];

interface TaskFormProps {
  date: string;
}

export function TaskForm({ date }: TaskFormProps) {
  const { addTask } = useData();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<TaskCategory>("haushalt");
  const [duration, setDuration] = useState(30);
  const [priority, setPriority] = useState<Priority>(2);
  const [useFixedTime, setUseFixedTime] = useState(false);
  const [fixedTime, setFixedTime] = useState("09:00");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({
      title: title.trim(),
      date,
      durationMinutes: duration,
      category,
      priority,
      fixedStartTime: useFixedTime ? fixedTime : undefined,
    });
    setTitle("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-form-title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Aufgabe hinzufügen, z.B. Staubsaugen"
      />

      <div className="task-form-row">
        <label>
          Kategorie
          <select value={category} onChange={(e) => setCategory(e.target.value as TaskCategory)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
        </label>

        <label>
          Dauer
          <select value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
            {DURATION_PRESETS.map((m) => (
              <option key={m} value={m}>
                {m} Min
              </option>
            ))}
          </select>
        </label>

        <label>
          Priorität
          <select value={priority} onChange={(e) => setPriority(Number(e.target.value) as Priority)}>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {PRIORITY_LABELS[p]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="task-form-row task-form-row-fixed">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={useFixedTime}
            onChange={(e) => setUseFixedTime(e.target.checked)}
          />
          Feste Uhrzeit
        </label>
        {useFixedTime && (
          <input type="time" value={fixedTime} onChange={(e) => setFixedTime(e.target.value)} />
        )}
        <button type="submit" className="btn-primary task-form-submit">
          Hinzufügen
        </button>
      </div>
    </form>
  );
}
