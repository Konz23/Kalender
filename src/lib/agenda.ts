import type { CalendarEvent } from "../types";

export interface AgendaItem {
  id: string;
  title: string;
  start: string; // "HH:mm"
  end: string; // "HH:mm"
  color: string;
}

/** Termine eines Tages für die Kalenderansichten (ohne Planer-Aufgaben). */
export function getDayEvents(date: string, events: CalendarEvent[]): AgendaItem[] {
  return events
    .filter((e) => e.date === date)
    .map((e) => ({
      id: e.id,
      title: e.title,
      start: e.startTime,
      end: e.endTime,
      color: e.color || "#4f8cff",
    }))
    .sort((a, b) => a.start.localeCompare(b.start));
}
