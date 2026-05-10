import { FiX } from "react-icons/fi";
import { distributeValuesModalTokens } from "./DistributeValuesModal.tokens";
import { useDistributeValuesModalController } from "./DistributeValuesModal.controller";

const formatCurrency = (value: string) => {
  const amount = Number(value.replace(/\./g, "").replace(",", "."));

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number.isFinite(amount) ? amount : 0);
};

export const DistributeValuesModal = () => {
  const {
    isOpen,
    amount,
    items,
    onChangePercent,
    onClose,
    onSubmit,
  } = useDistributeValuesModalController();

  if (!isOpen) return null;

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
          <h2 className={distributeValuesModalTokens.title}>
            Distribuir saldo
          </h2>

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
            Valor disponível para distribuição
          </span>

          <strong className={distributeValuesModalTokens.availableValue}>
            {formatCurrency(amount)}
          </strong>
        </div>

        <div className={distributeValuesModalTokens.segmentedRoot}>
          <button
            type="button"
            className={[
              distributeValuesModalTokens.segmentedItem,
              distributeValuesModalTokens.segmentedItemActive,
            ].join(" ")}
          >
            Distribuição livre
          </button>

          <button
            type="button"
            className={[
              distributeValuesModalTokens.segmentedItem,
              distributeValuesModalTokens.segmentedItemInactive,
            ].join(" ")}
          >
            Distribuir valor total igualmente
          </button>
        </div>

        <div className={distributeValuesModalTokens.content}>
          {items.map((item) => (
            <div
              key={item.key}
              className={distributeValuesModalTokens.fieldLabel}
            >
              {item.title}

              <div
                className={
                  distributeValuesModalTokens.distributionRow
                }
              >
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  className={distributeValuesModalTokens.fieldInput}
                  value={item.amount ?? ""}
                  placeholder="R$ 00,00"
                  readOnly
                />

                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    max={100}
                    className={`${distributeValuesModalTokens.percentageInput} pr-6`}
                    value={item.percent}
                    onChange={(event) =>
                      onChangePercent(
                        item.key,
                        event.target.value
                      )
                    }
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

        <div className={distributeValuesModalTokens.actions}>
          <button
            type="button"
            className={
              distributeValuesModalTokens.secondaryButton
            }
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className={
              distributeValuesModalTokens.primaryButton
            }
          >
            Distribuir
          </button>
        </div>
      </form>
    </div>
  );
};