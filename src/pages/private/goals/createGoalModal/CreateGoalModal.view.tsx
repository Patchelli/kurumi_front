import { FiX } from "react-icons/fi";
import { TGoalCategory } from "../Goals.controller";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";
import { createGoalModalTokens } from "./CreateGoalModal.tokens";
import { TCreateGoalModalViewProps } from "./CreateGoalModal.types";
import { formatFinancialAmountInput } from "@business/mappers/financialTransaction.mapper";

const categoryOptions: Array<{ label: string; value: TGoalCategory }> = [
  { label: "Financeira", value: "financial" },
  { label: "Lazer", value: "leisure" },
];

export const CreateGoalModalView = ({
  form,
  onClose,
  onSubmit,
  onFieldChange,
}: TCreateGoalModalViewProps) => {
  const valueSuffix = form.category === "financial" ? "R$" : "min";
  useCloseOnEscape(onClose);

  return (
    <div
      className={createGoalModalTokens.overlay}
      onClick={onClose}
    >
      <form
        className={createGoalModalTokens.panel}
        onClick={(event) => event.stopPropagation()}
        onSubmit={onSubmit}
      >
        <div className={createGoalModalTokens.header}>
          <h2 className={createGoalModalTokens.title}>
            Nova meta
          </h2>

          <button
            type="button"
            className={createGoalModalTokens.iconButton}
            onClick={onClose}
          >
            <FiX />
          </button>
        </div>

        <div className={createGoalModalTokens.content}>
          <div className={createGoalModalTokens.fieldWrapper}>
            <span className={createGoalModalTokens.fieldLabel}>
              Título
            </span>

            <input
              className={createGoalModalTokens.fieldInput}
              value={form.title}
              onChange={(event) =>
                onFieldChange("title", event.target.value)
              }
              placeholder="Nome da meta"
            />
          </div>

          <div className={createGoalModalTokens.fieldWrapper}>
            <span className={createGoalModalTokens.fieldLabel}>
              Tipo
            </span>

            <div className={createGoalModalTokens.chipGroup}>
              {categoryOptions.map((option) => {
                const active = form.category === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    className={[
                      createGoalModalTokens.chip,
                      active
                        ? createGoalModalTokens.chipActive
                        : createGoalModalTokens.chipInactive,
                    ].join(" ")}
                    onClick={() =>
                      onFieldChange("category", option.value)
                    }
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={createGoalModalTokens.fieldWrapper}>
            <span className={createGoalModalTokens.fieldLabel}>
              Valor alvo ({valueSuffix})
            </span>

            <input
              type="text"
              className={createGoalModalTokens.fieldInput}
              value={form.targetValue}
              onChange={(event) =>
                onFieldChange("targetValue", form.category === "financial" ? formatFinancialAmountInput(event.target.value) : event.target.value)
              }
              placeholder="00,00"
            />
          </div>

          <div className={createGoalModalTokens.fieldWrapper}>
            <span className={createGoalModalTokens.fieldLabel}>
              Mensagem
            </span>

            <textarea
              className={createGoalModalTokens.textarea}
              value={form.description ?? ""}
              onChange={(event) =>
                onFieldChange("description", event.target.value)
              }
              placeholder='Deixe uma mensagem para seu "eu" do futuro...'
            />
          </div>
        </div>

        <div className={createGoalModalTokens.actions}>
          <button
            type="button"
            className={createGoalModalTokens.secondaryButton}
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className={createGoalModalTokens.primaryButton}
          >
            Criar meta
          </button>
        </div>
      </form>
    </div>
  );
};
