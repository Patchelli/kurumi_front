import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import HeaderTopActions from "@src/components/headerTopActions/HeaderTopActions";
import PageContentShell from "@src/components/pageContentShell/PageContentShell";
import { useTransactionsController } from "./Transactions.controller";
import { transactionsTokens } from "./Transactions.tokens";
import {
  TransactionsList,
  TransactionsToolbar,
} from "./Transactions.widgets";

export const TransactionsView = ({
  search,
  setSearch,
  selectedStatus,
  setSelectedStatus,
  transactions, categories, selectedCategory, setSelectedCategory, isLoading, error, refresh, onEdit, onDelete, isDeleting,
}: ReturnType<typeof useTransactionsController>) => {
  return (
    <div className={transactionsTokens.pageBackground}>
      <Container>
        <Header
          title=""
          pageRoad={[]}
          rightExtras={<HeaderTopActions />}
        />

        <Content isLoading={isLoading}>
          <PageContentShell contentClassName="max-w-[1180px] gap-5">
            <div className="pt-0.5">
              <div className={transactionsTokens.title}>{"Transa\u00E7\u00F5es"}</div>
              <div className={`mt-1 ${transactionsTokens.subtitle}`}>
                Gerencie suas receitas e despesas
              </div>
            </div>

            {error && <p role="alert">{error} <button onClick={() => void refresh()}>Tentar novamente</button></p>}
            <TransactionsToolbar
              categories={categories} selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory}
              search={search}
              onSearchChange={setSearch}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
            />

            <TransactionsList transactions={transactions} onEdit={onEdit} onDelete={onDelete} isDeleting={isDeleting} />
          </PageContentShell>
        </Content>
      </Container>
    </div>
  );
};
