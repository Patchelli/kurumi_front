import Container from "@src/components/container/container";
import Content from "@src/components/content/content";
import Header from "@src/components/header/header";
import HeaderTopActions from "@src/components/headerTopActions/HeaderTopActions";
import PageContentShell from "@src/components/pageContentShell/PageContentShell";
import { useAnimalsController } from "./Animals.controller";
import { animalsTokens } from "./Animals.tokens";
import { AnimalsGrid } from "./Animals.widgets";

export const AnimalsView = ({ animals }: ReturnType<typeof useAnimalsController>) => {
  return (
    <div className={animalsTokens.pageBackground}>
      <Container>
        <Header title="" pageRoad={[]} rightExtras={<HeaderTopActions />} />

        <Content>
          <PageContentShell contentClassName="max-w-[1180px] gap-5">
            <div className="pt-0.5">
              <div className={animalsTokens.title}>Animais</div>
              <div className={`mt-1 ${animalsTokens.subtitle}`}>
                Acompanhe cuidados, alertas e rotinas dos animais
              </div>
            </div>

            <AnimalsGrid animals={animals} />
          </PageContentShell>
        </Content>
      </Container>
    </div>
  );
};
