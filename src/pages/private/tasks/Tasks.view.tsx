import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import LanguageSwitcher from "@src/components/languageSwitcher/language-switcher";
import { useTasksController } from "./Tasks.controller";
import { tasksTokens } from "./Tasks.tokens";
import {
  FloatingAddButton,
  HeaderRangeSegmented,
  TaskPriorityGroup,
  TasksPrioritySegmented,
  TasksSummaryPill,
} from "./Tasks.widgets";

export const TasksView = ({
  selectedFilter,
  setSelectedFilter,
  selectedHeaderRange,
  onHeaderRangeChange,
  summary,
  groupedTasks,
}: ReturnType<typeof useTasksController>) => {
  return (
    <div className={tasksTokens.pageBackground}>
      <Container>
        <Header
          title=""
          pageRoad={[]}
          rightExtras={
            <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto sm:gap-3">
              <LanguageSwitcher />
              <HeaderRangeSegmented
                value={selectedHeaderRange}
                onChange={onHeaderRangeChange}
              />
            </div>
          }
        />

        <Content>
          <div className="mx-auto w-full max-w-[1180px] px-1 pt-4 sm:px-3 sm:pt-5 xl:px-8">
            <div className="mx-auto flex w-full max-w-[610px] flex-col gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="min-w-0">
                    <div className={tasksTokens.title}>Tarefas & Hábitos</div>
                    <div className={`mt-1 ${tasksTokens.subtitle}`}>
                      Conclua tarefas e ganhe recompensas
                    </div>
                  </div>

                  <div className="pt-0.5 sm:shrink-0">
                    <TasksSummaryPill
                      earnedLabel={summary.earnedLabel}
                      pendingLabel={summary.pendingLabel}
                    />
                  </div>
                </div>

                <div>
                  <TasksPrioritySegmented
                    value={selectedFilter}
                    onChange={setSelectedFilter}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-5">
                {groupedTasks.map((group) => (
                  <TaskPriorityGroup
                    key={group.priority}
                    priority={group.priority}
                    items={group.items}
                  />
                ))}
              </div>
            </div>
          </div>
        </Content>

        <FloatingAddButton />
      </Container>
    </div>
  );
};