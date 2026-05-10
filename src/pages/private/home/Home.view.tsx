import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import HeaderTopActions from "@src/components/headerTopActions/HeaderTopActions";
import { getTokenProperty } from "@src/utils/localStorageProperty";
import { FiAward, FiCheckCircle, FiClock, FiCreditCard, FiUser } from "react-icons/fi";
import { IoSparklesOutline } from "react-icons/io5";
import { useHomeController } from "./Home.controller";
import { homeTokens } from "./Home.tokens";
import {
  AlertHeroCard,
  HeroStatCard,
  InsightMiniCard,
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
}: ReturnType<typeof useHomeController>) => {
  const mainAlert = alerts?.[0];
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
          rightExtras={<HeaderTopActions />}
        />

        <Content isLoading={isLoading}>
          <div className={`mx-auto flex w-full max-w-[1320px] flex-col ${homeTokens.pageSectionGap}`}>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
              <HeroStatCard
                title="Saldo total disponível"
                value={summary?.availableBalanceFormatted ?? "R$ 3.315,00"}
                hint="Gerenciar finanças →"
                icon={<FiCreditCard />}
              />

              <HeroStatCard
                title="Dinheiro hoje"
                value={summary?.earnedFormatted ?? "R$ 5,00"}
                hint={summary?.earnedHint ?? "+10 min de lazer"}
                icon={<FiAward />}
              />

              <HeroStatCard
                title="Progresso de tarefas do dia"
                value={summary?.completedTasksText ?? "4/5"}
                progress={summary?.completedTasksProgress ?? 80}
                hint="Gerenciar tarefas →"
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

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_320px]">
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[0.95fr_1.05fr]">
                  <InsightMiniCard
                    title={sequenceInsight?.title ?? "Sequência"}
                    description={
                      sequenceInsight?.description ??
                      "Você está numa sequência de 3 dias completando tarefas. Continue assim!"
                    }
                    icon={<FiAward />}
                    accent
                  />

                  <InsightMiniCard
                    title={trendInsight?.title ?? "Tendência"}
                    description={
                      trendInsight?.description ??
                      "Seus picos de gasto coincidem com semanas mais cheias. Planeje as tarefas com antecedência!"
                    }
                    icon={<IoSparklesOutline />}
                  />
                </div>

                <RewardListCard
                  title="Próximas tarefas com recompensa"
                  items={recentActivity ?? []}
                  viewAllLabel=""
                />

                <WeekBarChartCard
                  title="Atividade da semana"
                  data={
                    chart?.length
                      ? chart
                      : [
                          { label: "Seg", value: 4 },
                          { label: "Ter", value: 6 },
                          { label: "Qua", value: 5 },
                          { label: "Qui", value: 8 },
                          { label: "Sex", value: 6 },
                          { label: "Sáb", value: 2 },
                          { label: "Dom", value: 0.5 },
                        ]
                  }
                />
              </div>

              <div className="flex flex-col gap-4">
                <AlertHeroCard
                  title={mainAlert?.title ?? "Estamos sem água!"}
                  description={
                    mainAlert?.description ??
                    "O nível da água para os animais está muito baixo. Precisamos de água para continuar fortes."
                  }
                />

                <SectionCard title="Conexão" icon={null}>
                  <div className="flex flex-col gap-3">
                    <InsightMiniCard
                      title="Parceiro"
                      description="3 tarefas aprovadas pelo seu parceiro"
                      icon={<FiAward />}
                    />

                    <InsightMiniCard
                      title="Mentorando"
                      description="2 tarefas finalizadas pelo seu mentorado"
                      icon={<FiUser />}
                    />
                  </div>
                </SectionCard>
              </div>
            </div>
          </div>
        </Content>
      </Container>
    </div>
  );
};
