import { FiX } from "react-icons/fi";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";
import { distributeValuesModalTokens } from "./DistributeValuesModal.tokens";
import { useDistributeValuesModalController } from "./DistributeValuesModal.controller";
import { formatFinancialAmountInput, formatFinancialCurrency as formatCurrency } from "@business/mappers/financialTransaction.mapper";

export const DistributeValuesModal = () => {
  const {
    isOpen,
    isLoading, isSubmitting, isValid, unallocated, committed, moneyBoxCommitted, goalsCommitted, onChangeAmount,
    items,
    distributionMode,
    onChangePercent,
    onChangeDistributionMode,
    onClose,
    onSubmit,
  } = useDistributeValuesModalController();

  useCloseOnEscape(onClose, isOpen);

  if (!isOpen) return null;

  const segmentedClass = (active: boolean) =>
    [
      distributeValuesModalTokens.segmentedItem,
      active
        ? distributeValuesModalTokens.segmentedItemActive
        : distributeValuesModalTokens.segmentedItemInactive,
    ].join(" ");

  return (
    <div
      className={distributeValuesModalTokens.overlay}
      role="presentation"
      onClick={onClose}
    >
      <form
        className={distributeValuesModalTokens.panel}
        onClick={(event) => event.stopPropagation()}
        onSubmit={onSubmit}
      >
        <div className={distributeValuesModalTokens.header}>
          <h2 className={distributeValuesModalTokens.title}>Distribuir saldo</h2>

          <button
            type="button"
            className={distributeValuesModalTokens.iconButton}
            onClick={onClose}
          >
            <FiX />
          </button>
        </div>

        <div className={distributeValuesModalTokens.availableRow}>
          <span className={distributeValuesModalTokens.availableLabel}>
            Valor disponivel para distribuicao
          </span>

          <strong className={distributeValuesModalTokens.availableValue}>
            {formatCurrency(unallocated)}
          </strong>
        </div>
        {committed > 0 && (
          <p className={distributeValuesModalTokens.committedLabel}>
            Comprometido: {formatCurrency(moneyBoxCommitted)} na Caixinha · {formatCurrency(goalsCommitted)} em metas.
          </p>
        )}

        <fieldset disabled={isLoading || isSubmitting}>
        <div className={distributeValuesModalTokens.segmentedRoot}>
          <button
            type="button"
            className={segmentedClass(distributionMode === "free")}
            onClick={() => onChangeDistributionMode("free")}
          >
            Distribuicao livre
          </button>

          <button
            type="button"
            className={segmentedClass(distributionMode === "equal")}
            onClick={() => onChangeDistributionMode("equal")}
          >
            Distribuir valor total igualmente
          </button>
        </div>

        <div className={distributeValuesModalTokens.content}>
          {items.map((item) => (
            <div key={item.key} className={distributeValuesModalTokens.fieldLabel}>
              {item.title}

              <div className={distributeValuesModalTokens.distributionRow}>
                <input
                  type="text"
                  inputMode="numeric"
                  className={`${distributeValuesModalTokens.fieldInput} text-left`}
                  value={formatCurrency(Number(item.amount ?? 0))}
                  placeholder="R$ 0,00"
                  required
                  onChange={event => onChangeAmount(item.key, formatFinancialAmountInput(event.target.value))}
                />

                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    max={100} step="0.01"
                    className={`${distributeValuesModalTokens.percentageInput} pr-6`}
                    value={item.percent}
                    onChange={(event) => onChangePercent(item.key, event.target.value)}
                    placeholder="0"
                  />

                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[var(--md-sys-color-on-surface-variant)]">
                    %
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        </fieldset>
        <div className={distributeValuesModalTokens.actions}>
          <button
            type="button"
            className={distributeValuesModalTokens.secondaryButton}
            onClick={onClose}
          >
            Cancelar
          </button>

          <button disabled={isLoading || isSubmitting || !isValid} type="submit" className={distributeValuesModalTokens.primaryButton}>
            {isSubmitting ? "Salvando..." : "Salvar distribuição"}
          </button>
        </div>
      </form>
    </div>
  );
};
