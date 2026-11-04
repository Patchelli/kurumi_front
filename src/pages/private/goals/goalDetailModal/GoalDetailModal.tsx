import { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import { TGoalItem } from "../Goals.controller";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";
import { goalDetailModalTokens } from "./GoalDetailModal.tokens";
import { formatFinancialAmountInput } from "@business/mappers/financialTransaction.mapper";

type TGoalDetailModalProps = {
  goal: TGoalItem | null;
  sourceBalances: Record<"leisure" | "reserve" | "bonus" | "unallocated", number>;
  onClose: () => void;
  onTransaction: (goal: TGoalItem, amount: string, redeem: boolean, moneySource?: "leisure" | "reserve" | "bonus" | "unallocated", moneyDestination?: "moneyBox" | "leisure" | "reserve" | "bonus" | "unallocated") => Promise<void>;
  onUpdate: (goal: TGoalItem, title: string, description: string, targetValue: string) => Promise<void>;
};

const categoryTitle: Record<TGoalItem["category"], string> = {
  financial: "Meta financeira",
  leisure: "Meta de lazer",
};

type TGoalTransactionMode = "save" | "redeem";

export const GoalDetailModal = ({ goal, sourceBalances, onClose, onTransaction, onUpdate }: TGoalDetailModalProps) => {
  const [transactionMode, setTransactionMode] =
    useState<TGoalTransactionMode>("save");
  const [amount, setAmount] = useState("");
  const [moneySource, setMoneySource] = useState<"leisure" | "reserve" | "bonus" | "unallocated">("leisure");
  const [moneyDestination, setMoneyDestination] = useState<"moneyBox" | "leisure" | "reserve" | "bonus" | "unallocated">("moneyBox");
  const [isSubmitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [targetValue, setTargetValue] = useState("");

  useEffect(() => {
    if (goal) {
      setTransactionMode("save");
      setTitle(goal.title);
      setDescription(goal.description ?? "");
      setTargetValue(goal.targetLabel);
    }
  }, [goal?.id]);

  useCloseOnEscape(onClose, Boolean(goal));

  if (!goal) return null;

  const isFinancial = goal.category === "financial";
  const actionLabel = transactionMode === "save" ? "Guardar" : "Resgatar";
  const saveLabel = isFinancial ? "Guardar dinheiro" : "Guardar tempo";
  const redeemLabel = isFinancial ? "Resgatar dinheiro" : "Resgatar tempo";
  const submit = async () => {
    if (isSubmitting) return;
    setSubmitting(true); setError("");
    try {
      await onUpdate(goal, title, description, targetValue);
      if (amount) await onTransaction(goal, amount, transactionMode === "redeem", isFinancial && transactionMode === "save" ? moneySource : undefined, isFinancial && transactionMode === "redeem" ? moneyDestination : undefined);
      onClose();
    }
    catch { setError("Não foi possível registrar a movimentação."); }
    finally { setSubmitting(false); }
  };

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
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>

          <div className={goalDetailModalTokens.fieldWrapper}>
            <span className={goalDetailModalTokens.fieldLabel}>Valor alvo ({isFinancial ? "R$" : "min"})</span>
            <input className={goalDetailModalTokens.fieldInput} value={targetValue} onChange={(event) => setTargetValue(isFinancial ? formatFinancialAmountInput(event.target.value) : event.target.value)} />
          </div>

          <div className={goalDetailModalTokens.fieldWrapper}>
            <span className={goalDetailModalTokens.fieldLabel}>Mensagem</span>
            <textarea className={goalDetailModalTokens.fieldInput} value={description} onChange={(event) => setDescription(event.target.value)} />
          </div>

          {isFinancial && transactionMode === "save" && (
            <div className={goalDetailModalTokens.fieldWrapper}>
              <span className={goalDetailModalTokens.fieldLabel}>Origem do valor</span>
              <div className={goalDetailModalTokens.chipGroup}>
                {([
                  ["leisure", "Lazer"], ["reserve", "Reserva"], ["bonus", "Bônus"], ["unallocated", "Não alocado"],
                ] as const).map(([value, label]) => (
                  <button key={value} type="button" onClick={() => setMoneySource(value)} className={[goalDetailModalTokens.chip, moneySource === value ? goalDetailModalTokens.chipActive : goalDetailModalTokens.chipInactive].join(" ")}>
                    {label} · R$ {sourceBalances[value].toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isFinancial && transactionMode === "redeem" && (
            <div className={goalDetailModalTokens.fieldWrapper}>
              <span className={goalDetailModalTokens.fieldLabel}>Destino do resgate</span>
              <div className={goalDetailModalTokens.chipGroup}>
                {([ ["moneyBox", "Caixinha"], ["leisure", "Lazer"], ["reserve", "Reserva"], ["bonus", "Bônus"], ["unallocated", "Não alocado"] ] as const).map(([value, label]) => (
                  <button key={value} type="button" onClick={() => setMoneyDestination(value)} className={[goalDetailModalTokens.chip, moneyDestination === value ? goalDetailModalTokens.chipActive : goalDetailModalTokens.chipInactive].join(" ")}>{label}</button>
                ))}
              </div>
            </div>
          )}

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
              value={amount}
              onChange={(event) => setAmount(isFinancial ? formatFinancialAmountInput(event.target.value) : event.target.value)}
            />
          </div>

          <div className={goalDetailModalTokens.quickValues}>
            <button type="button" className={goalDetailModalTokens.quickValue} onClick={() => setAmount(isFinancial ? formatFinancialAmountInput("1000") : "10")}>
              + {isFinancial ? "R$ 10,00" : "10 min"}
            </button>

            <button type="button" className={goalDetailModalTokens.quickValue} onClick={() => setAmount(isFinancial ? formatFinancialAmountInput("5000") : "30")}>
              + {isFinancial ? "R$ 50,00" : "30 min"}
            </button>

            <button type="button" className={goalDetailModalTokens.quickValue} onClick={() => setAmount(isFinancial ? formatFinancialAmountInput(goal.currentLabel) : goal.currentLabel.replace(/\D/g, ""))}>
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
            onClick={() => void submit()}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Salvando..." : actionLabel}
          </button>
          {error && <span className="text-[12px] text-[var(--md-sys-color-error)]">{error}</span>}
        </div>
      </div>
    </div>
  );
};
