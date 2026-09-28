export type TActivityType = "eventual" | "routine";
export type TActivityPriority = "low" | "medium" | "high";
export type TActivityRewardType = "money" | "time";
export type TActivityFrequency = "daily" | "weekly" | "monthly";

export type TActivitySeriesRequest = {
  startDate: string;
  endDate?: string;
  frequency: TActivityFrequency;
  weekDays: string;
  interval: number;
};

export type TActivityRequest = {
  title: string;
  description?: string;
  type: TActivityType;
  priority: TActivityPriority;
  percentage?: number;
  value?: number;
  timeInMinutes: number;
  expiryDate?: string;
  startDate: string;
  mentoredId?: string;
  partnerApproverIds: string[];
  series?: TActivitySeriesRequest;
};
