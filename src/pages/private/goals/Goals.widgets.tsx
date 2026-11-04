import {
  FiBookOpen,
  FiCoffee,
  FiMonitor,
  FiPlus,
  FiShield,
  FiTarget,
  FiTrash2,
} from "react-icons/fi";
import { LuPlane } from "react-icons/lu";
import { goalsTokens } from "./Goals.tokens";
import {
  TGoalItem,
  TGoalsHeaderRange,
} from "./Goals.controller";

export const HeaderRangeSegmented = ({
  value,
  onChange,
}: {
  value: TGoalsHeaderRange;
  onChange: (value: TGoalsHeaderRange) => void;
}) => {
  const itemClass = (active: boolean) =>
    [
      goalsTokens.segmentedItem,
      active ? goalsTokens.segmentedItemActive : goalsTokens.segmentedItemInactive,
    ].join(" ");

  return (
    <div className={goalsTokens.segmentedRoot}>
      <button type="button" className={itemClass(value === "today")} onClick={() => onChange("today")}>
        Hoje
      </button>
      <button type="button" className={itemClass(value === "week")} onClick={() => onChange("week")}>
        Semana
      </button>
      <button type="button" className={itemClass(value === "month")} onClick={() => onChange("month")}>
        Mês
      </button>
    </div>
  );
};

export const NewGoalButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <button type="button" className={goalsTokens.primaryButton} onClick={onClick}>
      <FiPlus className="text-[13px]" />
      <span>Nova meta</span>
    </button>
  );
};

export const RewardsSummaryCard = ({
  moneyLabel,
  leisureLabel,
  helperText,
}: {
  moneyLabel: string;
  leisureLabel: string;
  helperText: string;
}) => {
  return (
    <div className={goalsTokens.rewardCard}>
      <div className="flex items-start gap-2">
        <FiTarget className="mt-0.5 text-[14px] text-[var(--md-sys-color-primary)]" />
        <span className={goalsTokens.rewardTitle}>Suas recompensas acumuladas</span>
      </div>

      <div className="mt-3 flex items-start gap-6">
        <div>
          <div className={goalsTokens.rewardValue}>{moneyLabel}</div>
          <div className={goalsTokens.rewardCaption}>em dinheiro</div>
        </div>

        <div>
          <div className={goalsTokens.rewardValue}>{leisureLabel}</div>
          <div className={goalsTokens.rewardCaption}>de lazer</div>
        </div>
      </div>

      <div className={goalsTokens.rewardHelper}>{helperText}</div>
    </div>
  );
};

export const GoalsSectionHeader = ({
  title,
  accent,
}: {
  title: string;
  accent: "green" | "blue";
}) => {
  return (
    <div className="flex items-center gap-2">
      <FiTarget
        className={`text-[14px] ${
          accent === "green"
            ? goalsTokens.sectionIconGreen
            : goalsTokens.sectionIconBlue
        }`}
      />
      <div className={goalsTokens.sectionTitle}>{title}</div>
    </div>
  );
};

const GoalIcon = ({ kind, accent }: { kind: TGoalItem["kind"]; accent: TGoalItem["accent"] }) => {
  const wrapperClass =
    accent === "green" ? goalsTokens.goalIconBoxGreen : goalsTokens.goalIconBoxBlue;

  const icon =
    kind === "reserve" ? (
      <FiShield className="text-[16px]" />
    ) : kind === "travel" ? (
      <LuPlane className="text-[16px]" />
    ) : kind === "notebook" ? (
      <FiMonitor className="text-[16px]" />
    ) : kind === "reading" ? (
      <FiBookOpen className="text-[16px]" />
    ) : (
      <FiCoffee className="text-[16px]" />
    );

  return <div className={wrapperClass}>{icon}</div>;
};

const GoalCard = ({
  goal,
  onClick,
  onDelete,
}: {
  goal: TGoalItem;
  onClick: (goal: TGoalItem) => void;
  onDelete: (goal: TGoalItem) => void;
}) => {
  return (
    <div role="button" tabIndex={0} className={goalsTokens.goalCard} onClick={() => onClick(goal)}>
      <div className="flex items-start gap-3">
        <GoalIcon kind={goal.kind} accent={goal.accent} />

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className={goalsTokens.goalTitle}>{goal.title}</div>
            <button type="button" aria-label={`Excluir ${goal.title}`} onClick={(event) => { event.stopPropagation(); onDelete(goal); }} className="text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-error)]"><FiTrash2 /></button>
          </div>

          <div className={goalsTokens.goalMeta}>
            <span>{goal.currentLabel}</span>
            <span>{goal.targetLabel}</span>
          </div>

          <div className={goalsTokens.progressTrack}>
            <div
              className={
                goal.accent === "green"
                  ? goalsTokens.progressFillGreen
                  : goalsTokens.progressFillBlue
              }
              style={{ width: `${goal.progressPercent}%` }}
            />
          </div>

          <div className={goalsTokens.progressFooter}>
            <span className={goalsTokens.progressLabel}>{goal.progressLabel}</span>
            <span className={goalsTokens.percentBadge}>
              {goal.progressPercent}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const GoalsGrid = ({
  items,
  columns = "financial",
  onGoalClick,
  onDeleteGoal,
}: {
  items: TGoalItem[];
  columns?: "financial" | "leisure";
  onGoalClick: (goal: TGoalItem) => void;
  onDeleteGoal: (goal: TGoalItem) => void;
}) => {
  return (
    <div className={columns === "financial" ? goalsTokens.grid : goalsTokens.gridLeisure}>
      {items.map((item) => (
        <GoalCard key={item.id} goal={item} onClick={onGoalClick} onDelete={onDeleteGoal} />
      ))}
    </div>
  );
};
