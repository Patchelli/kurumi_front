import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import LanguageSwitcher from "@src/components/languageSwitcher/language-switcher";
import PageContentShell from "@src/components/pageContentShell/PageContentShell";
import { useGoalsController } from "./Goals.controller";
import { goalsTokens } from "./Goals.tokens";
import {
  GoalsGrid,
  GoalsSectionHeader,
  HeaderRangeSegmented,
  NewGoalButton,
  RewardsSummaryCard,
} from "./Goals.widgets";

export const GoalsView = ({
  selectedHeaderRange,
  onHeaderRangeChange,
  summary,
  financialGoals,
  leisureGoals,
}: ReturnType<typeof useGoalsController>) => {
  return (
    <div className={goalsTokens.pageBackground}>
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

        <Content>
          <PageContentShell contentClassName="gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className={goalsTokens.title}>Metas</div>
                  <div className={`mt-1 ${goalsTokens.subtitle}`}>
                    Metas financeiras e de lazer vinculadas às recompensas
                  </div>
                </div>

                <div className="shrink-0">
                  <NewGoalButton />
                </div>
              </div>

              <RewardsSummaryCard
                moneyLabel={summary.moneyLabel}
                leisureLabel={summary.leisureLabel}
                helperText={summary.helperText}
              />

              <div className="flex flex-col gap-3">
                <GoalsSectionHeader title="Metas financeiras" accent="green" />
                <GoalsGrid items={financialGoals} columns="financial" />
              </div>

              <div className="flex flex-col gap-3">
                <GoalsSectionHeader title="Metas de lazer" accent="blue" />
                <GoalsGrid items={leisureGoals} columns="leisure" />
              </div>
          </PageContentShell>
        </Content>
      </Container>
    </div>
  );
};
