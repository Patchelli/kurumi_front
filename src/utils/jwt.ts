type JwtPayload = Record<string, any>;

const base64UrlDecode = (input: string) => {
  const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
  const json = atob(padded);
  return JSON.parse(json) as JwtPayload;
};

export const getJwtPayload = (token?: string | null): JwtPayload | null => {
  if (!token) return null;

  const parts = token.split(".");
  if (parts.length !== 3) return null;

  try {
    return base64UrlDecode(parts[1]);
  } catch {
    return null;
  }
};

export const getTokenIdentifier = (token?: string | null): string | null => {
  const payload = getJwtPayload(token);
  const raw = payload?.identifier;
  const value = typeof raw === "string" ? raw.trim() : "";
  return value.length ? value : null;
};
