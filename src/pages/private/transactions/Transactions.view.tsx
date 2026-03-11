import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import LanguageSwitcher from "@src/components/languageSwitcher/language-switcher";
import PageContentShell from "@src/components/pageContentShell/PageContentShell";
import { useTransactionsController } from "./Transactions.controller";
import { transactionsTokens } from "./Transactions.tokens";
import {
  TransactionsList,
  TransactionsRangeSegmented,
  TransactionsToolbar,
} from "./Transactions.widgets";

export const TransactionsView = ({
  selectedRange,
  setSelectedRange,
  search,
  setSearch,
  selectedStatus,
  setSelectedStatus,
  transactions,
}: ReturnType<typeof useTransactionsController>) => {
  return (
    <div className={transactionsTokens.pageBackground}>
      <Container>
        <Header
          title=""
          pageRoad={[]}
          rightExtras={
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              <TransactionsRangeSegmented
                value={selectedRange}
                onChange={setSelectedRange}
              />
            </div>
          }
        />

        <Content>
          <PageContentShell contentClassName="max-w-[1180px] gap-5">
            <div className="pt-0.5">
              <div className={transactionsTokens.title}>{"Transa\u00E7\u00F5es"}</div>
              <div className={`mt-1 ${transactionsTokens.subtitle}`}>
                Gerencie suas receitas e despesas
              </div>
            </div>

            <TransactionsToolbar
              search={search}
              onSearchChange={setSearch}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
            />

            <TransactionsList transactions={transactions} />
          </PageContentShell>
        </Content>
      </Container>
    </div>
  );
};