import { SettingsView } from "./Settings.view";
import { useSettingsController } from "./Settings.controller";

export const Settings = () => {
  const props = useSettingsController();
  return <SettingsView {...props} />;
};

export default Settings;