import Container from "@src/components/container/container";
import Content from "@src/components/content/content";
import Header from "@src/components/header/header";
import HeaderTopActions from "@src/components/headerTopActions/HeaderTopActions";
import PageContentShell from "@src/components/pageContentShell/PageContentShell";
import { useSettingsController } from "./Settings.controller";
import { settingsTokens } from "./Settings.tokens";
import { ProfileCard, SettingsSideMenu } from "./Settings.widgets";

export const SettingsView = ({
  selectedSection,
  onSectionChange,
  profile,
  updateProfileField,
  handleSave,
  isResetOpen, setResetOpen, isResetting, resetError, resetOrganization,
}: ReturnType<typeof useSettingsController>) => {
  return (
    <div className={settingsTokens.pageBackground}>
      <Container>
        <Header
          title={"Ol\u00E1, Ana Clara"}
          pageRoad={[]}
          rightExtras={<HeaderTopActions />}
        />

        <Content>
          <PageContentShell contentClassName="max-w-[1120px] gap-5">
            <div>
              <div className={settingsTokens.title}>{"Configura\u00E7\u00F5es"}</div>
              <div className={`mt-1 ${settingsTokens.subtitle}`}>
                {"Gerencie seu perfil e prefer\u00EAncias"}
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
              <section className="mt-5 rounded-[16px] border border-[var(--md-sys-color-error)]/30 bg-[var(--md-sys-color-surface-container)] p-4">
                <h2 className="text-[14px] font-semibold text-[var(--md-sys-color-on-surface)]">Recomeçar organização</h2>
                <p className="mt-1 text-[12px] text-[var(--md-sys-color-on-surface-variant)]">Apaga tarefas, categorias, transações, metas e todos os saldos. Sua conta e seu pet permanecem.</p>
                <button type="button" className="mt-3 rounded-[10px] border border-[var(--md-sys-color-error)] px-3 py-2 text-[12px] font-semibold text-[var(--md-sys-color-error)]" onClick={() => setResetOpen(true)}>Zerar organização</button>
              </section>
            </div>
          </PageContentShell>
        </Content>
      </Container>
      {isResetOpen && <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 p-4" role="presentation" onClick={() => setResetOpen(false)}><div className="w-[390px] rounded-[18px] bg-[var(--md-sys-color-surface-container)] p-5" onClick={(event) => event.stopPropagation()}><h2 className="text-[16px] font-semibold">Zerar organização?</h2><p className="mt-2 text-[13px] text-[var(--md-sys-color-on-surface-variant)]">Esta ação apaga permanentemente tarefas, categorias, transações, metas e saldos. Não pode ser desfeita.</p>{resetError && <p className="mt-3 text-[12px] text-[var(--md-sys-color-error)]">{resetError}</p>}<div className="mt-5 flex gap-2"><button type="button" className="flex-1 rounded-[10px] border px-3 py-2 text-[12px]" onClick={() => setResetOpen(false)}>Cancelar</button><button type="button" disabled={isResetting} className="flex-1 rounded-[10px] bg-[var(--md-sys-color-error)] px-3 py-2 text-[12px] font-semibold text-white disabled:opacity-50" onClick={() => void resetOrganization()}>{isResetting ? "Apagando..." : "Sim, zerar"}</button></div></div></div>}
    </div>
  );
};
