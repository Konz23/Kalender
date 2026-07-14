import type { CalendarEvent, PlannerTask } from "../types";
import { CATEGORY_COLORS } from "../types";
import { computeDaySchedule } from "./scheduler";

export interface AgendaItem {
  id: string;
  title: string;
  start: string; // "HH:mm"
  end: string; // "HH:mm"
  color: string;
  kind: "event" | "task";
  done?: boolean;
}

export function getDayAgenda(
  date: string,
  events: CalendarEvent[],
  tasks: PlannerTask[],
  dayStart: string,
): AgendaItem[] {
  const dayEvents: AgendaItem[] = events
    .filter((e) => e.date === date)
    .map((e) => ({
      id: e.id,
      title: e.title,
      start: e.startTime,
      end: e.endTime,
      color: e.color || "#4f8cff",
      kind: "event" as const,
    }));

  const dayTasks = tasks.filter((t) => t.date === date);
  const schedule = computeDaySchedule(dayTasks, dayStart);
  const scheduledTasks: AgendaItem[] = schedule
    .filter((s) => s.end !== "")
    .map((s) => ({
      id: s.id,
      title: s.title,
      start: s.start,
      end: s.end,
      color: CATEGORY_COLORS[s.category],
      kind: "task" as const,
      done: s.done,
    }));

  return [...dayEvents, ...scheduledTasks].sort((a, b) => a.start.localeCompare(b.start));
}
