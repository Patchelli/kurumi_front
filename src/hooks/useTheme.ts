import { useCallback, useEffect, useState } from "react";
import {
  applyTheme,
  initializeTheme,
  saveTheme,
  type TThemeMode,
} from "@src/utils/theme";

export const useTheme = () => {
  const [theme, setTheme] = useState<TThemeMode>(() => initializeTheme());

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((previousTheme) => {
      const nextTheme = previousTheme === "dark" ? "light" : "dark";
      saveTheme(nextTheme);
      return nextTheme;
    });
  }, []);

  return { theme, toggleTheme };
};
