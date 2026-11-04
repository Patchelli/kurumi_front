import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import HeaderTopActions from "@src/components/headerTopActions/HeaderTopActions";
import PageContentShell from "@src/components/pageContentShell/PageContentShell";
import { useGoalsController } from "./Goals.controller";
import { goalsTokens } from "./Goals.tokens";
import { openCreateGoalModal } from "./createGoalModal";
import {
  GoalsGrid,
  GoalsSectionHeader,
  NewGoalButton,
  RewardsSummaryCard,
} from "./Goals.widgets";

export const GoalsView = ({
  summary,
  financialGoals,
  leisureGoals,
  onOpenGoalDetails,
  onDeleteGoal,
}: ReturnType<typeof useGoalsController>) => {
  return (
    <div className={goalsTokens.pageBackground}>
      <Container>
        <Header
          title=""
          pageRoad={[]}
          rightExtras={<HeaderTopActions />}
        />

        <Content>
          <PageContentShell contentClassName="gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className={goalsTokens.title}>Metas</div>
                <div className={`mt-1 ${goalsTokens.subtitle}`}>
                  Metas financeiras e de lazer para seu planejamento de médio e longo prazo
                </div>
              </div>

              <div className="shrink-0">
                <NewGoalButton onClick={openCreateGoalModal} />
              </div>
            </div>

            <RewardsSummaryCard
              moneyLabel={summary.moneyLabel}
              leisureLabel={summary.leisureLabel}
              helperText={summary.helperText}
            />

            <div className="flex flex-col gap-3">
              <GoalsSectionHeader title="Metas financeiras" accent="green" />
              <GoalsGrid
                items={financialGoals}
                columns="financial"
                onGoalClick={onOpenGoalDetails}
                onDeleteGoal={(goal) => void onDeleteGoal(goal)}
              />
            </div>

            <div className="flex flex-col gap-3">
              <GoalsSectionHeader title="Metas de lazer" accent="blue" />
              <GoalsGrid
                items={leisureGoals}
                columns="leisure"
                onGoalClick={onOpenGoalDetails}
                onDeleteGoal={(goal) => void onDeleteGoal(goal)}
              />
            </div>
          </PageContentShell>
        </Content>
      </Container>
    </div>
  );
};
