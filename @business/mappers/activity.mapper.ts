import type { TActivityRequest, TActivityType } from "@business/dto/request/activity.request";
import type { TActivityResponse } from "@business/dto/response/activity.response";
import { formatFinancialAmountInput, formatFinancialCurrency, parseFinancialAmountInput } from "./financialTransaction.mapper";
import type { TCreateTaskForm, TTaskItem } from "@pages/private/tasks/Tasks.types";

const toApiDate = (value: string) => value ? `${value}T00:00:00` : undefined;

const toWeekDays = (days: string[]) => days.join(", ");

export const activityMapper = {
  toRequest(form: TCreateTaskForm): TActivityRequest {
    const isRoutine = form.type === "routine";
    return {
      title: form.title.trim(),
      type: form.type,
      priority: form.priority,
      value: form.type === "eventual" ? parseFinancialAmountInput(form.value) : undefined,
      percentage: form.type === "routine" && form.percentage !== "" ? Number(form.percentage) : undefined,
      timeInMinutes: Number(form.timeInMinutes || 0),
      startDate: toApiDate(form.startDate) ?? `${new Date().toISOString().slice(0, 10)}T00:00:00`,
      expiryDate: toApiDate(form.expiryDate),
      partnerApproverIds: form.partnerApproverIds,
      series: isRoutine
        ? {
            startDate: toApiDate(form.startDate) ?? `${new Date().toISOString().slice(0, 10)}T00:00:00`,
            endDate: toApiDate(form.expiryDate),
            frequency: form.frequency,
            interval: Number(form.interval),
            weekDays: toWeekDays(form.weekDays),
          }
        : undefined,
    };
  },

  toItem(activity: TActivityResponse): TTaskItem {
    const type: TActivityType = activity.type;
    const moneyValue = activity.status === "completed" ? activity.computedValue : activity.computedValue || activity.value || 0;
    return {
      id: activity.activityId,
      mentorId: activity.mentorId,
      title: activity.title,
      description: activity.description,
      type,
      priority: activity.priority,
      status: activity.status,
      moneyLabel: formatFinancialCurrency(moneyValue),
      percentageLabel: activity.percentage ? `${activity.percentage}%` : "",
      value: activity.value,
      percentage: activity.percentage,
      timeInMinutes: activity.timeInMinutes,
      durationLabel: activity.timeInMinutes ? `${activity.timeInMinutes} min` : "",
      startDate: activity.startDate.slice(0, 10),
      expiryDate: activity.expiryDate?.slice(0, 10),
      completed: activity.status === "completed",
      recurring: activity.isRecurring,
      frequency: activity.series?.seriesFrequency,
      interval: activity.series?.seriesInterval,
      weekDays: activity.series?.weekDays?.split(", ").filter(Boolean) ?? [],
      approvals: activity.approvals,
      canChooseMoney: type === "eventual" ? (activity.value ?? 0) > 0 : (activity.percentage ?? 0) > 0,
      canChooseTime: (activity.timeInMinutes ?? 0) > 0,
    };
  },

  formatMoneyInput: formatFinancialAmountInput,
};
