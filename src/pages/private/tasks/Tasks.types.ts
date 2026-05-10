export type TTaskPriority = "high" | "medium" | "low";
export type TTaskFrequency = "daily" | "weekly" | "monthly";

export type TTaskItem = {
  id: string;
  title: string;
  rewardLabel: string;
  durationLabel: string;
  priority: TTaskPriority;
  frequency: TTaskFrequency;
  completed?: boolean;
  disabled?: boolean;
};

export type TTasksFilter = "all" | "high" | "medium" | "low";

export type TTasksSummary = {
  earnedLabel: string;
  pendingLabel: string;
};

export type TCreateTaskForm = {
  title: string;
  rewardLabel: string;
  durationLabel: string;
  priority: TTaskPriority;
  frequency: TTaskFrequency;
};

export type TCompleteTaskForm = {
  taskId: string;
  rewardLabel: string;
  durationLabel: string;
  note: string;
  selectedRewardType: "money" | "time";
};
