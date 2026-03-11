function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);

  if (parts.length === 2) {
    const cookieValue = parts.pop()?.split(";").shift() || "";
    return decodeURIComponent(cookieValue).replace(/^"|"$/g, "");
  }
  return null;
}

export default getCookie;
