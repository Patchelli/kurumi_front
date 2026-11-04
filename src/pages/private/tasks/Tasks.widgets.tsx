import {
  FiCircle,
  FiCheckCircle,
  FiCreditCard,
  FiEdit2,
  FiMoreVertical,
  FiPlus,
  FiTrash2,
} from "react-icons/fi";
import { openCompleteTaskModal } from "./completeTaskModal";
import { openEditTaskModal } from "./createTaskModal/CreateTaskModal.controller";
import { tasksTokens } from "./Tasks.tokens";
import { TTaskItem, TTaskPriority, TTasksFilter } from "./Tasks.types";
import { getTokenProperty } from "@src/utils/localStorageProperty";

export const HeaderRangeSegmented = ({
  value,
  onChange,
}: {
  value: "today" | "week" | "month";
  onChange: (value: "today" | "week" | "month") => void;
}) => {
  const itemClass = (active: boolean) =>
    [
      tasksTokens.segmentedItem,
      active ? tasksTokens.segmentedItemActive : tasksTokens.segmentedItemInactive,
    ].join(" ");

  return (
    <div className={tasksTokens.segmentedRoot}>
      <button
        type="button"
        className={itemClass(value === "today")}
        onClick={() => onChange("today")}
      >
        Hoje
      </button>
      <button
        type="button"
        className={itemClass(value === "week")}
        onClick={() => onChange("week")}
      >
        Semana
      </button>
      <button
        type="button"
        className={itemClass(value === "month")}
        onClick={() => onChange("month")}
      >
        Mês
      </button>
    </div>
  );
};

export const TasksWalletSummary = ({
  moneyLabel,
  timeLabel,
}: {
  moneyLabel: string;
  timeLabel: string;
}) => {
  return (
    <div className={tasksTokens.walletSummary}>
      <FiCreditCard className="text-[16px]" />
      <span>Dinheiro: {moneyLabel}</span>
      <span className={tasksTokens.walletDivider}>|</span>
      <span>Tempo: {timeLabel}</span>
    </div>
  );
};

export const TasksPrioritySegmented = ({
  value,
  onChange,
}: {
  value: TTasksFilter;
  onChange: (value: TTasksFilter) => void;
}) => {
  const itemClass = (active: boolean) =>
    [
      tasksTokens.segmentedItem,
      active ? tasksTokens.segmentedItemActive : tasksTokens.segmentedItemInactive,
    ].join(" ");

  return (
    <div className={tasksTokens.segmentedRoot}>
      <button
        type="button"
        className={itemClass(value === "all")}
        onClick={() => onChange("all")}
      >
        Todas
      </button>
      <button
        type="button"
        className={itemClass(value === "high")}
        onClick={() => onChange("high")}
      >
        Alta
      </button>
      <button
        type="button"
        className={itemClass(value === "medium")}
        onClick={() => onChange("medium")}
      >
        Média
      </button>
      <button
        type="button"
        className={itemClass(value === "low")}
        onClick={() => onChange("low")}
      >
        Baixa
      </button>
    </div>
  );
};

const priorityBadgeClass: Record<TTaskPriority, string> = {
  high: tasksTokens.badgeHigh,
  medium: tasksTokens.badgeMedium,
  low: tasksTokens.badgeLow,
};

const priorityLabel: Record<TTaskPriority, string> = {
  high: "Alta",
  medium: "Média",
  low: "Baixa",
};

const priorityGroupDot: Record<TTaskPriority, string> = {
  high: tasksTokens.groupDotHigh,
  medium: tasksTokens.groupDotMedium,
  low: tasksTokens.groupDotLow,
};

const frequencyLabel: Record<NonNullable<TTaskItem["frequency"]>, string> = {
  daily: "Diário",
  weekly: "Semanal",
  monthly: "Mensal",
};

const statusLabel: Partial<Record<TTaskItem["status"], string>> = {
  awaiting: "Aguardando aprovações",
  completed: "Concluída",
  canceled: "Cancelada",
};

export const TaskPriorityGroup = ({
  priority,
  items,
  onDeleteTask,
  onUndoCompleteTask,
  onStartTask,
  onApproveTask,
}: {
  priority: TTaskPriority;
  items: TTaskItem[];
  onDeleteTask: (task: TTaskItem) => Promise<void>;
  onUndoCompleteTask: (task: TTaskItem) => void;
  onStartTask: (task: TTaskItem) => Promise<void>;
  onApproveTask: (task: TTaskItem) => Promise<void>;
}) => {
  if (!items.length) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className={`flex items-center gap-2 ${tasksTokens.groupLabel}`}>
        <span className={`inline-block h-2 w-2 rounded-full ${priorityGroupDot[priority]}`} />
        <span>
          {priorityLabel[priority]} ({items.length})
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        {items.map((task) => (
          <TaskRow key={task.id} task={task} onDeleteTask={onDeleteTask} onUndoCompleteTask={onUndoCompleteTask} onStartTask={onStartTask} onApproveTask={onApproveTask} />
        ))}
      </div>
    </div>
  );
};

export const TaskRow = ({
  task,
  onDeleteTask,
  onUndoCompleteTask,
  onStartTask,
  onApproveTask,
}: {
  task: TTaskItem;
  onDeleteTask: (task: TTaskItem) => Promise<void>;
  onUndoCompleteTask: (task: TTaskItem) => void;
  onStartTask: (task: TTaskItem) => Promise<void>;
  onApproveTask: (task: TTaskItem) => Promise<void>;
}) => {
  const rawCurrentUserId = getTokenProperty("nameid");
  const currentUserId = typeof rawCurrentUserId === "string" ? rawCurrentUserId : "";
  const canComplete = !task.completed && !["canceled", "awaiting"].includes(task.status);
  const canUndoComplete = task.completed;
  const hasScheduledTime = task.startDate.slice(11, 16) !== "00:00" && task.expiryDate != null && task.expiryDate.slice(11, 16) !== "00:00";
  const canStart = !task.completed && task.status === "created" && hasScheduledTime;
  const canDelete = currentUserId !== "" && task.mentorId === currentUserId;
  const canEdit = canDelete && !task.completed;
  const canApprove = task.status === "awaiting"
    && task.approvals.some((approval) => approval.approverId === currentUserId && approval.status === "pending");
  const completedApprovals = task.approvals.filter((approval) => approval.status === "approved").length;
  const receivedMoney = task.completed &&
    (task.rewardType === "money" ||
      (task.rewardType === undefined && Number(task.moneyLabel.replace(/\D/g, "")) > 0));
  const receivedTime = task.completed &&
    (task.rewardType === "time" ||
      (task.rewardType === undefined && !receivedMoney && task.canChooseTime));
  const scheduleStart = hasScheduledTime ? new Date(task.startDate).getTime() : 0;
  const scheduleEnd = hasScheduledTime ? new Date(task.expiryDate!).getTime() : 0;
  const now = Date.now();
  const scheduleTone = !task.completed && hasScheduledTime && now >= scheduleEnd
    ? "border border-[var(--md-sys-color-error)] bg-[var(--md-sys-color-error-container)]"
    : !task.completed && hasScheduledTime && now >= scheduleStart + (scheduleEnd - scheduleStart) * 0.75
      ? "border border-[var(--md-sys-color-tertiary)] bg-[var(--md-sys-color-tertiary-container)]"
      : "";
  return (
    <div
      className={
        !canComplete && !canUndoComplete
          ? `${tasksTokens.rowMuted} px-4 py-3.5`
          : `${tasksTokens.row} px-4 py-3.5 ${scheduleTone}`
      }
    >
      <div className="flex items-center gap-3">
        <div className="text-[var(--md-sys-color-outline)]">
          <FiMoreVertical />
        </div>

        <button
          type="button"
          className="text-[18px] text-[var(--md-sys-color-on-surface-variant)]"
          aria-label={task.completed ? "Desfazer conclusão" : "Concluir tarefa"}
          disabled={!canComplete && !canUndoComplete}
          onClick={() => task.completed
            ? void onUndoCompleteTask(task)
            : openCompleteTaskModal(task)}
        >
          {task.completed ? <FiCheckCircle /> : <FiCircle />}
        </button>
        {canStart && <button type="button" className="rounded-[8px] bg-[var(--md-sys-color-primary)] px-2 py-1 text-[10px] font-semibold text-[var(--md-sys-color-on-primary)]" onClick={() => void onStartTask(task)}>Iniciar</button>}

        <div className="min-w-0 flex-1">
          <div
            className={
              task.completed
                ? `${tasksTokens.taskTitle} line-through text-[var(--md-sys-color-on-surface-variant)]`
                : tasksTokens.taskTitle
            }
          >
            {task.title}
          </div>

          <div className="mt-1.5 flex items-center gap-2">
            <span className={`${tasksTokens.badgeBase} ${priorityBadgeClass[task.priority]}`}>
              {priorityLabel[task.priority]}
            </span>
            <span className={tasksTokens.freqText}>
              {task.type === "routine" && task.frequency ? frequencyLabel[task.frequency] : "Eventual"}
            </span>
            {statusLabel[task.status] && <span className={task.status === "awaiting" ? "rounded-full bg-[#fff0dc] px-2 py-1 text-[11px] font-semibold text-[#9a5714]" : tasksTokens.freqText}>{statusLabel[task.status]}</span>}
            {task.status === "awaiting" && <span className={tasksTokens.freqText}>{completedApprovals}/{task.approvals.length} aprovações</span>}
            {hasScheduledTime && <span className={tasksTokens.freqText}>Prevista: {new Date(task.startDate).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })} · até {new Date(task.expiryDate!).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}</span>}
            {task.startedAt && <span className={tasksTokens.freqText}>Iniciada em {new Date(task.startedAt).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}</span>}
            {task.completedAt && <span className={tasksTokens.freqText}>Concluída em {new Date(task.completedAt).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}</span>}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          {task.canChooseMoney && (
            <span className={receivedMoney ? tasksTokens.rewardPill : tasksTokens.taskMeta}>
              {task.moneyLabel}
            </span>
          )}
          {task.canChooseTime && (
            <span className={receivedTime ? tasksTokens.rewardPill : tasksTokens.taskMeta}>{task.durationLabel}</span>
          )}
          {canApprove && <button
            type="button"
            className={tasksTokens.taskAction}
            aria-label="Aprovar conclusão"
            onClick={() => void onApproveTask(task)}
          >
            <FiCheckCircle />
          </button>}
          {canEdit && <button
            type="button"
            className={tasksTokens.taskAction}
            aria-label="Editar tarefa"
            onClick={() => openEditTaskModal(task)}
          >
            <FiEdit2 />
          </button>}
          {canDelete && <button
            type="button"
            className={tasksTokens.taskDeleteAction}
            aria-label="Excluir tarefa"
            onClick={() => void onDeleteTask(task)}
          >
            <FiTrash2 />
          </button>}
        </div>
      </div>
    </div>
  );
};

export const FloatingAddButton = ({ onClick }: { onClick?: () => void }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={tasksTokens.floatingButton}
      aria-label="Adicionar tarefa"
    >
      <FiPlus className="text-[26px]" />
    </button>
  );
};
