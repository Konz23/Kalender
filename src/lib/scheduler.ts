import type { CalendarEvent, PlannerTask, ScheduledItem, TaskCategory } from "../types";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "../types";
import { matchRank } from "./taskRules";
import { minutesToTime, timeToMinutes } from "./time";

function intervalsOverlap(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart < bEnd && bStart < aEnd;
}

function sortFlexible(tasks: PlannerTask[]): PlannerTask[] {
  // Kategorien werden in der Reihenfolge gruppiert, in der sie zuerst angelegt wurden,
  // damit thematisch zusammengehörige Aufgaben (z.B. Haushalt) hintereinander stehen.
  const categoryOrder: TaskCategory[] = [];
  for (const t of tasks) {
    if (!categoryOrder.includes(t.category)) categoryOrder.push(t.category);
  }

  return categoryOrder.flatMap((category) => {
    const group = tasks.filter((t) => t.category === category);
    return group.sort((a, b) => {
      const ra = matchRank(a.title, a.category) ?? Number.POSITIVE_INFINITY;
      const rb = matchRank(b.title, b.category) ?? Number.POSITIVE_INFINITY;
      if (ra !== rb) return ra - rb;
      if (a.priority !== b.priority) return a.priority - b.priority;
      if (a.durationMinutes !== b.durationMinutes) return a.durationMinutes - b.durationMinutes;
      return a.createdAt.localeCompare(b.createdAt);
    });
  });
}

interface FixedBlock {
  start: number;
  end: number;
  scheduled: ScheduledItem;
}

function fixedTaskBlock(task: PlannerTask): FixedBlock {
  const start = timeToMinutes(task.fixedStartTime!);
  const end = start + task.durationMinutes;
  return {
    start,
    end,
    scheduled: {
      id: task.id,
      title: task.title,
      start: minutesToTime(start),
      end: minutesToTime(end),
      color: CATEGORY_COLORS[task.category],
      categoryLabel: CATEGORY_LABELS[task.category],
      fixed: true,
      done: task.done,
      kind: "task",
      taskId: task.id,
    },
  };
}

function eventBlock(event: CalendarEvent): FixedBlock {
  return {
    start: timeToMinutes(event.startTime),
    end: timeToMinutes(event.endTime),
    scheduled: {
      id: event.id,
      title: event.title,
      start: event.startTime,
      end: event.endTime,
      color: event.color || "#4f8cff",
      categoryLabel: "Termin",
      fixed: true,
      done: false,
      kind: "event",
    },
  };
}

/**
 * Baut aus den Aufgaben und Terminen eines Tages einen konkreten Zeitplan:
 * - Kalendertermine und Aufgaben mit fester Uhrzeit werden als Fixpunkte eingesetzt.
 * - Alle anderen Aufgaben werden in effizienter Reihenfolge (siehe taskRules)
 *   lückenlos ab dem Tagesbeginn eingeplant, wobei Fixpunkte ausgespart werden.
 */
export function computeDaySchedule(
  tasks: PlannerTask[],
  events: CalendarEvent[],
  dayStart: string,
): ScheduledItem[] {
  const open = tasks.filter((t) => !t.done);
  const fixedTasks = open.filter((t) => t.fixedStartTime);
  const flexible = sortFlexible(open.filter((t) => !t.fixedStartTime));

  const fixedBlocks = [...fixedTasks.map(fixedTaskBlock), ...events.map(eventBlock)].sort(
    (a, b) => a.start - b.start,
  );

  const result: ScheduledItem[] = [];
  let cursor = timeToMinutes(dayStart);
  let fixedIdx = 0;

  const pushFixed = () => {
    const f = fixedBlocks[fixedIdx];
    result.push(f.scheduled);
    cursor = Math.max(cursor, f.end);
    fixedIdx++;
  };

  for (const task of flexible) {
    while (fixedIdx < fixedBlocks.length && fixedBlocks[fixedIdx].start <= cursor) {
      pushFixed();
    }
    let start = cursor;
    let end = start + task.durationMinutes;
    while (
      fixedIdx < fixedBlocks.length &&
      intervalsOverlap(start, end, fixedBlocks[fixedIdx].start, fixedBlocks[fixedIdx].end)
    ) {
      pushFixed();
      start = cursor;
      end = start + task.durationMinutes;
    }
    result.push({
      id: task.id,
      title: task.title,
      start: minutesToTime(start),
      end: minutesToTime(end),
      color: CATEGORY_COLORS[task.category],
      categoryLabel: CATEGORY_LABELS[task.category],
      fixed: false,
      done: task.done,
      kind: "task",
      taskId: task.id,
    });
    cursor = end;
  }

  while (fixedIdx < fixedBlocks.length) {
    pushFixed();
  }

  result.sort((a, b) => timeToMinutes(a.start) - timeToMinutes(b.start));

  // erledigte Aufgaben am Ende informativ anzeigen (ohne Zeitslot-Berechnung)
  const doneTasks = tasks.filter((t) => t.done);
  for (const t of doneTasks) {
    result.push({
      id: t.id,
      title: t.title,
      start: t.fixedStartTime ?? "",
      end: "",
      color: CATEGORY_COLORS[t.category],
      categoryLabel: CATEGORY_LABELS[t.category],
      fixed: Boolean(t.fixedStartTime),
      done: true,
      kind: "task",
      taskId: t.id,
    });
  }

  return result;
}
