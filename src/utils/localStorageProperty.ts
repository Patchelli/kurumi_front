import { jwtDecode } from "jwt-decode";

export const getLocalStorageProperty = (
  property: string,
  accessObject: string
): string => {
  const localStorageItem = localStorage.getItem(property);
  if (
    localStorageItem !== null &&
    JSON.parse(localStorageItem).hasOwnProperty(accessObject)
  ) {
    const parsedObjectProperty = JSON.parse(localStorageItem)[accessObject];
    return parsedObjectProperty;
  } else {
    return "";
  }
};

export const getCookieProperty = (
  propertyName: string,
  propertyKey?: string
): string => {
  if (typeof document === "undefined") {
    return "";
  }

  const cookieItem = document.cookie
    .split(";")
    .find((item) => item.trim().startsWith(`${propertyName}=`))
    ?.split("=")[1];

  if (!cookieItem) return "";

  if (!propertyKey) return decodeURIComponent(cookieItem);

  try {
    const decoded = decodeURIComponent(cookieItem);
    const parsed = JSON.parse(decoded);
    return parsed?.[propertyKey] ?? "";
  } catch (e) {
    return "";
  }
};

export const getTokenProperty = (property?: string) => {
  const token = getLocalStorageProperty("session", "accessToken");
  if (!token) return null;

  const decoded: Record<string, any> = jwtDecode(token);

  if (!property) return decoded;

  return decoded[property] ?? null;
};

export type TAppLanguage = "PtBr" | "En" | "Es";

export const getTokenLanguage = (): TAppLanguage => {
  const raw = getTokenProperty("lang");

  const lang =
    typeof raw === "string"
      ? raw
      : Array.isArray(raw) && typeof raw[0] === "string"
        ? raw[0]
        : "";

  if (lang === "PtBr" || lang === "En" || lang === "Es") return lang;

  const cached = localStorage.getItem("i18nextLng");
  if (cached === "PtBr" || cached === "En" || cached === "Es") return cached;

  return "PtBr";
};
