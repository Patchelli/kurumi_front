import { useEffect, useState } from "react";
import Sidebar from "../sidebar/sidebar";


function getInitials(name: string | null): string {
  if (!name) return "US";
  const parts = name.trim().split(" ");
  return parts.length >= 2
    ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
    : name.substring(0, 2).toUpperCase();
}

export default function SidebarWrapper() {
  const [userData, setUserData] = useState({
    name: "",
    initials: "US",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const match = document.cookie.match(/userName=([^;]+)/);
      if (match) {
        const name = JSON.parse(decodeURIComponent(match[1])) as string;
        setUserData({
          name,
          initials: getInitials(name),
        });
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return <Sidebar userName={userData.name} userInitials={userData.initials} />;
}
