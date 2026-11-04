import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import HeaderTopActions from "@src/components/headerTopActions/HeaderTopActions";
import Modal from "@src/components/modals/modalDefault";
import PageContentShell from "@src/components/pageContentShell/PageContentShell";
import { openCreateTaskModal } from "./createTaskModal";
import { useTasksController } from "./Tasks.controller";
import { tasksTokens } from "./Tasks.tokens";
import {
  FloatingAddButton,
  TaskPriorityGroup,
  TasksPrioritySegmented,
} from "./Tasks.widgets";

export const TasksView = ({
  selectedFilter,
  setSelectedFilter,
  summary,
  groupedTasks,
  onDeleteTask,
  onUndoCompleteTask,
  onStartTask,
  undoTask,
  onConfirmUndoCompleteTask,
  onCloseUndoConfirmation,
  onApproveTask,
  isLoading,
  error,
}: ReturnType<typeof useTasksController>) => {
  return (
    <div className={tasksTokens.pageBackground}>
      <Container>
        <Header
          title=""
          pageRoad={[]}
          rightExtras={<HeaderTopActions moneyLabel={summary.moneyLabel} timeLabel={summary.timeLabel} />}
        />

        <Content>
          <PageContentShell contentClassName="max-w-[1180px] gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="min-w-0">
                    <div className={tasksTokens.title}>Tarefas</div>
                    <div className={`mt-1 ${tasksTokens.subtitle}`}>
                      Conclua tarefas e ganhe recompensas
                    </div>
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
                    onDeleteTask={onDeleteTask}
                    onUndoCompleteTask={onUndoCompleteTask}
                    onStartTask={onStartTask}
                    onApproveTask={onApproveTask}
                  />
                ))}
              </div>
              {isLoading && <div className={tasksTokens.subtitle}>Carregando tarefas...</div>}
              {!isLoading && error && <div className="text-sm text-[var(--md-sys-color-error)]">{error}</div>}
          </PageContentShell>
        </Content>

        <FloatingAddButton onClick={openCreateTaskModal} />

        <Modal
          isOpen={undoTask !== null}
          onClose={onCloseUndoConfirmation}
          title="Desfazer conclusão?"
          description={undoTask
            ? <>A recompensa recebida por <strong>{undoTask.title}</strong> será devolvida.</>
            : null}
          buttons={[
            {
              description: "Cancelar",
              onClick: onCloseUndoConfirmation,
              style: "primary-outline",
            },
            {
              description: "Desfazer conclusão",
              onClick: onConfirmUndoCompleteTask,
              style: "primary",
            },
          ]}
        />
      </Container>
    </div>
  );
};
