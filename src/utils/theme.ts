export type TThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "app-theme";

export const getStoredTheme = (): TThemeMode | null => {
  if (typeof window === "undefined") return null;
  const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  return storedTheme === "dark" || storedTheme === "light" ? storedTheme : null;
};

export const getSystemTheme = (): TThemeMode => {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export const resolveTheme = (): TThemeMode => getStoredTheme() ?? getSystemTheme();

export const applyTheme = (theme: TThemeMode): void => {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;
};

export const saveTheme = (theme: TThemeMode): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(THEME_STORAGE_KEY, theme);
};

export const initializeTheme = (): TThemeMode => {
  const theme = resolveTheme();
  applyTheme(theme);
  return theme;
};
