import Container from "@src/components/container/container";
import Content from "@src/components/content/content";
import Header from "@src/components/header/header";
import LanguageSwitcher from "@src/components/languageSwitcher/language-switcher";
import PageContentShell from "@src/components/pageContentShell/PageContentShell";
import { useSettingsController } from "./Settings.controller";
import { settingsTokens } from "./Settings.tokens";
import {
  HeaderRangeSegmented,
  ProfileCard,
  SettingsSideMenu,
} from "./Settings.widgets";

export const SettingsView = ({
  selectedHeaderRange,
  onHeaderRangeChange,
  selectedSection,
  onSectionChange,
  profile,
  updateProfileField,
  handleSave,
}: ReturnType<typeof useSettingsController>) => {
  return (
    <div className={settingsTokens.pageBackground}>
      <Container>
        <Header
          title="Olá, Ana Clara"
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
          <PageContentShell contentClassName="max-w-[690px]">
              <div>
                <div className={settingsTokens.title}>Configurações</div>
                <div className={`mt-1 ${settingsTokens.subtitle}`}>
                  Gerencie seu perfil e preferências
                </div>
              </div>

              <div className={settingsTokens.pageGrid}>
                <SettingsSideMenu
                  selectedSection={selectedSection}
                  onSectionChange={onSectionChange}
                />

                <ProfileCard
                  name={profile.name}
                  email={profile.email}
                  onChangeName={(value) => updateProfileField("name", value)}
                  onChangeEmail={(value) => updateProfileField("email", value)}
                  onSave={handleSave}
                />
              </div>
          </PageContentShell>
        </Content>
      </Container>
    </div>
  );
};

