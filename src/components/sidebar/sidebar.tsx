import {
  ReactElement,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { logoutMethod } from "@utils/logoutMethod";
import { cn } from "../../utils/mergeStyles";
import useClickOutside from "@hooks/useClickOutside";
import { getTokenProperty } from "@src/utils/localStorageProperty";
import { ERole } from "@business/enum/ERole";
import BrandLockup from "@src/components/brand/BrandLockup";

import {
  FiHome,
  FiCheckSquare,
  FiCalendar,
  FiCreditCard,
  FiHeart,
  FiTarget,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiUsers,
} from "react-icons/fi";

export enum EModule {
  Dashboard = "Dashboard",
  Tasks = "Tasks",
  Calendar = "Calendar",
  Animals = "Animals",
  Finances = "Finances",
  Goals = "Goals",
  Mentored = "Mentored",
  Settings = "Settings",
}

export type TItemProps = {
  nameKey: string;
  fallbackLabel: string;
  icon: ReactElement;
  route: string;
  tag: EModule;
  activePath?: string;
  activeSearch?: string;
  authorizedRoles?: ERole[];
  hideForMentored?: boolean;
  hidden?: boolean;
  onClickAction?: () => void;
  footer?: boolean;
};

const sidebarTokens = {
  shell: "bg-[var(--app-sidebar-shell)] border-r border-[var(--app-sidebar-border)]",
  rail: "bg-[var(--app-sidebar-rail)]",
  text: "text-[var(--app-sidebar-text)]",
  icon: "text-[var(--app-sidebar-icon)]",
  activeBg: "bg-[var(--app-sidebar-active-bg)]",
  activeText: "text-[var(--app-sidebar-active-text)]",
  hoverBg: "hover:bg-[var(--app-sidebar-hover-bg)]",
};

function getFirstName(value: unknown): string {
  const fullName =
    typeof value === "string"
      ? value
      : Array.isArray(value) && typeof value[0] === "string"
        ? value[0]
        : "";

  return fullName.trim().split(/\s+/)[0] || "";
}

function isMentoredSession(): boolean {
  const claims = getTokenProperty() as Record<string, unknown> | null;
  if (!claims) return false;

  const rawRole = claims.role
    ?? claims["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]
    ?? claims["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/role"];
  const roles = Array.isArray(rawRole) ? rawRole : [rawRole];

  return roles.some((role) => String(role).toLowerCase() === "mentored");
}

const SidebarItem = memo(
  ({
    item,
    isActive,
    collapsed,
    onClick,
    t,
  }: {
    item: TItemProps;
    isActive: boolean;
    collapsed: boolean;
    onClick: () => void;
    t: (key: string) => string;
  }) => {
    const content = (
      <div
        className={cn(
          "group flex w-full items-center rounded-[18px] transition-colors",
          collapsed
            ? "flex-col justify-center gap-2 px-2 py-3"
            : "justify-start gap-3 px-4 py-3",
          isActive
            ? `${sidebarTokens.activeBg} ${sidebarTokens.activeText}`
            : `${sidebarTokens.text} ${sidebarTokens.hoverBg}`
        )}
      >
        <span
          className={cn(
            "shrink-0 text-[20px]",
            isActive ? sidebarTokens.activeText : sidebarTokens.icon
          )}
        >
          {item.icon}
        </span>

        <span
          className={cn(
            "leading-tight",
            collapsed
              ? "text-[11px] font-medium text-center"
              : "text-[13px] font-medium"
          )}
        >
          {t(item.nameKey) || item.fallbackLabel}
        </span>
      </div>
    );

    if (item.onClickAction) {
      return (
        <li className="m3-sidebar-list-item m-0 w-full list-none p-0">
          <button
            type="button"
            title={t(item.nameKey) || item.fallbackLabel}
            onClick={onClick}
            className="w-full"
            aria-current={isActive ? "page" : undefined}
          >
            {content}
          </button>
        </li>
      );
    }

    return (
      <li className="m3-sidebar-list-item m-0 w-full list-none p-0">
        <Link
          to={`/${item.route}`}
          title={t(item.nameKey) || item.fallbackLabel}
          onClick={onClick}
          aria-current={isActive ? "page" : undefined}
          className="block w-full"
        >
          {content}
        </Link>
      </li>
    );
  }
);

const Sidebar = memo(() => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const containerRef = useRef<HTMLDivElement>(null as unknown as HTMLDivElement);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [fullName, setFullName] = useState("Kettley Thairyne");

  const userRole = useMemo(() => getTokenProperty("role") as ERole, []);
  const mentoredSession = useMemo(() => isMentoredSession(), []);

  const mainItems: TItemProps[] = useMemo(
    () => [
      {
        nameKey: "sidebar.dashboard",
        fallbackLabel: "Dashboard",
        route: "home",
        tag: EModule.Dashboard,
        icon: <FiHome />,
      },
      {
        nameKey: "sidebar.tasks",
        fallbackLabel: "Tarefas",
        route: "tasks",
        tag: EModule.Tasks,
        icon: <FiCheckSquare />,
      },
      {
        nameKey: "sidebar.finances",
        fallbackLabel: "Finanças",
        route: "finances",
        tag: EModule.Finances,
        icon: <FiCreditCard />,
        hideForMentored: true,
      },
      {
        nameKey: "sidebar.goals",
        fallbackLabel: "Metas",
        route: "goals",
        tag: EModule.Goals,
        icon: <FiTarget />,
        hideForMentored: true,
      },
      {
        nameKey: "sidebar.animals",
        fallbackLabel: "Animais",
        route: "animals",
        tag: EModule.Animals,
        icon: <FiHeart />,
        hidden: true,
      },
      {
        nameKey: "sidebar.mentored",
        fallbackLabel: "Mentorado",
        route: "mentored",
        tag: EModule.Mentored,
        icon: <FiUsers />,
        hideForMentored: true,
      },
      {
        nameKey: "sidebar.calendar",
        fallbackLabel: "Calendário",
        route: "calendar",
        tag: EModule.Calendar,
        icon: <FiCalendar />,
      },
    ],
    []
  );

  const footerItems: TItemProps[] = useMemo(
    () => [
      {
        nameKey: "sidebar.settings",
        fallbackLabel: "Config",
        route: "settings",
        tag: EModule.Settings,
        activeSearch: "",
        icon: <FiSettings />,
        footer: true,
        hideForMentored: true,
      },
    ],
    []
  );

  const filteredMainItems = useMemo(
    () =>
      mainItems.filter(
        (item) =>
          !item.hidden &&
          (!item.hideForMentored || !mentoredSession) &&
          (!item.authorizedRoles || item.authorizedRoles.includes(userRole))
      ),
    [mainItems, userRole, mentoredSession]
  );

  const filteredFooterItems = useMemo(
    () =>
      footerItems.filter(
        (item) =>
          !item.hidden &&
          (!item.hideForMentored || !mentoredSession) &&
          (!item.authorizedRoles || item.authorizedRoles.includes(userRole))
      ),
    [footerItems, userRole, mentoredSession]
  );

  const getNameFromToken = useCallback(() => {
    const tokenName = getTokenProperty("unique_name");
    const firstName = getFirstName(tokenName);
    if (!firstName) return;

    setFullName(firstName);
  }, []);

  useEffect(() => {
    getNameFromToken();
  }, [getNameFromToken]);

  useClickOutside(() => {
    setIsMobileOpen(false);
  }, containerRef);

  const isRouteActive = (item: TItemProps) => {
    const activePath = item.activePath ?? item.route.split("?")[0];
    const routeIsActive =
      location.pathname === `/${activePath}` ||
      location.pathname.startsWith(`/${activePath}/`);

    if (!routeIsActive) return false;
    if (item.activeSearch === undefined) return true;

    return location.search.replace(/^\?/, "") === item.activeSearch;
  };

  const handleItemClick = (item?: TItemProps) => {
    setIsMobileOpen(false);
    item?.onClickAction?.();
  };

  const collapsed = true;

  return (
    <div ref={containerRef}>
      <aside
        className={cn(
          "fixed left-0 top-14 z-[998] h-[calc(100%-56px)] w-[100px] flex-col lg:top-0 lg:h-full",
          sidebarTokens.shell,
          isMobileOpen ? "flex" : "hidden",
          "lg:flex"
        )}
      >
        <div
          className={cn(
            "flex h-full w-full flex-col items-center px-3 py-4",
            sidebarTokens.rail
          )}
        >
          <div className="mb-5 hidden w-full justify-center lg:flex">
            <button
              type="button"
              onClick={() => navigate("/home")}
              className="flex h-[48px] w-[48px] items-center justify-center overflow-hidden rounded-[16px]"
              aria-label="Ir para dashboard"
            >
              <BrandLockup compact />
            </button>
          </div>

          <nav className="flex w-full flex-1 flex-col items-center">
            <ul className="m3-sidebar-list m-0 flex w-full list-none flex-col gap-2 p-0">
              {filteredMainItems.map((item) => (
                <SidebarItem
                  key={item.route}
                  item={item}
                  isActive={isRouteActive(item)}
                  collapsed={collapsed}
                  onClick={() => handleItemClick(item)}
                  t={t}
                />
              ))}
            </ul>

            <div className="mt-2 flex w-full flex-col gap-2 pb-1">
              {filteredFooterItems.map((item) => (
                <SidebarItem
                  key={item.route}
                  item={item}
                  isActive={isRouteActive(item)}
                  collapsed={collapsed}
                  onClick={() => handleItemClick(item)}
                  t={t}
                />
              ))}

              <button
                type="button"
                onClick={logoutMethod}
                className={cn(
                  "flex w-full flex-col items-center justify-center gap-2 rounded-[18px] px-2 py-3",
                  sidebarTokens.text,
                  sidebarTokens.hoverBg
                )}
                title="Sair"
              >
                <FiLogOut className={cn("text-[20px]", sidebarTokens.icon)} />
              </button>
            </div>
          </nav>
        </div>
      </aside>

      <div className="sticky top-0 z-[1000] flex h-14 items-center justify-between gap-2 border-b border-[var(--app-sidebar-border)] bg-[var(--app-mobile-topbar-bg)] px-4 lg:hidden">
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label={
              isMobileOpen ? t("sidebar.closeMenu") : t("sidebar.openMenu")
            }
            className="rounded-[12px] p-2 text-[var(--app-mobile-topbar-icon)] hover:bg-[var(--app-mobile-topbar-hover)]"
          >
            <FiMenu className="text-[22px]" />
          </button>

        </div>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
          <span className="min-w-0 whitespace-nowrap text-[14px] font-semibold text-[var(--app-mobile-topbar-text)]">
            {fullName}
          </span>

          <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center overflow-hidden rounded-[12px]">
            <BrandLockup compact symbolClassName="scale-x-[-1]" />
          </div>
        </div>
      </div>
    </div>
  );
});

export default Sidebar;

