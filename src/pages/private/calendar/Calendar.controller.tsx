import { useMemo, useState } from "react";

export type TCalendarRange = "today" | "week" | "month";

export type TCalendarTask = {
  id: string;
  title: string;
  rewardLabel: string;
  color: "green" | "pink" | "yellow";
};

export type TCalendarDayColumn = {
  key: string;
  shortLabel: string;
  dayNumber: number;
};

export type TCalendarSummary = {
  plannedHoursLabel: string;
  completedLabel: string;
  earnedLabel: string;
};

const addDays = (date: Date, amount: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
};

const startOfWeekMonday = (value: Date) => {
  const date = new Date(value);
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + diff);
  date.setHours(0, 0, 0, 0);
  return date;
};

const formatDayShort = (date: Date) =>
  date.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");

const formatMonthShort = (date: Date) =>
  date.toLocaleDateString("pt-BR", { month: "short" });

const formatRangeLabel = (start: Date, end: Date) => {
  const sameMonth = start.getMonth() === end.getMonth();
  const sameYear = start.getFullYear() === end.getFullYear();

  if (sameMonth && sameYear) {
    return `${String(start.getDate()).padStart(2, "0")} - ${String(end.getDate()).padStart(2, "0")} ${formatMonthShort(end)} ${end.getFullYear()}`;
  }

  if (sameYear) {
    return `${String(start.getDate()).padStart(2, "0")} ${formatMonthShort(start)} - ${String(end.getDate()).padStart(2, "0")} ${formatMonthShort(end)} ${end.getFullYear()}`;
  }

  return `${String(start.getDate()).padStart(2, "0")} ${formatMonthShort(start)} ${start.getFullYear()} - ${String(end.getDate()).padStart(2, "0")} ${formatMonthShort(end)} ${end.getFullYear()}`;
};

const mockTasks: TCalendarTask[] = [
  {
    id: "task-1",
    title: "Estudar React por 1h",
    rewardLabel: "R$ 0,00",
    color: "green",
  },
  {
    id: "task-2",
    title: "Fazer exercícios 30min",
    rewardLabel: "R$ 10,00",
    color: "pink",
  },
  {
    id: "task-3",
    title: "Ler 20 páginas",
    rewardLabel: "R$ 8,00",
    color: "yellow",
  },
  {
    id: "task-4",
    title: "Organizar escritório",
    rewardLabel: "R$ 20,00",
    color: "green",
  },
  {
    id: "task-5",
    title: "Revisar finanças da semana",
    rewardLabel: "R$ 25,00",
    color: "pink",
  },
  {
    id: "task-6",
    title: "Preparar refeições da semana",
    rewardLabel: "R$ 30,00",
    color: "yellow",
  },
];

export const useCalendarController = () => {
  const [selectedRange, setSelectedRange] = useState<TCalendarRange>("month");
  const [weekCursor, setWeekCursor] = useState(() => startOfWeekMonday(new Date(2026, 2, 9)));

  const summary = useMemo<TCalendarSummary>(
    () => ({
      plannedHoursLabel: "8h planejadas",
      completedLabel: "1 concluídas",
      earnedLabel: "R$ 5,00 ganhos",
    }),
    []
  );

  const weekDays = useMemo<TCalendarDayColumn[]>(() => {
    return Array.from({ length: 7 }, (_, index) => {
      const date = addDays(weekCursor, index);
      return {
        key: date.toISOString(),
        shortLabel: formatDayShort(date),
        dayNumber: date.getDate(),
      };
    });
  }, [weekCursor]);

  const weekRangeLabel = useMemo(() => {
    const end = addDays(weekCursor, 6);
    return formatRangeLabel(weekCursor, end);
  }, [weekCursor]);

  const timeSlots = useMemo(() => {
    return Array.from({ length: 14 }, (_, index) => `${index + 6}:00`);
  }, []);

  const goToPreviousWeek = () => {
    setWeekCursor((current) => addDays(current, -7));
  };

  const goToNextWeek = () => {
    setWeekCursor((current) => addDays(current, 7));
  };

  const goToCurrentWeek = () => {
    setWeekCursor(startOfWeekMonday(new Date()));
  };

  return {
    selectedRange,
    setSelectedRange,
    summary,
    tasksToSchedule: mockTasks,
    weekDays,
    weekRangeLabel,
    timeSlots,
    goToPreviousWeek,
    goToNextWeek,
    goToCurrentWeek,
  };
};