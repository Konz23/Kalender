import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { CalendarEvent, PlannerTask } from "../types";
import { createId, useLocalStorage } from "../lib/storage";

interface DataContextValue {
  events: CalendarEvent[];
  tasks: PlannerTask[];
  dayStart: string;
  setDayStart: (value: string) => void;
  addEvent: (event: Omit<CalendarEvent, "id">) => void;
  updateEvent: (id: string, patch: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;
  addTask: (task: Omit<PlannerTask, "id" | "createdAt" | "done">) => void;
  updateTask: (id: string, patch: Partial<PlannerTask>) => void;
  deleteTask: (id: string) => void;
  toggleTaskDone: (id: string) => void;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useLocalStorage<CalendarEvent[]>("kalender.events", []);
  const [tasks, setTasks] = useLocalStorage<PlannerTask[]>("kalender.tasks", []);
  const [dayStart, setDayStart] = useLocalStorage<string>("kalender.dayStart", "08:00");

  const value = useMemo<DataContextValue>(
    () => ({
      events,
      tasks,
      dayStart,
      setDayStart,
      addEvent: (event) => {
        setEvents((prev) => [...prev, { ...event, id: createId() }]);
      },
      updateEvent: (id, patch) => {
        setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));
      },
      deleteEvent: (id) => {
        setEvents((prev) => prev.filter((e) => e.id !== id));
      },
      addTask: (task) => {
        setTasks((prev) => [
          ...prev,
          { ...task, id: createId(), createdAt: new Date().toISOString(), done: false },
        ]);
      },
      updateTask: (id, patch) => {
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
      },
      deleteTask: (id) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
      },
      toggleTaskDone: (id) => {
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
      },
    }),
    [events, tasks, dayStart, setEvents, setTasks, setDayStart],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData muss innerhalb von DataProvider verwendet werden");
  return ctx;
}
