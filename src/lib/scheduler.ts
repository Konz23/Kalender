import type { PlannerTask, ScheduledItem, TaskCategory } from "../types";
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

/**
 * Baut aus allen Aufgaben eines Tages einen konkreten Zeitplan:
 * - Aufgaben mit fester Uhrzeit werden als Fixpunkte eingesetzt.
 * - Alle anderen Aufgaben werden in effizienter Reihenfolge (siehe taskRules)
 *   lückenlos ab dem Tagesbeginn eingeplant, wobei Fixtermine ausgespart werden.
 */
export function computeDaySchedule(tasks: PlannerTask[], dayStart: string): ScheduledItem[] {
  const open = tasks.filter((t) => !t.done);
  const fixed = open
    .filter((t) => t.fixedStartTime)
    .sort((a, b) => timeToMinutes(a.fixedStartTime!) - timeToMinutes(b.fixedStartTime!));
  const flexible = sortFlexible(open.filter((t) => !t.fixedStartTime));

  const fixedIntervals = fixed.map((t) => {
    const start = timeToMinutes(t.fixedStartTime!);
    return { start, end: start + t.durationMinutes, task: t };
  });

  const result: ScheduledItem[] = [];
  let cursor = timeToMinutes(dayStart);
  let fixedIdx = 0;

  const pushFixed = () => {
    const f = fixedIntervals[fixedIdx];
    result.push({
      id: f.task.id,
      title: f.task.title,
      start: minutesToTime(f.start),
      end: minutesToTime(f.end),
      category: f.task.category,
      fixed: true,
      done: f.task.done,
      taskId: f.task.id,
    });
    cursor = Math.max(cursor, f.end);
    fixedIdx++;
  };

  for (const task of flexible) {
    while (fixedIdx < fixedIntervals.length && fixedIntervals[fixedIdx].start <= cursor) {
      pushFixed();
    }
    let start = cursor;
    let end = start + task.durationMinutes;
    while (
      fixedIdx < fixedIntervals.length &&
      intervalsOverlap(start, end, fixedIntervals[fixedIdx].start, fixedIntervals[fixedIdx].end)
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
      category: task.category,
      fixed: false,
      done: task.done,
      taskId: task.id,
    });
    cursor = end;
  }

  while (fixedIdx < fixedIntervals.length) {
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
      category: t.category,
      fixed: Boolean(t.fixedStartTime),
      done: true,
      taskId: t.id,
    });
  }

  return result;
}
