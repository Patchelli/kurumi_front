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
}: TCompleteTaskModalViewProps) => {
  const selectedRewardType = (form as any).selectedRewardType ?? "money";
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
              <button
                type="button"
                className={[
                  completeTaskModalTokens.chip,
                  selectedRewardType === "money"
                    ? completeTaskModalTokens.chipActive
                    : completeTaskModalTokens.chipInactive,
                ].join(" ")}
                onClick={() => onFieldChange("selectedRewardType" as any, "money" as any)}
              >
                {form.rewardLabel || "R$ 0,00"}
              </button>

              <button
                type="button"
                className={[
                  completeTaskModalTokens.chip,
                  selectedRewardType === "time"
                    ? completeTaskModalTokens.chipActive
                    : completeTaskModalTokens.chipInactive,
                ].join(" ")}
                onClick={() => onFieldChange("selectedRewardType" as any, "time" as any)}
              >
                {form.durationLabel || "0 min"}
              </button>
            </div>
          </div>
        </div>

        <div className={completeTaskModalTokens.actions}>
          <button
            type="button"
            className={completeTaskModalTokens.secondaryButton}
            onClick={onClose}
          >
            Enviar para meta
          </button>

          <button type="submit" className={completeTaskModalTokens.primaryButton}>
            Receber recompensa
          </button>
        </div>
      </form>
    </div>
  );
};
