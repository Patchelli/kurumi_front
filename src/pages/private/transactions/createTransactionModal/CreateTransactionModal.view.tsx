import { FiX } from "react-icons/fi";
import {
  TCreateTransactionStatus,
  TTransactionKind,
} from "../Transactions.controller";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";
import { formatFinancialAmountInput } from "@business/mappers/financialTransaction.mapper";
import { createTransactionModalTokens } from "./CreateTransactionModal.tokens";
import { TCreateTransactionModalViewProps } from "./CreateTransactionModal.types";

const kindOptions: Array<{ label: string; value: TTransactionKind }> = [
  { label: "Receita", value: "income" },
  { label: "Despesa", value: "expense" },
];

const statusOptions: Array<{ label: string; value: TCreateTransactionStatus }> = [
  { label: "Pago", value: "paid" },
  { label: "A pagar", value: "to_pay" },
  { label: "Atrasado", value: "late" },
];

const categoryOptions = [
  "Alimentacao",
  "Moradia",
  "Transporte",
  "Saude",
  "Lazer",
  "Renda",
];

export const CreateTransactionModalView = ({
  form,
  onClose,
  onSubmit,
  onFieldChange,
  isSubmitting, isEditing, error,
}: TCreateTransactionModalViewProps) => {
  useCloseOnEscape(onClose);

  return (
    <div
      className={createTransactionModalTokens.overlay}
      role="presentation"
      onClick={onClose}
    >
      <form
        className={createTransactionModalTokens.panel}
        onClick={(event) => event.stopPropagation()}
        onSubmit={onSubmit}
      >
        <div className={createTransactionModalTokens.header}>
          <h2 className={createTransactionModalTokens.title}>{isEditing ? "Editar transação" : "Nova transação"}</h2>

          <button
            type="button"
            className={createTransactionModalTokens.iconButton}
            onClick={onClose}
          >
            <FiX />
          </button>
        </div>

        {error && <p role="alert" className="px-6 text-red-600">{error}</p>}
        <fieldset disabled={isSubmitting} className={createTransactionModalTokens.content}>
          <div className={createTransactionModalTokens.fieldLabel}>
            Tipo
            <div className={createTransactionModalTokens.chipGroup}>
              {kindOptions.map((option) => {
                const active = form.kind === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    className={[
                      createTransactionModalTokens.chip,
                      active
                        ? createTransactionModalTokens.chipActive
                        : createTransactionModalTokens.chipInactive,
                    ].join(" ")}
                    onClick={() => onFieldChange("kind", option.value)}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <label className={createTransactionModalTokens.fieldLabel}>
            Título
            <input
              className={createTransactionModalTokens.fieldInput}
              value={form.title}
              onChange={(event) => onFieldChange("title", event.target.value)}
              placeholder="Nome da transação"
              required maxLength={255}
              autoFocus
            />
          </label>

          <label className={createTransactionModalTokens.fieldLabel}>
            Categoria
            <input required maxLength={100} list="financial-categories"
              className={createTransactionModalTokens.fieldInput} value={form.category}
              onChange={event => onFieldChange("category", event.target.value)} placeholder="Escolha ou escreva uma categoria" />
            <datalist id="financial-categories">
              {categoryOptions.map(category => <option key={category} value={category} />)}
            </datalist>
          </label>

          <div className={createTransactionModalTokens.gridValueDate}>
            <label className={createTransactionModalTokens.fieldLabel}>
              Valor (R$)
              <input
                type="text"
                inputMode="numeric"
                required
                className={`${createTransactionModalTokens.fieldInput} text-left`}
                value={form.amount}
                onChange={(event) => onFieldChange("amount", formatFinancialAmountInput(event.target.value))}
                placeholder="R$ 0,00"
              />
            </label>

            <label className={createTransactionModalTokens.fieldLabel}>
              Data
              <input
                type="date" required
                className={createTransactionModalTokens.fieldInput}
                value={form.date}
                onChange={(event) => onFieldChange("date", event.target.value)}
              />
            </label>
          </div>

          <div className={createTransactionModalTokens.gridStatusRecurring}>
            <label className={createTransactionModalTokens.fieldLabel}>
              Status
              <select
                className={createTransactionModalTokens.selectInput}
                value={form.status}
                onChange={(event) =>
                  onFieldChange(
                    "status",
                    event.target.value as TCreateTransactionStatus
                  )
                }
              >
                <option value="">Selecione...</option>
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className={createTransactionModalTokens.checkboxLabel}>
              <input
                type="checkbox"
                className={createTransactionModalTokens.checkbox}
                checked={form.recurring}
                onChange={(event) =>
                  onFieldChange("recurring", event.target.checked)
                }
              />
              Recorrente mensal
            </label>
          </div>

          {form.kind === "expense" && form.status === "paid" && !form.recurring && (
            <label className={createTransactionModalTokens.checkboxLabel}>
              <input
                type="checkbox"
                className={createTransactionModalTokens.checkbox}
                checked={form.useMoneyBox}
                onChange={(event) => onFieldChange("useMoneyBox", event.target.checked)}
              />
              Usar saldo da Caixinha
            </label>
          )}
        </fieldset>

        <div className={createTransactionModalTokens.actions}>
          <button
            type="button"
            className={createTransactionModalTokens.secondaryButton}
            onClick={onClose}
          >
            Cancelar
          </button>

          <button disabled={isSubmitting} type="submit" className={createTransactionModalTokens.primaryButton}>
            {isSubmitting ? "Salvando..." : isEditing ? "Salvar" : "Adicionar"}
          </button>
        </div>
      </form>
    </div>
  );
};
