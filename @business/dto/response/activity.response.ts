import type { TActivityFrequency, TActivityPriority, TActivityRewardType, TActivityType } from "../request/activity.request";

export type TActivityStatus =
  | "created" | "inProgress" | "completed" | "canceled" | "delayed"
  | "pending" | "awaiting" | "approved" | "disapproved" | "inReview" | "paused";

export type TActivityApprovalResponse = {
  approverId: string;
  approverName: string;
  status: "pending" | "approved";
  approvedAt?: string;
};

export type TActivityResponse = {
  activityId: number;
  title: string;
  description: string;
  status: TActivityStatus;
  type: TActivityType;
  priority: TActivityPriority;
  percentage?: number;
  value?: number;
  computedValue: number;
  timeInMinutes?: number;
  rewardType?: TActivityRewardType;
  startDate: string;
  expiryDate?: string;
  completedAt?: string;
  startedAt?: string;
  mentorId: string;
  mentoredId?: string;
  isRecurring: boolean;
  occurrenceIndex?: number;
  series?: {
    seriesFrequency: TActivityFrequency;
    seriesInterval: number;
    weekDays: string;
    seriesEndDate?: string;
  };
  approvals: TActivityApprovalResponse[];
};

export type TPartnerResponse = {
  partnerInvitationId: number;
  inviteeId: string;
  inviteeName: string;
  status: "accepted";
};
