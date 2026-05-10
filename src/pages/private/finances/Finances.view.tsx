import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import HeaderTopActions from "@src/components/headerTopActions/HeaderTopActions";
import PageContentShell from "@src/components/pageContentShell/PageContentShell";
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiDollarSign,
} from "react-icons/fi";

import {
  TransactionsList,
  TransactionsToolbar,
} from "../transactions/Transactions.widgets";

import { useFinancesController } from "./Finances.controller";
import { financesTokens } from "./Finances.tokens";

import {
  CategoryGrid,
  ExpenseTrendLine,
  FinanceSectionCard,
  FinanceStatCard,
  IncomeExpenseBars,
  RangeSegmented,
} from "./Finances.widgets";
import { openDistributeValuesModal } from "./distributeValuesModal";

export const FinancesView = ({
  isLoading,
  selectedRange,
  onRangeChange,
  summary,
  incomeVsExpenses,
  expenseTrend,
  categories,
  transactions,
}: ReturnType<typeof useFinancesController>) => {
  return (
    <div className={financesTokens.pageBackground}>
      <Container>
        <Header
          title=""
          pageRoad={[]}
          rightExtras={<HeaderTopActions />}
        />

        <Content isLoading={isLoading}>
          <PageContentShell
            className="pt-2"
            contentClassName="max-w-[1080px]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="pt-0.5">
                <div className={financesTokens.title}>
                  Finanças
                </div>

                <div className={`mt-1 ${financesTokens.subtitle}`}>
                  Categorias, orçamento e resumos
                </div>
              </div>

              <button
                type="button"
                className={financesTokens.primaryActionButton}
                onClick={openDistributeValuesModal}
              >
                Distribuir valores
              </button>
            </div>

            <div className="pt-0.5">
              <RangeSegmented
                value={selectedRange}
                onChange={onRangeChange}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <FinanceStatCard
                title="Saldo total disponível"
                value={summary?.balanceFormatted ?? "R$ 3.310,00"}
                accent
                icon={<FiDollarSign />}
              />

              <FinanceStatCard
                title="Receitas"
                value={summary?.incomeFormatted ?? "R$ 6.300,00"}
                tone="positive"
                icon={<FiArrowUpRight />}
              />

              <FinanceStatCard
                title="Despesas"
                value={summary?.expensesFormatted ?? "R$ 2.990,00"}
                tone="negative"
                icon={<FiArrowDownRight />}
              />
            </div>

            <FinanceSectionCard title="Categorias de gastos">
              <CategoryGrid items={categories} />
            </FinanceSectionCard>

            <div className="flex flex-col gap-4">
              <div className="pt-0.5">
                <div className={financesTokens.title}>
                  Transações
                </div>

                <div className={`mt-1 ${financesTokens.subtitle}`}>
                  Gerencie suas receitas e despesas documentando tudo aqui
                </div>
              </div>

              <TransactionsToolbar
                search={transactions.search}
                onSearchChange={transactions.setSearch}
                selectedStatus={transactions.selectedStatus}
                onStatusChange={transactions.setSelectedStatus}
              />

              <TransactionsList
                transactions={transactions.transactions}
              />
            </div>
          </PageContentShell>
        </Content>
      </Container>
    </div>
  );
};
