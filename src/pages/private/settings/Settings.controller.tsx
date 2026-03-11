import { useState } from "react";

export type TSettingsHeaderRange = "today" | "week" | "month";
export type TSettingsSection =
  | "profile"
  | "reminders"
  | "privacy"
  | "mentor"
  | "pet";

export type TProfileForm = {
  name: string;
  email: string;
};

const initialProfile: TProfileForm = {
  name: "Ana Clara",
  email: "ana.clara@email.com",
};

export const useSettingsController = () => {
  const [selectedHeaderRange, setSelectedHeaderRange] =
    useState<TSettingsHeaderRange>("week");
  const [selectedSection, setSelectedSection] =
    useState<TSettingsSection>("profile");
  const [profile, setProfile] = useState<TProfileForm>(initialProfile);

  const onHeaderRangeChange = (value: TSettingsHeaderRange) => {
    setSelectedHeaderRange(value);
  };

  const onSectionChange = (value: TSettingsSection) => {
    setSelectedSection(value);
  };

  const updateProfileField = (field: keyof TProfileForm, value: string) => {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSave = () => {
    console.log("Salvar alterações", profile);
  };

  return {
    selectedHeaderRange,
    onHeaderRangeChange,
    selectedSection,
    onSectionChange,
    profile,
    updateProfileField,
    handleSave,
  };
};
