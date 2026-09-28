import { FiX } from "react-icons/fi";
import { TTaskFrequency, TTaskPriority, TTaskType } from "../Tasks.types";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";
import { formatFinancialAmountInput } from "@business/mappers/financialTransaction.mapper";
import { createTaskModalTokens } from "./CreateTaskModal.tokens";
import { TCreateTaskModalViewProps } from "./CreateTaskModal.types";

const priorityOptions: Array<{ label: string; value: TTaskPriority }> = [
  { label: "Baixa", value: "low" },
  { label: "Média", value: "medium" },
  { label: "Alta", value: "high" },
];

const typeOptions: Array<{ label: string; value: TTaskType }> = [
  { label: "Eventual", value: "eventual" },
  { label: "Rotina", value: "routine" },
];

const weekDays = [
  { label: "Seg", value: "monday" },
  { label: "Ter", value: "tuesday" },
  { label: "Qua", value: "wednesday" },
  { label: "Qui", value: "thursday" },
  { label: "Sex", value: "friday" },
  { label: "Sáb", value: "saturday" },
  { label: "Dom", value: "sunday" },
];

export const CreateTaskModalView = ({
  form,
  onClose,
  onSubmit,
  onFieldChange,
}: TCreateTaskModalViewProps) => {
  const repeatDays = ((form as any).repeatDays ?? []) as string[];
  useCloseOnEscape(onClose);

  return (
    <div className={createTaskModalTokens.overlay} role="presentation" onClick={onClose}>
      <form
        className={createTaskModalTokens.panel}
        onClick={(event) => event.stopPropagation()}
        onSubmit={onSubmit}
      >
        <div className={createTaskModalTokens.header}>
          <h2 className={createTaskModalTokens.title}>Nova tarefa</h2>

          <button type="button" className={createTaskModalTokens.iconButton} onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className={createTaskModalTokens.content}>
          <label className={createTaskModalTokens.fieldLabel}>
            Título
            <input
              className={createTaskModalTokens.fieldInput}
              value={form.title}
              onChange={(event) => onFieldChange("title", event.target.value)}
              placeholder="Nome da tarefa"
              autoFocus
            />
          </label>

          <div className={createTaskModalTokens.fieldLabel}>
            Prioridade
            <div className={createTaskModalTokens.chipGroup}>
              {priorityOptions.map((option) => {
                const active = form.priority === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    className={[
                      createTaskModalTokens.chip,
                      active
                        ? createTaskModalTokens.chipActive
                        : createTaskModalTokens.chipInactive,
                    ].join(" ")}
                    onClick={() => onFieldChange("priority", option.value)}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={createTaskModalTokens.fieldLabel}>
            Categoria
            <div className={createTaskModalTokens.chipGroup}>
              {typeOptions.map((option) => {
                const active = form.type === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    className={[
                      createTaskModalTokens.chip,
                      active
                        ? createTaskModalTokens.chipActive
                        : createTaskModalTokens.chipInactive,
                    ].join(" ")}
                    onClick={() => onFieldChange("type", option.value)}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {form.frequency === "weekly" && (
            <div className={createTaskModalTokens.repeatWrapper}>
              <div className={createTaskModalTokens.fieldLabel}>Repete a cada</div>

              <div className={createTaskModalTokens.repeatRow}>
                <select
                  className={createTaskModalTokens.repeatSmallInput}
                  value={(form as any).repeatEvery ?? "01"}
                  onChange={(event) => onFieldChange("repeatEvery" as any, event.target.value)}
                >
                  <option value="01">01</option>
                  <option value="02">02</option>
                  <option value="03">03</option>
                  <option value="04">04</option>
                </select>

                <select
                  className={createTaskModalTokens.repeatTypeInput}
                  value={(form as any).repeatType ?? "week"}
                  onChange={(event) => onFieldChange("repeatType" as any, event.target.value)}
                >
                  <option value="day">Dia</option>
                  <option value="week">Semana</option>
                  <option value="month">Mês</option>
                </select>

                <div className={createTaskModalTokens.repeatDaysContainer}>
                  {weekDays.map((day) => {
                    const active = repeatDays.includes(day.value);

                    return (
                      <button
                        key={day.value}
                        type="button"
                        className={[
                          createTaskModalTokens.dayChip,
                          active
                            ? createTaskModalTokens.chipActive
                            : createTaskModalTokens.chipInactive,
                        ].join(" ")}
                        onClick={() => {
                          const nextDays = active
                            ? repeatDays.filter((item) => item !== day.value)
                            : [...repeatDays, day.value];

                          onFieldChange("repeatDays" as any, nextDays as any);
                        }}
                      >
                        {day.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <div className={createTaskModalTokens.grid3}>
            <label className={createTaskModalTokens.fieldLabel}>
              Data inicial
              <input
                type="date"
                className={createTaskModalTokens.fieldInput}
                value={(form as any).startDate ?? ""}
                onChange={(event) => onFieldChange("startDate" as any, event.target.value)}
              />
            </label>

            <label className={createTaskModalTokens.fieldLabel}>
              Hora inicial
              <input
                type="time"
                className={createTaskModalTokens.fieldInput}
                value={(form as any).startTime ?? ""}
                onChange={(event) => onFieldChange("startTime" as any, event.target.value)}
              />
            </label>

            <label className={createTaskModalTokens.fieldLabel}>
              Hora final
              <input
                type="time"
                className={createTaskModalTokens.fieldInput}
                value={(form as any).endTime ?? ""}
                onChange={(event) => onFieldChange("endTime" as any, event.target.value)}
              />
            </label>
          </div>

          <div className={createTaskModalTokens.grid2}>
            <label className={createTaskModalTokens.fieldLabel}>
              Recompensa (%)
              <input
                type="number"
                min={0}
                max={100}
                className={createTaskModalTokens.fieldInput}
                value={form.rewardLabel}
                onChange={(event) => onFieldChange("rewardLabel", event.target.value)}
                placeholder="00"
              />
            </label>

            <label className={createTaskModalTokens.fieldLabel}>
              Lazer (min)
              <input
                type="number"
                min={0}
                className={createTaskModalTokens.fieldInput}
                value={form.durationLabel}
                onChange={(event) => onFieldChange("durationLabel", event.target.value)}
                placeholder="00"
              />
            </label>
          </div>
        </div>

        <div className={createTaskModalTokens.actions}>
          <button type="button" className={createTaskModalTokens.secondaryButton} onClick={onClose}>
            Cancelar
          </button>

          <button type="submit" className={createTaskModalTokens.primaryButton}>
            Criar tarefa
          </button>
        </div>
      </form>
    </div>
  );
};
