import { FiCreditCard, FiEdit2, FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";
import { transactionsTokens } from "./Transactions.tokens";
import {
  TTransactionItem,
  TTransactionsRange,
  TTransactionStatus,
} from "./Transactions.controller";
import { openCreateTransactionModal } from "./createTransactionModal";

export const TransactionsRangeSegmented = ({
  value,
  onChange,
}: {
  value: TTransactionsRange;
  onChange: (value: TTransactionsRange) => void;
}) => {
  const itemClass = (active: boolean) =>
    [
      transactionsTokens.segmentedItem,
      active
        ? transactionsTokens.segmentedItemActive
        : transactionsTokens.segmentedItemInactive,
    ].join(" ");

  return (
    <div className={transactionsTokens.segmentedRoot}>
      <button
        type="button"
        className={itemClass(value === "today")}
        onClick={() => onChange("today")}
      >
        Hoje
      </button>
      <button
        type="button"
        className={itemClass(value === "week")}
        onClick={() => onChange("week")}
      >
        Semana
      </button>
      <button
        type="button"
        className={itemClass(value === "month")}
        onClick={() => onChange("month")}
      >
        {"M\u00EAs"}
      </button>
    </div>
  );
};

export const TransactionsToolbar = ({
  search,
  onSearchChange,
  selectedStatus,
  onStatusChange, categories, selectedCategory, onCategoryChange,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  selectedStatus: TTransactionStatus;
  onStatusChange: (value: TTransactionStatus) => void;
  categories: string[]; selectedCategory: string; onCategoryChange: (value: string) => void;
}) => {
  const tabClass = (active: boolean) =>
    [
      transactionsTokens.statusTab,
      active
        ? transactionsTokens.statusTabActive
        : transactionsTokens.statusTabInactive,
    ].join(" ");

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-end">
        <button
          type="button"
          className={transactionsTokens.primaryButton}
          onClick={openCreateTransactionModal}
        >
          <FiPlus className="text-[13px]" />
          <span>{"Nova transa\u00E7\u00E3o"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2 xl:grid-cols-[minmax(0,1.6fr)_260px_auto]">
        <div className="relative">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[14px] text-[var(--md-sys-color-on-surface-variant)]" />
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={"Buscar transa\u00E7\u00F5es..."}
            className={`${transactionsTokens.searchInput} pl-9`}
          />
        </div>

        <select aria-label="Categoria" className={transactionsTokens.selectInput} value={selectedCategory}
          onChange={event => onCategoryChange(event.target.value)}>
          <option value="">Todas as categorias</option>
          {categories.map(category => <option key={category} value={category}>{category}</option>)}
        </select>

        <div className={`${transactionsTokens.statusTabsRoot} flex-wrap`}>
          <button
            type="button"
            className={tabClass(selectedStatus === "all")}
            onClick={() => onStatusChange("all")}
          >
            Todas
          </button>
          <button
            type="button"
            className={tabClass(selectedStatus === "to_pay")}
            onClick={() => onStatusChange("to_pay")}
          >
            A pagar
          </button>
          <button
            type="button"
            className={tabClass(selectedStatus === "paid")}
            onClick={() => onStatusChange("paid")}
          >
            Pago
          </button>
          <button
            type="button"
            className={tabClass(selectedStatus === "late")}
            onClick={() => onStatusChange("late")}
          >
            Atrasado
          </button>
        </div>
      </div>
    </div>
  );
};

export const TransactionsList = ({
  transactions, onEdit, onDelete, isDeleting,
}: {
  transactions: TTransactionItem[];
  onEdit: (item: TTransactionItem) => void;
  onDelete: (item: TTransactionItem) => Promise<void>;
  isDeleting: boolean;
}) => {
  return (
    <div className={transactionsTokens.list}>
      {transactions.length === 0 && <p className="p-6">Nenhuma transação encontrada.</p>}
      {transactions.map((item) => {
        const isIncome = item.kind === "income";
        const isPaid = item.status === "paid";
        const isLate = item.status === "late";
        const moneyBoxPercent = item.amount > 0 ? Math.round(item.moneyBoxAmount / item.amount * 100) : 0;
        const generalBalancePercent = Math.max(0, 100 - moneyBoxPercent);

        return (
          <div key={item.id} className={transactionsTokens.row}>
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div
                  className={`${transactionsTokens.rowIcon} ${
                    isIncome
                      ? transactionsTokens.rowIconIncome
                      : transactionsTokens.rowIconExpense
                  }`}
                >
                  {isIncome ? "+" : "-"}
                </div>

                <div className="min-w-0 flex-1">
                  <div className={transactionsTokens.rowTitle}>{item.title}</div>
                  <div className={transactionsTokens.rowSubtitle}>
                    <span>{item.description}</span>
                    <span className={transactionsTokens.rowMetaDivider}>•</span>
                    <span>{item.dateLabel}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 md:shrink-0">
                <span
                  className={
                    isPaid
                      ? transactionsTokens.badgePaid
                      : isLate
                        ? transactionsTokens.badgeLate
                        : transactionsTokens.badgeToPay
                  }
                >
                  {item.status === "canceled" ? "Cancelado" : isPaid ? (isIncome ? "Recebido" : "Pago") : isLate ? "Atrasado" : (isIncome ? "A receber" : "A pagar")}
                </span>

                {item.recurring ? (
                  <span className={transactionsTokens.badgeRecurring}>
                    Recorrente
                  </span>
                ) : null}

                {item.moneyBoxAmount > 0 ? (
                  <span className={transactionsTokens.badgeMoneyBox} title={`${item.moneyBoxAmount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} pagos pela Caixinha`}>
                    <FiCreditCard />
                    {generalBalancePercent > 0
                      ? `Caixinha ${moneyBoxPercent}% · Saldo ${generalBalancePercent}%`
                      : `Caixinha ${moneyBoxPercent}%`}
                  </span>
                ) : null}
              </div>

              <div className="flex items-center justify-between gap-3 md:ml-auto md:justify-end">
                <div
                  className={
                    isIncome
                      ? transactionsTokens.amountIncome
                      : transactionsTokens.amountExpense
                  }
                >
                  {item.amountFormatted}
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <button type="button" aria-label={`Editar ${item.title}`} onClick={() => onEdit(item)} disabled={isDeleting} className={transactionsTokens.rowAction}>
                    <FiEdit2 />
                  </button>
                  <button type="button" aria-label={`${item.recurring ? "Interromper recorrência de" : "Excluir"} ${item.title}`} onClick={() => void onDelete(item)} disabled={isDeleting} className={transactionsTokens.rowAction}>
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
