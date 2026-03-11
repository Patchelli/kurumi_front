import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import LanguageSwitcher from "@src/components/languageSwitcher/language-switcher";
import PageContentShell from "@src/components/pageContentShell/PageContentShell";
import { FiArrowDownRight, FiArrowUpRight, FiDollarSign } from "react-icons/fi";
import { useFinancesController } from "./Finances.controller";
import { financesTokens } from "./Finances.tokens";
import {
    CategoryGrid,
    ExpenseTrendLine,
    FinanceSectionCard,
    FinanceStatCard,
    HeaderRangeSegmented,
    IncomeExpenseBars,
    RangeSegmented,
} from "./Finances.widgets";

export const FinancesView = ({
    isLoading,
    selectedRange,
    onRangeChange,
    selectedHeaderRange,
    onHeaderRangeChange,
    summary,
    incomeVsExpenses,
    expenseTrend,
    categories,
}: ReturnType<typeof useFinancesController>) => {
    return (
        <div className={financesTokens.pageBackground}>
            <Container>
                <Header
                    title=""
                    pageRoad={[]}
                    rightExtras={
                        <div className="flex items-center gap-3">
                            <LanguageSwitcher />
                            <HeaderRangeSegmented
                                value={selectedHeaderRange}
                                onChange={onHeaderRangeChange}
                            />
                        </div>
                    }
                />
                <Content isLoading={isLoading}>
                    <PageContentShell className="pt-2" contentClassName="max-w-[1080px]">
                            <div className="pt-0.5">
                                <div className={financesTokens.title}>Finanças</div>
                                <div className={`mt-1 ${financesTokens.subtitle}`}>
                                    Categorias, orçamento e resumos
                                </div>
                            </div>

                            <div className="pt-0.5">
                                <RangeSegmented value={selectedRange} onChange={onRangeChange} />
                            </div>

                            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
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

                                <FinanceStatCard
                                    title="Saldo"
                                    value={summary?.balanceFormatted ?? "R$ 3.310,00"}
                                    accent
                                    icon={<FiDollarSign />}
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <FinanceSectionCard title="Receitas vs Despesas">
                                    <IncomeExpenseBars data={incomeVsExpenses} />
                                </FinanceSectionCard>

                                <FinanceSectionCard title="Tendência semanal de gastos">
                                    <ExpenseTrendLine data={expenseTrend} />
                                </FinanceSectionCard>
                            </div>

                            <FinanceSectionCard
                                title="Categorias de gastos"
                                actionLabel="Editar categorias →"
                            >
                                <CategoryGrid items={categories} />
                            </FinanceSectionCard>
                    </PageContentShell>
                </Content>
            </Container>
        </div>
    );
};

