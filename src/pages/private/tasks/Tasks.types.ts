import type { TActivityFrequency, TActivityPriority, TActivityRewardType, TActivityType } from "@business/dto/request/activity.request";
import type { TActivityApprovalResponse, TActivityStatus, TPartnerResponse } from "@business/dto/response/activity.response";

export type TTaskPriority = TActivityPriority;
export type TTaskType = TActivityType;
export type TTaskFrequency = TActivityFrequency;
export type TTasksFilter = "all" | TTaskPriority;

export type TTaskItem = {
  id: number;
  mentorId: string;
  mentoredId?: string;
  title: string;
  description: string;
  type: TTaskType;
  priority: TTaskPriority;
  status: TActivityStatus;
  moneyLabel: string;
  percentageLabel: string;
  value?: number;
  percentage?: number;
  timeInMinutes?: number;
  rewardType?: TActivityRewardType;
  durationLabel: string;
  startDate: string;
  expiryDate?: string;
  completedAt?: string;
  startedAt?: string;
  completed: boolean;
  recurring: boolean;
  frequency?: TTaskFrequency;
  interval?: number;
  weekDays: string[];
  approvals: TActivityApprovalResponse[];
  canChooseMoney: boolean;
  canChooseTime: boolean;
};

export type TTasksSummary = {
  earnedLabel: string;
  pendingLabel: string;
};

export type TCreateTaskForm = {
  title: string;
  type: TTaskType;
  priority: TTaskPriority;
  value: string;
  percentage: string;
  timeInMinutes: string;
  rewardLabel?: string;
  durationLabel?: string;
  startDate: string;
  expiryDate: string;
  frequency: TTaskFrequency;
  interval: string;
  weekDays: string[];
  partnerApproverIds: string[];
  mentoredId?: string;
};

export type TCompleteTaskForm = {
  taskId: number;
  selectedRewardType: TActivityRewardType;
  destination: "wallet" | "goal";
  goalId?: number;
};

export type { TPartnerResponse };
