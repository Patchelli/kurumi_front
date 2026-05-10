import { FiEdit2, FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";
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
  onStatusChange,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  selectedStatus: TTransactionStatus;
  onStatusChange: (value: TTransactionStatus) => void;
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

        <select className={transactionsTokens.selectInput} defaultValue="">
          <option value=""> </option>
          <option value="all">Todas as categorias</option>
          <option value="housing">Moradia</option>
          <option value="food">{"Alimenta\u00E7\u00E3o"}</option>
          <option value="transport">Transporte</option>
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
  transactions,
}: {
  transactions: TTransactionItem[];
}) => {
  return (
    <div className={transactionsTokens.list}>
      {transactions.map((item) => {
        const isIncome = item.kind === "income";
        const isPaid = item.status === "paid";
        const isLate = item.status === "late";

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
                  {isPaid ? "Pago" : isLate ? "Atrasado" : "A pagar"}
                </span>

                {item.recurring ? (
                  <span className={transactionsTokens.badgeRecurring}>
                    Recorrente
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
                  <button type="button" className={transactionsTokens.rowAction}>
                    <FiEdit2 />
                  </button>
                  <button type="button" className={transactionsTokens.rowAction}>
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
