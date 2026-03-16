import { FiCalendar, FiCheckCircle, FiChevronLeft, FiChevronRight, FiClock } from "react-icons/fi";
import { calendarTokens } from "./Calendar.tokens";
import { TCalendarDayColumn, TCalendarRange, TCalendarTask } from "./Calendar.controller";

export const CalendarRangeSegmented = ({
  value,
  onChange,
}: {
  value: TCalendarRange;
  onChange: (value: TCalendarRange) => void;
}) => {
  const itemClass = (active: boolean) =>
    [
      calendarTokens.segmentedItem,
      active ? calendarTokens.segmentedItemActive : calendarTokens.segmentedItemInactive,
    ].join(" ");

  return (
    <div className={calendarTokens.segmentedRoot}>
      <button type="button" className={itemClass(value === "today")} onClick={() => onChange("today")}>
        Hoje
      </button>
      <button type="button" className={itemClass(value === "week")} onClick={() => onChange("week")}>
        Semana
      </button>
      <button type="button" className={itemClass(value === "month")} onClick={() => onChange("month")}>
        {"M\u00EAs"}
      </button>
    </div>
  );
};

export const CalendarSummaryPills = ({
  plannedHoursLabel,
  completedLabel,
  earnedLabel,
}: {
  plannedHoursLabel: string;
  completedLabel: string;
  earnedLabel: string;
}) => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className={calendarTokens.summaryPill}>
        <FiClock className="text-[12px]" />
        <span>{plannedHoursLabel}</span>
      </div>

      <div className={calendarTokens.summaryPill}>
        <FiCheckCircle className="text-[12px] text-[var(--md-sys-color-secondary)]" />
        <span>{completedLabel}</span>
      </div>

      <div className={calendarTokens.summaryPillAccent}>
        <span>{earnedLabel}</span>
      </div>
    </div>
  );
};

const taskDotClass: Record<TCalendarTask["color"], string> = {
  green: calendarTokens.dotGreen,
  pink: calendarTokens.dotPink,
  yellow: calendarTokens.dotYellow,
};

export const TasksToScheduleList = ({
  items,
}: {
  items: TCalendarTask[];
}) => {
  return (
    <div className="flex flex-col gap-2">
      {items.map((item) => (
        <div key={item.id} className={calendarTokens.taskCard}>
          <div className="flex items-start gap-3">
            <span className={`mt-1 inline-block h-2 w-2 rounded-full ${taskDotClass[item.color]}`} />
            <div className="min-w-0">
              <div className={calendarTokens.taskTitle}>{item.title}</div>
              <div className="mt-1 flex items-center gap-1">
                <span className={calendarTokens.taskReward}>{item.rewardLabel}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const CalendarWeekNavigator = ({
  rangeLabel,
  onPrevious,
  onNext,
}: {
  rangeLabel: string;
  onPrevious: () => void;
  onNext: () => void;
}) => {
  return (
    <div className="flex items-center justify-center gap-3 sm:justify-end">
      <button type="button" className={calendarTokens.weekNavButton} onClick={onPrevious} aria-label="Semana anterior">
        <FiChevronLeft />
      </button>

      <span className={calendarTokens.weekRangeLabel}>{rangeLabel}</span>

      <button type="button" className={calendarTokens.weekNavButton} onClick={onNext} aria-label={"Pr\u00F3xima semana"}>
        <FiChevronRight />
      </button>
    </div>
  );
};

export const WeeklyScheduleGrid = ({
  weekDays,
  timeSlots,
}: {
  weekDays: TCalendarDayColumn[];
  timeSlots: string[];
}) => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 gap-3 sm:hidden">
        {weekDays.map((day, index) => {
          const isActive = index === 0;

          return (
            <div
              key={day.key}
              className={[
                calendarTokens.mobileDayCard,
                isActive ? calendarTokens.mobileDayCardActive : "",
              ].join(" ")}
            >
              <div
                className={[
                  calendarTokens.mobileDayHeader,
                  isActive ? calendarTokens.mobileDayHeaderActive : "",
                ].join(" ")}
              >
                <div className={calendarTokens.gridHeaderDay}>{day.shortLabel}</div>
                <div
                  className={[
                    calendarTokens.mobileDayNumber,
                    isActive ? calendarTokens.mobileDayNumberActive : "",
                  ].join(" ")}
                >
                  {day.dayNumber}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map((time) => (
                  <div
                    key={`${day.key}-${time}`}
                    className={isActive ? calendarTokens.slotCellHighlight : calendarTokens.slotCell}
                  >
                    <div className="flex h-full items-center justify-center px-2">
                      <span className={calendarTokens.timeLabel}>{time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="hidden sm:grid sm:grid-cols-[52px_repeat(7,minmax(0,1fr))] sm:gap-x-1.5 sm:gap-y-1.5 lg:grid-cols-[64px_repeat(7,minmax(0,1fr))]">
        <div />

        {weekDays.map((day, index) => (
          <div key={day.key} className="min-w-0 pb-1">
            <div className={calendarTokens.gridHeaderDay}>{day.shortLabel}</div>
            {index === 0 ? (
              <div className={calendarTokens.gridHeaderNumberActive}>{day.dayNumber}</div>
            ) : (
              <div className={calendarTokens.gridHeaderNumber}>{day.dayNumber}</div>
            )}
          </div>
        ))}

        {timeSlots.map((time) => (
          <div key={time} className="contents">
            <div className="flex items-center justify-end pr-3 lg:pr-4">
              <span className={calendarTokens.timeLabel}>{time}</span>
            </div>

            {weekDays.map((day, index) => (
              <div
                key={`${day.key}-${time}`}
                className={index === 0 ? calendarTokens.slotCellHighlight : calendarTokens.slotCell}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

