import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import HeaderTopActions from "@src/components/headerTopActions/HeaderTopActions";
import PageContentShell from "@src/components/pageContentShell/PageContentShell";
import { TransactionsList, TransactionsToolbar } from "../transactions/Transactions.widgets";
import { useFinancesController } from "./Finances.controller";
import { financesTokens } from "./Finances.tokens";
import { CategoryGrid, FinanceSectionCard, FinanceStatCard } from "./Finances.widgets";
import { openDistributeValuesModal } from "./distributeValuesModal";
import { formatFinancialCurrency as money } from "@business/mappers/financialTransaction.mapper";

export const FinancesView = ({ isLoading, summary, categories, transactions, error, refreshSummary }: ReturnType<typeof useFinancesController>) => (
  <div className={financesTokens.pageBackground}>
    <Container>
      <Header title="" pageRoad={[]} rightExtras={<HeaderTopActions />} />
      <Content isLoading={isLoading}>
        <PageContentShell className="pt-2" contentClassName="max-w-[1080px]">
          <div className="flex items-start justify-between gap-4">
            <div><h1 className={financesTokens.title}>Finanças</h1>
              <p className={`mt-1 ${financesTokens.subtitle}`}>Receitas, despesas e todos os lançamentos</p></div>
            <button type="button" className={financesTokens.primaryActionButton}
              onClick={openDistributeValuesModal}>Distribuir valores</button>
          </div>
          {error && <p role="alert">{error} <button onClick={() => void refreshSummary()}>Tentar novamente</button></p>}
          {summary && <>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <FinanceStatCard title="Receitas menos despesas" value={money(summary.netBalance)} accent />
              <FinanceStatCard title="Receitas" value={money(summary.totalIncome)} tone="positive" />
              <FinanceStatCard title="Despesas" value={money(summary.totalExpense)} tone="negative" />
            </div>
          </>}
          <FinanceSectionCard title="Categorias de gastos">
            {categories.length ? <CategoryGrid items={categories} /> : <p>Nenhuma despesa cadastrada.</p>}
          </FinanceSectionCard>
          <h2 className={financesTokens.title}>Transações</h2>
          {transactions.error && <p role="alert">{transactions.error} <button onClick={() => void transactions.refresh()}>Tentar novamente</button></p>}
          <TransactionsToolbar search={transactions.search} onSearchChange={transactions.setSearch}
            selectedStatus={transactions.selectedStatus} onStatusChange={transactions.setSelectedStatus}
            categories={transactions.categories} selectedCategory={transactions.selectedCategory} onCategoryChange={transactions.setSelectedCategory} />
          <TransactionsList transactions={transactions.transactions} onEdit={transactions.onEdit}
            onDelete={transactions.onDelete} isDeleting={transactions.isDeleting} />
        </PageContentShell>
      </Content>
    </Container>
  </div>
);
