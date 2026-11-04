import { FiX } from "react-icons/fi";
import { formatFinancialAmountInput } from "@business/mappers/financialTransaction.mapper";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";
import type { TTaskFrequency, TTaskPriority, TTaskType } from "../Tasks.types";
import { createTaskModalTokens } from "./CreateTaskModal.tokens";
import type { TCreateTaskModalViewProps } from "./CreateTaskModal.types";

const priorities: Array<{ label: string; value: TTaskPriority }> = [
  { label: "Baixa", value: "low" },
  { label: "Média", value: "medium" },
  { label: "Alta", value: "high" },
];

const taskTypes: Array<{ label: string; value: TTaskType }> = [
  { label: "Eventual", value: "eventual" },
  { label: "Rotina", value: "routine" },
];

const weekDays = [
  { label: "Seg", value: "monday" }, { label: "Ter", value: "tuesday" },
  { label: "Qua", value: "wednesday" }, { label: "Qui", value: "thursday" },
  { label: "Sex", value: "friday" }, { label: "Sáb", value: "saturday" },
  { label: "Dom", value: "sunday" },
];

export const CreateTaskModalConnectedView = ({
  form, onClose, onSubmit, onFieldChange, partners, isSubmitting, error, isEditing,
}: TCreateTaskModalViewProps) => {
  useCloseOnEscape(onClose);
  const chipClass = (active: boolean) => [
    createTaskModalTokens.chip,
    active ? createTaskModalTokens.chipActive : createTaskModalTokens.chipInactive,
  ].join(" ");

  const toggle = <T,>(items: T[], item: T) =>
    items.includes(item) ? items.filter(value => value !== item) : [...items, item];

  const maxInterval = form.frequency === "daily" ? 15 : 12;

  return (
    <div className={createTaskModalTokens.overlay} role="presentation" onClick={onClose}>
      <form className={createTaskModalTokens.panel} onClick={event => event.stopPropagation()} onSubmit={onSubmit}>
        <div className={createTaskModalTokens.header}>
          <h2 className={createTaskModalTokens.title}>{isEditing ? "Editar tarefa" : "Nova tarefa"}</h2>
          <button type="button" className={createTaskModalTokens.iconButton} onClick={onClose}><FiX /></button>
        </div>

        {error && <p role="alert" className="px-6 text-red-600">{error}</p>}
        <fieldset disabled={isSubmitting} className={createTaskModalTokens.content}>
          <label className={createTaskModalTokens.fieldLabel}>
            Título
            <input required maxLength={255} className={createTaskModalTokens.fieldInput} value={form.title}
              onChange={event => onFieldChange("title", event.target.value)} placeholder="Nome da tarefa" autoFocus />
          </label>

          <div className={createTaskModalTokens.grid2}>
            <div className={createTaskModalTokens.fieldLabel}>
              Tipo
              <div className={createTaskModalTokens.chipGroup}>
                {taskTypes.map(option => <button key={option.value} type="button" className={chipClass(form.type === option.value)}
                  onClick={() => onFieldChange("type", option.value)}>{option.label}</button>)}
              </div>
            </div>

            <div className={createTaskModalTokens.fieldLabel}>
              Prioridade
              <div className={createTaskModalTokens.chipGroup}>
                {priorities.map(option => <button key={option.value} type="button" className={chipClass(form.priority === option.value)}
                  onClick={() => onFieldChange("priority", option.value)}>{option.label}</button>)}
              </div>
            </div>
          </div>

          {form.type === "routine" && <div className={createTaskModalTokens.repeatWrapper}>
            <div className={createTaskModalTokens.fieldLabel}>Repete a cada</div>
            <div className={createTaskModalTokens.repeatRow}>
              <select className={createTaskModalTokens.repeatSmallInput} value={form.interval}
                onChange={event => onFieldChange("interval", event.target.value)}>
                {Array.from({ length: maxInterval }, (_, index) => index + 1).map(value =>
                  <option key={value} value={String(value)}>{String(value).padStart(2, "0")}</option>)}
              </select>
              <select className={createTaskModalTokens.repeatTypeInput} value={form.frequency}
                onChange={event => onFieldChange("frequency", event.target.value as TTaskFrequency)}>
                <option value="daily">dia(s)</option>
                <option value="weekly">semana(s)</option>
                <option value="monthly">mês(es)</option>
              </select>
            </div>
            {form.frequency === "weekly" && <div className={createTaskModalTokens.repeatDaysContainer}>
              {weekDays.map(day => <button key={day.value} type="button" className={[createTaskModalTokens.dayChip, chipClass(form.weekDays.includes(day.value))].join(" ")}
                onClick={() => onFieldChange("weekDays", toggle(form.weekDays, day.value))}>{day.label}</button>)}
            </div>}
          </div>}

          <div className={createTaskModalTokens.grid4}>
            <label className={createTaskModalTokens.fieldLabel}>Início
              <input type="datetime-local" required className={createTaskModalTokens.fieldInput} value={form.startDate}
                onChange={event => onFieldChange("startDate", event.target.value)} />
            </label>
            <label className={createTaskModalTokens.fieldLabel}>Prazo final
              <input type="datetime-local" className={createTaskModalTokens.fieldInput} value={form.expiryDate}
                onChange={event => onFieldChange("expiryDate", event.target.value)} />
            </label>
            {form.type === "eventual" ? <label className={createTaskModalTokens.fieldLabel}>Recompensa (R$)
              <input type="text" inputMode="numeric" className={createTaskModalTokens.fieldInput} value={form.value}
                onChange={event => onFieldChange("value", formatFinancialAmountInput(event.target.value))} placeholder="R$ 0,00" />
            </label> : <label className={createTaskModalTokens.fieldLabel}>Recompensa (%)
              <input type="number" min={0} max={100} step="0.01" className={createTaskModalTokens.fieldInput} value={form.percentage}
                onChange={event => onFieldChange("percentage", event.target.value)} placeholder="0" />
            </label>}
            <label className={createTaskModalTokens.fieldLabel}>Tempo (min)
              <input type="number" min={0} step={1} className={createTaskModalTokens.fieldInput} value={form.timeInMinutes}
                onChange={event => onFieldChange("timeInMinutes", event.target.value)} placeholder="0" />
            </label>
          </div>

          {!isEditing && partners.length > 0 && <div className={createTaskModalTokens.repeatWrapper}>
            <div className={createTaskModalTokens.fieldLabel}>Validação de parceiros</div>
            <p className="text-xs text-[var(--md-sys-color-on-surface-variant)]">Todos os parceiros selecionados precisam aprovar para concluir.</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {partners.map(partner => <button key={partner.partnerInvitationId} type="button"
                className={chipClass(form.partnerApproverIds.includes(partner.inviteeId))}
                onClick={() => onFieldChange("partnerApproverIds", toggle(form.partnerApproverIds, partner.inviteeId))}>
                {partner.inviteeName}
              </button>)}
            </div>
          </div>}
        </fieldset>

        <div className={createTaskModalTokens.actions}>
          <button type="button" className={createTaskModalTokens.secondaryButton} onClick={onClose}>Cancelar</button>
          <button disabled={isSubmitting} type="submit" className={createTaskModalTokens.primaryButton}>
            {isSubmitting ? "Salvando..." : isEditing ? "Salvar alterações" : "Criar tarefa"}
          </button>
        </div>
      </form>
    </div>
  );
};
