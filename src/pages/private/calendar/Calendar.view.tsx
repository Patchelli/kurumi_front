import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import LanguageSwitcher from "@src/components/languageSwitcher/language-switcher";
import PageContentShell from "@src/components/pageContentShell/PageContentShell";
import { useCalendarController } from "./Calendar.controller";
import { calendarTokens } from "./Calendar.tokens";
import {
  CalendarRangeSegmented,
  CalendarSummaryPills,
  CalendarWeekNavigator,
  TasksToScheduleList,
  WeeklyScheduleGrid,
} from "./Calendar.widgets";

export const CalendarView = ({
  selectedRange,
  setSelectedRange,
  summary,
  tasksToSchedule,
  weekDays,
  weekRangeLabel,
  timeSlots,
  goToPreviousWeek,
  goToNextWeek,
}: ReturnType<typeof useCalendarController>) => {
  return (
    <div className={calendarTokens.pageBackground}>
      <Container>
        <Header
          title=""
          pageRoad={[]}
          rightExtras={
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              <CalendarRangeSegmented value={selectedRange} onChange={setSelectedRange} />
            </div>
          }
        />

        <Content>
          <PageContentShell className="pt-4" contentClassName="max-w-full">
            <div className="mb-4 flex items-start justify-between gap-6">
              <div>
                <div className={calendarTokens.title}>Calendário</div>
                <div className={`mt-1 ${calendarTokens.subtitle}`}>
                  Organize seu tempo com blocos de atividades
                </div>
              </div>

              <div className="pt-1">
                <CalendarWeekNavigator
                  rangeLabel={weekRangeLabel}
                  onPrevious={goToPreviousWeek}
                  onNext={goToNextWeek}
                />
              </div>
            </div>

            <div className="mb-5">
              <CalendarSummaryPills
                plannedHoursLabel={summary.plannedHoursLabel}
                completedLabel={summary.completedLabel}
                earnedLabel={summary.earnedLabel}
              />
            </div>

            <div className="grid grid-cols-[250px_minmax(0,1fr)] gap-6">
              <div>
                <div className={`mb-3 ${calendarTokens.sectionLabel}`}>Tarefas para agendar</div>
                <TasksToScheduleList items={tasksToSchedule} />
              </div>

              <div className="min-w-0">
                <WeeklyScheduleGrid weekDays={weekDays} timeSlots={timeSlots} />
              </div>
            </div>
          </PageContentShell>
        </Content>
      </Container>
    </div>
  );
};

