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
import { formatFinancialAmountInput, formatFinancialCurrency as money } from "@business/mappers/financialTransaction.mapper";

export const FinancesView = ({ isLoading, summary, categories, transactions, error, refreshSummary, isMoneyBoxModalOpen, setMoneyBoxModalOpen, openMoneyBoxModal, moneyBoxAmount, setMoneyBoxAmount, moneyBoxSource, setMoneyBoxSource, moneyBoxDestination, setMoneyBoxDestination, isMovingMoneyBox, moneyBoxError, moveMoneyBox, moneyBoxSources }: ReturnType<typeof useFinancesController>) => (
  <div className={financesTokens.pageBackground}>
    <Container>
      <Header title="" pageRoad={[]} rightExtras={<HeaderTopActions />} />
      <Content isLoading={isLoading}>
        <PageContentShell className="pt-2" contentClassName="max-w-[1080px]">
          <div className="flex items-start justify-between gap-4">
            <div><h1 className={financesTokens.title}>Finanças</h1>
              <p className={`mt-1 ${financesTokens.subtitle}`}>Receitas, despesas e todos os lançamentos</p></div>
            <div className="flex items-center gap-2">
              <button type="button" className="!h-[38px] rounded-[12px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-high)] px-3 text-[12px] font-medium text-[var(--md-sys-color-on-surface)] shadow-none" onClick={openMoneyBoxModal}>Movimentar Caixinha</button>
              <button type="button" className={financesTokens.primaryActionButton}
                onClick={openDistributeValuesModal}>Distribuir valores</button>
            </div>
          </div>
          {error && <p role="alert">{error} <button onClick={() => void refreshSummary()}>Tentar novamente</button></p>}
          {summary && <>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <FinanceStatCard title="Receitas menos despesas" value={money(summary.netBalance)} accent />
              <FinanceStatCard title="Receitas" value={money(summary.totalIncome)} tone="positive" />
              <FinanceStatCard title="Despesas" value={money(summary.totalExpense)} tone="negative" />
            </div>
          </>}
          <FinanceSectionCard title="Categorias">
            {categories.length ? (
              <div className="flex flex-col gap-4">
                <div>
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--md-sys-color-on-surface-variant)]">Despesas</div>
                  <CategoryGrid items={categories.filter((category) => category.kind === "expense")} />
                </div>
                <div>
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--md-sys-color-on-surface-variant)]">Receitas</div>
                  <CategoryGrid items={categories.filter((category) => category.kind === "income")} />
                </div>
              </div>
            ) : <p>Nenhuma categoria cadastrada.</p>}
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
    {isMoneyBoxModalOpen && (
      <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 p-4" onClick={() => setMoneyBoxModalOpen(false)} role="presentation">
        <div className="w-[390px] rounded-[18px] bg-[var(--md-sys-color-surface-container)] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.18)]" onClick={(event) => event.stopPropagation()}>
          <div className="mb-5 flex items-center justify-between"><h2 className="text-[15px] font-semibold text-[var(--md-sys-color-on-surface)]">Movimentar Caixinha</h2><button type="button" className="text-[18px] text-[var(--md-sys-color-on-surface-variant)]" onClick={() => setMoneyBoxModalOpen(false)}>×</button></div>
          <p className="mb-4 text-[11px] text-[var(--md-sys-color-on-surface-variant)]">Escolha a origem do crédito e para onde deseja movê-lo.</p>
          <label className="mb-3 flex flex-col gap-1.5 text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)]">Valor<input className="!h-[42px] rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-high)] px-3 text-[12px] text-[var(--md-sys-color-on-surface)]" inputMode="numeric" value={moneyBoxAmount} onChange={(event) => setMoneyBoxAmount(formatFinancialAmountInput(event.target.value))} placeholder="R$ 0,00" /></label>
          <div className="mb-3 text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)]">Origem do crédito<div className="mt-1.5 flex flex-wrap gap-1.5">{(["leisure", "bonus", "goalRedemption"] as const).map((source) => <button key={source} type="button" disabled={moneyBoxSources[source] <= 0} onClick={() => setMoneyBoxSource(source)} className={moneyBoxSource === source ? "rounded-full bg-[var(--md-sys-color-primary)] px-2.5 py-1 text-[10px] font-medium text-[var(--md-sys-color-on-primary)] disabled:opacity-40" : "rounded-full border border-[var(--md-sys-color-outline-variant)] px-2.5 py-1 text-[10px] text-[var(--md-sys-color-on-surface-variant)] disabled:opacity-40"}>{({ leisure: "Lazer", bonus: "Bônus", goalRedemption: "Resgate de meta" })[source]} · {money(moneyBoxSources[source])}</button>)}</div></div>
          <div className="text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)]">Destino<div className="mt-1.5 flex flex-wrap gap-1.5">{(["leisure", "reserve", "bonus", "unallocated"] as const).map((destination) => <button key={destination} type="button" onClick={() => setMoneyBoxDestination(destination)} className={moneyBoxDestination === destination ? "rounded-full bg-[var(--md-sys-color-primary)] px-2.5 py-1 text-[10px] font-medium text-[var(--md-sys-color-on-primary)]" : "rounded-full border border-[var(--md-sys-color-outline-variant)] px-2.5 py-1 text-[10px] text-[var(--md-sys-color-on-surface-variant)]"}>{({ leisure: "Lazer", reserve: "Reserva", bonus: "Bônus", unallocated: "Não alocado" })[destination]}</button>)}</div></div>
          {moneyBoxError && <p className="mt-3 text-[11px] text-[var(--md-sys-color-error)]">{moneyBoxError}</p>}
          <div className="mt-5 flex gap-2"><button type="button" className="!h-[38px] flex-1 rounded-[12px] border border-[var(--md-sys-color-outline-variant)] bg-transparent text-[12px] text-[var(--md-sys-color-on-surface)]" onClick={() => setMoneyBoxModalOpen(false)}>Cancelar</button><button type="button" disabled={isMovingMoneyBox} className="!h-[38px] flex-1 rounded-[12px] bg-[var(--md-sys-color-primary)] text-[12px] font-semibold text-[var(--md-sys-color-on-primary)] disabled:opacity-50" onClick={() => void moveMoneyBox()}>{isMovingMoneyBox ? "Movimentando..." : "Movimentar"}</button></div>
        </div>
      </div>
    )}
  </div>
);
