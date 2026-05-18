import { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import { TGoalItem } from "../Goals.controller";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";
import { goalDetailModalTokens } from "./GoalDetailModal.tokens";

type TGoalDetailModalProps = {
  goal: TGoalItem | null;
  onClose: () => void;
};

const categoryTitle: Record<TGoalItem["category"], string> = {
  financial: "Meta financeira",
  leisure: "Meta de lazer",
};

type TGoalTransactionMode = "save" | "redeem";

export const GoalDetailModal = ({ goal, onClose }: TGoalDetailModalProps) => {
  const [transactionMode, setTransactionMode] =
    useState<TGoalTransactionMode>("save");

  useEffect(() => {
    if (goal) {
      setTransactionMode("save");
    }
  }, [goal?.id]);

  useCloseOnEscape(onClose, Boolean(goal));

  if (!goal) return null;

  const isFinancial = goal.category === "financial";
  const actionLabel = transactionMode === "save" ? "Guardar" : "Resgatar";
  const saveLabel = isFinancial ? "Guardar dinheiro" : "Guardar tempo";
  const redeemLabel = isFinancial ? "Resgatar dinheiro" : "Resgatar tempo";

  return (
    <div
      className={goalDetailModalTokens.overlay}
      role="presentation"
      onClick={onClose}
    >
      <div
        className={goalDetailModalTokens.panel}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={goalDetailModalTokens.header}>
          <h2 className={goalDetailModalTokens.title}>
            {categoryTitle[goal.category]}
          </h2>

          <button
            type="button"
            className={goalDetailModalTokens.iconButton}
            onClick={onClose}
          >
            <FiX />
          </button>
        </div>

        <div className={goalDetailModalTokens.content}>
          <div className={goalDetailModalTokens.fieldWrapper}>
            <span className={goalDetailModalTokens.fieldLabel}>Meta</span>

            <input
              className={goalDetailModalTokens.fieldInput}
              value={goal.title}
              readOnly
            />
          </div>

          <div className={goalDetailModalTokens.fieldWrapper}>
            <span className={goalDetailModalTokens.fieldLabel}>
              Transação
            </span>

            <div className={goalDetailModalTokens.chipGroup}>
              <button
                type="button"
                className={[
                  goalDetailModalTokens.chip,
                  transactionMode === "save"
                    ? goalDetailModalTokens.chipActive
                    : goalDetailModalTokens.chipInactive,
                ].join(" ")}
                onClick={() => setTransactionMode("save")}
              >
                {saveLabel}
              </button>

              <button
                type="button"
                className={[
                  goalDetailModalTokens.chip,
                  transactionMode === "redeem"
                    ? goalDetailModalTokens.chipActive
                    : goalDetailModalTokens.chipInactive,
                ].join(" ")}
                onClick={() => setTransactionMode("redeem")}
              >
                {redeemLabel}
              </button>
            </div>
          </div>

          <div className={goalDetailModalTokens.fieldWrapper}>
            <span className={goalDetailModalTokens.fieldLabel}>
              Digite o valor que você deseja ({isFinancial ? "R$" : "min"})
            </span>

            <input
              className={goalDetailModalTokens.fieldInput}
              defaultValue={isFinancial ? "200,00" : "20"}
            />
          </div>

          <div className={goalDetailModalTokens.quickValues}>
            <button type="button" className={goalDetailModalTokens.quickValue}>
              + {isFinancial ? "R$ 10,00" : "10 min"}
            </button>

            <button type="button" className={goalDetailModalTokens.quickValue}>
              + {isFinancial ? "R$ 50,00" : "30 min"}
            </button>

            <button type="button" className={goalDetailModalTokens.quickValue}>
              {goal.currentLabel}
            </button>
          </div>
        </div>

        <div className={goalDetailModalTokens.actions}>
          <button
            type="button"
            className={goalDetailModalTokens.secondaryButton}
            onClick={onClose}
          >
            cancelar
          </button>

          <button
            type="button"
            className={goalDetailModalTokens.primaryButton}
            onClick={onClose}
          >
            {actionLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
