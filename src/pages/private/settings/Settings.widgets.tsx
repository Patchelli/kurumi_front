import {
  FiBell,
  FiShield,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import { PiPawPrintLight } from "react-icons/pi";
import { settingsTokens } from "./Settings.tokens";
import {
  TSettingsHeaderRange,
  TSettingsSection,
} from "./Settings.controller";

export const HeaderRangeSegmented = ({
  value,
  onChange,
}: {
  value: TSettingsHeaderRange;
  onChange: (value: TSettingsHeaderRange) => void;
}) => {
  const itemClass = (active: boolean) =>
    [
      settingsTokens.segmentedItem,
      active
        ? settingsTokens.segmentedItemActive
        : settingsTokens.segmentedItemInactive,
    ].join(" ");

  return (
    <div className={settingsTokens.segmentedRoot}>
      <button
        type="button"
        className={itemClass(value === "today")}
        onClick={() => onChange("today")}
      >
        Hoje
      </button>
      <button
        type="button"
        className={itemClass(value === "week")}
        onClick={() => onChange("week")}
      >
        Semana
      </button>
      <button
        type="button"
        className={itemClass(value === "month")}
        onClick={() => onChange("month")}
      >
        Mês
      </button>
    </div>
  );
};

const sectionIconMap: Record<TSettingsSection, JSX.Element> = {
  profile: <FiUser />,
  reminders: <FiBell />,
  privacy: <FiShield />,
  mentor: <FiUsers />,
  pet: <PiPawPrintLight />,
};

const sectionLabelMap: Record<TSettingsSection, string> = {
  profile: "Perfil",
  reminders: "Lembretes",
  privacy: "Privacidade",
  mentor: "Mentor/Aprendiz",
  pet: "Pet/Fauna",
};

export const SettingsSideMenu = ({
  selectedSection,
  onSectionChange,
}: {
  selectedSection: TSettingsSection;
  onSectionChange: (value: TSettingsSection) => void;
}) => {
  const sections: TSettingsSection[] = [
    "profile",
    "reminders",
    "privacy",
    "mentor",
    "pet",
  ];

  return (
    <div className={settingsTokens.sideMenu}>
      <div className="flex flex-col gap-1">
        {sections.map((section) => {
          const isActive = section === selectedSection;

          return (
            <button
              key={section}
              type="button"
              onClick={() => onSectionChange(section)}
              className={[
                settingsTokens.sideMenuItem,
                isActive
                  ? settingsTokens.sideMenuItemActive
                  : settingsTokens.sideMenuItemInactive,
              ].join(" ")}
            >
              <span className="text-[14px]">{sectionIconMap[section]}</span>
              <span>{sectionLabelMap[section]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const ProfileCard = ({
  name,
  email,
  onChangeName,
  onChangeEmail,
  onSave,
}: {
  name: string;
  email: string;
  onChangeName: (value: string) => void;
  onChangeEmail: (value: string) => void;
  onSave: () => void;
}) => {
  return (
    <div className={settingsTokens.profileCard}>
      <div className="mb-4">
        <div className={settingsTokens.cardTitle}>Perfil</div>
      </div>

      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={settingsTokens.avatar}>A</div>

          <div>
            <div className={settingsTokens.profileName}>{name}</div>
            <div className={settingsTokens.profileEmail}>{email}</div>
          </div>
        </div>

        <button type="button" className={settingsTokens.subtleButton}>
          Editar
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <div>
          <label className={settingsTokens.fieldLabel}>Nome</label>
          <input
            value={name}
            onChange={(e) => onChangeName(e.target.value)}
            className={settingsTokens.input}
          />
        </div>

        <div>
          <label className={settingsTokens.fieldLabel}>E-mail</label>
          <input
            value={email}
            onChange={(e) => onChangeEmail(e.target.value)}
            className={settingsTokens.input}
          />
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={onSave}
            className={settingsTokens.primaryButton}
          >
            Salvar alterações
          </button>
        </div>
      </div>
    </div>
  );
};


