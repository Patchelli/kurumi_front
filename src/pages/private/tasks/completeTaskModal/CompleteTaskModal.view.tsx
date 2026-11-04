import { FiX } from "react-icons/fi";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";
import { completeTaskModalTokens } from "./CompleteTaskModal.tokens";
import { TCompleteTaskModalViewProps } from "./CompleteTaskModal.types";

export const CompleteTaskModalView = ({
  task,
  form,
  onClose,
  onSubmit,
  onFieldChange,
  isSubmitting,
  error,
  goals,
}: TCompleteTaskModalViewProps) => {
  const selectedRewardType = form.selectedRewardType;
  useCloseOnEscape(onClose);

  return (
    <div className={completeTaskModalTokens.overlay} role="presentation" onClick={onClose}>
      <form
        className={completeTaskModalTokens.panel}
        onClick={(event) => event.stopPropagation()}
        onSubmit={onSubmit}
      >
        <div className={completeTaskModalTokens.header}>
          <h2 className={completeTaskModalTokens.title}>Tarefa concluída</h2>

          <button type="button" className={completeTaskModalTokens.iconButton} onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className={completeTaskModalTokens.content}>
          <label className={completeTaskModalTokens.fieldLabel}>
            Tarefa
            <input className={completeTaskModalTokens.fieldInput} value={task.title} readOnly />
          </label>

          <div className={completeTaskModalTokens.fieldLabel}>
            Escolha sua recompensa

            <div className={completeTaskModalTokens.chipGroup}>
              {task.canChooseMoney && <button
                type="button"
                className={[
                  completeTaskModalTokens.chip,
                  selectedRewardType === "money"
                    ? completeTaskModalTokens.chipActive
                    : completeTaskModalTokens.chipInactive,
                ].join(" ")}
                onClick={() => onFieldChange("selectedRewardType", "money")}
              >
                {task.moneyLabel}
              </button>
              }

              {task.canChooseTime && <button
                type="button"
                className={[
                  completeTaskModalTokens.chip,
                  selectedRewardType === "time"
                    ? completeTaskModalTokens.chipActive
                    : completeTaskModalTokens.chipInactive,
                ].join(" ")}
                onClick={() => onFieldChange("selectedRewardType", "time")}
              >
                {task.durationLabel}
              </button>
              }
            </div>
            {error && <span className="text-[12px] text-[var(--md-sys-color-error)]">{error}</span>}
          </div>

          <div className={completeTaskModalTokens.fieldLabel}>
            Destino da recompensa
            <div className={completeTaskModalTokens.chipGroup}>
              <button type="button" className={[completeTaskModalTokens.chip, form.destination === "wallet" ? completeTaskModalTokens.chipActive : completeTaskModalTokens.chipInactive].join(" ")} onClick={() => onFieldChange("destination", "wallet")}>
                Receber na Caixinha
              </button>
              <button type="button" className={[completeTaskModalTokens.chip, form.destination === "goal" ? completeTaskModalTokens.chipActive : completeTaskModalTokens.chipInactive].join(" ")} onClick={() => onFieldChange("destination", "goal")}>
                Enviar para meta
              </button>
            </div>
          </div>

          {form.destination === "goal" && (
            <label className={completeTaskModalTokens.fieldLabel}>
              Meta de destino
              <select className={completeTaskModalTokens.fieldInput} value={form.goalId ?? ""} onChange={(event) => onFieldChange("goalId", event.target.value ? Number(event.target.value) : undefined)}>
                <option value="">Selecione uma meta...</option>
                {goals.filter(goal => goal.type === selectedRewardType).map(goal => <option key={goal.goalId} value={goal.goalId}>{goal.title}</option>)}
              </select>
            </label>
          )}
        </div>

        <div className={completeTaskModalTokens.actions}>
          <button
            type="button"
            className={completeTaskModalTokens.secondaryButton}
            onClick={onClose}
          >
            Cancelar
          </button>

          <button type="submit" className={completeTaskModalTokens.primaryButton} disabled={isSubmitting}>
            {isSubmitting
              ? "Registrando..."
              : form.destination === "goal"
                ? "Enviar para meta"
                : "Receber recompensa"}
          </button>
        </div>
      </form>
    </div>
  );
};
