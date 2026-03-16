import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import LanguageSwitcher from "@src/components/languageSwitcher/language-switcher";
import { getTokenProperty } from "@src/utils/localStorageProperty";
import { FiAward, FiCheckCircle, FiClock, FiCreditCard } from "react-icons/fi";
import { IoSparklesOutline } from "react-icons/io5";
import { useHomeController } from "./Home.controller";
import { homeTokens } from "./Home.tokens";
import {
  AlertHeroCard,
  DonutCard,
  HeroStatCard,
  InsightMiniCard,
  PeriodSegmented,
  RewardListCard,
  SectionCard,
  WeekBarChartCard,
} from "./Home.widgets";

function getFirstName(value: unknown): string {
  const fullName =
    typeof value === "string"
      ? value
      : Array.isArray(value) && typeof value[0] === "string"
        ? value[0]
        : "";

  return fullName.trim().split(/\s+/)[0] || "";
}

function getGreetingByHour(date: Date): string {
  const hour = date.getHours();

  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
}

export const HomeView = ({
  isLoading,
  summary,
  chart,
  alerts,
  recentActivity,
  expensesByCategory,
  selectedPeriod,
  onPeriodChange,
}: ReturnType<typeof useHomeController>) => {
  const mainAlert = alerts?.[0];
  const rewardInsight = alerts?.[1];
  const trendInsight = alerts?.[2];
  const sequenceInsight = alerts?.[3];
  const firstName = getFirstName(getTokenProperty("unique_name"));
  const greeting = getGreetingByHour(new Date());
  const headerTitle = firstName ? `${greeting}, ${firstName}` : greeting;

  return (
    <div className={homeTokens.pageBackground}>
      <Container>
        <Header
          title={headerTitle}
          pageRoad={[]}
          rightExtras={
            <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto sm:gap-3">
              <LanguageSwitcher />
              <PeriodSegmented value={selectedPeriod} onChange={onPeriodChange} />
            </div>
          }
        />

        <Content isLoading={isLoading}>
          <div className={`mx-auto flex w-full max-w-[1320px] flex-col ${homeTokens.pageSectionGap}`}>
            <div className="grid grid-cols-1 gap-3 xl:grid-cols-4">
              <HeroStatCard
                title="Saldo disponível"
                value={summary?.availableBalanceFormatted ?? "R$ 3.315,00"}
                hint={summary?.availableBalanceHint ?? "+R$ 5,00 de recompensas"}
                icon={<FiCreditCard />}
              />

              <HeroStatCard
                title="Você ganhou"
                value={summary?.earnedFormatted ?? "R$ 5,00"}
                hint={summary?.earnedHint ?? "+ 10 min de lazer este mês"}
                emphasis
                icon={<FiAward />}
              />

              <HeroStatCard
                title="Progresso de tarefas"
                value={summary?.completedTasksText ?? "1/7"}
                progress={summary?.completedTasksProgress ?? 18}
                icon={<FiCheckCircle />}
              />

              <HeroStatCard
                title="Próximo período"
                value={
                  summary?.nextPeriodTasks != null
                    ? `${summary.nextPeriodTasks} tarefas`
                    : "6 tarefas"
                }
                hint={`Potencial: ${summary?.nextPeriodPotentialFormatted ?? "R$ 93,00"}`}
                icon={<FiClock />}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.95fr_0.95fr]">
              <RewardListCard
                title="Próximas tarefas com recompensa"
                items={recentActivity ?? []}
                viewAllLabel="Ver todas →"
              />

              <SectionCard title="Insights" icon={<IoSparklesOutline />}>
                <div className="flex flex-col gap-3">
                  <InsightMiniCard
                    title={rewardInsight?.title ?? "Potencial de recompensa"}
                    description={
                      rewardInsight?.description ?? "Se concluir 6 tarefas, você libera R$ 93,00"
                    }
                    icon={<IoSparklesOutline />}
                    accent
                  />

                  <InsightMiniCard
                    title={trendInsight?.title ?? "Tendência"}
                    description={
                      trendInsight?.description ??
                      "Seus picos de gasto coincidem com semanas mais cheias. Planeje as tarefas com antecedência!"
                    }
                    icon={<FiCheckCircle />}
                  />

                  <InsightMiniCard
                    title={sequenceInsight?.title ?? "Sequência"}
                    description={
                      sequenceInsight?.description ??
                      "Você está numa sequência de 3 dias completando tarefas. Continue assim!"
                    }
                    icon={<FiAward />}
                  />
                </div>
              </SectionCard>
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.95fr_0.95fr]">
              <WeekBarChartCard
                title="Atividade da semana"
                data={
                  chart?.length
                    ? chart
                    : [
                      { label: "Seg", value: 2 },
                      { label: "Ter", value: 4 },
                      { label: "Qua", value: 1 },
                      { label: "Qui", value: 3 },
                      { label: "Sex", value: 5 },
                      { label: "Sáb", value: 0.8 },
                      { label: "Dom", value: 0 },
                    ]
                }
              />

              <div className="flex flex-col gap-4">
                <AlertHeroCard
                  title={mainAlert?.title ?? "Estamos sem água!"}
                  description={
                    mainAlert?.description ??
                    "O nível da água para os animais está muito baixo. Precisamos de água para continuar fortes."
                  }
                />

                <DonutCard
                  title="Gastos por categoria"
                  segments={expensesByCategory ?? []}
                />
              </div>
            </div>
          </div>
        </Content>
      </Container>
    </div>
  );
};
