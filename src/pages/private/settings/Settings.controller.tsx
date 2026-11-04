import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { organizationService } from "@business/service/Organization.service";
import { notifyTimeBalanceChanged } from "@business/service/TimeBalance.service";
import { notifyFinancesChanged } from "../transactions/Transactions.controller";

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

const settingsSections: TSettingsSection[] = [
  "profile",
  "reminders",
  "privacy",
  "mentor",
  "pet",
];

export const useSettingsController = () => {
  const location = useLocation();
  const [selectedHeaderRange, setSelectedHeaderRange] =
    useState<TSettingsHeaderRange>("week");
  const [selectedSection, setSelectedSection] =
    useState<TSettingsSection>("profile");
  const [profile, setProfile] = useState<TProfileForm>(initialProfile);
  const [isResetOpen, setResetOpen] = useState(false);
  const [isResetting, setResetting] = useState(false);
  const [resetError, setResetError] = useState("");

  useEffect(() => {
    const section = new URLSearchParams(location.search).get("section");

    if (settingsSections.includes(section as TSettingsSection)) {
      setSelectedSection(section as TSettingsSection);
    }
  }, [location.search]);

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
  const resetOrganization = async () => {
    setResetting(true); setResetError("");
    try {
      if (!await organizationService.reset()) throw new Error();
      setResetOpen(false); notifyFinancesChanged(); notifyTimeBalanceChanged();
    } catch { setResetError("Não foi possível recomeçar a organização. Tente novamente."); }
    finally { setResetting(false); }
  };

  return {
    selectedHeaderRange,
    onHeaderRangeChange,
    selectedSection,
    onSectionChange,
    profile,
    updateProfileField,
    handleSave,
    isResetOpen, setResetOpen, isResetting, resetError, resetOrganization,
  };
};
