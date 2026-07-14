export type TaskCategory =
  | "haushalt"
  | "kueche"
  | "arbeit"
  | "sport"
  | "erledigungen"
  | "sonstiges";

export const CATEGORY_LABELS: Record<TaskCategory, string> = {
  haushalt: "Haushalt",
  kueche: "Küche",
  arbeit: "Arbeit",
  sport: "Sport",
  erledigungen: "Erledigungen",
  sonstiges: "Sonstiges",
};

export const CATEGORY_COLORS: Record<TaskCategory, string> = {
  haushalt: "#4f8cff",
  kueche: "#ff9f43",
  arbeit: "#a55eea",
  sport: "#26de81",
  erledigungen: "#fc5c65",
  sonstiges: "#8395a7",
};

export type Priority = 1 | 2 | 3;

export const PRIORITY_LABELS: Record<Priority, string> = {
  1: "Hoch",
  2: "Mittel",
  3: "Niedrig",
};

export interface PlannerTask {
  id: string;
  title: string;
  date: string; // yyyy-MM-dd
  durationMinutes: number;
  category: TaskCategory;
  priority: Priority;
  fixedStartTime?: string; // "HH:mm", if set the task is pinned to this time
  done: boolean;
  notes?: string;
  createdAt: string; // ISO timestamp, used to keep stable/insertion ordering
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // yyyy-MM-dd
  startTime: string; // "HH:mm"
  endTime: string; // "HH:mm"
  color?: string;
  notes?: string;
}

export interface ScheduledItem {
  id: string;
  title: string;
  start: string; // "HH:mm"
  end: string; // "HH:mm"
  color: string;
  categoryLabel: string;
  fixed: boolean;
  done: boolean;
  kind: "task" | "event";
  taskId?: string;
}

export type CalendarView = "month" | "week" | "day";
