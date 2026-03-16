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
import { useTheme } from "@src/hooks/useTheme";
import BrandLockup from "@src/components/brand/BrandLockup";

import {
  FiHome,
  FiCheckSquare,
  FiCalendar,
  FiCreditCard,
  FiRepeat,
  FiTarget,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiMoon,
  FiSun,
} from "react-icons/fi";

export enum EModule {
  Dashboard = "Dashboard",
  Tasks = "Tasks",
  Calendar = "Calendar",
  Finances = "Finances",
  Transactions = "Transactions",
  Goals = "Goals",
  Settings = "Settings",
}

export type TItemProps = {
  nameKey: string;
  fallbackLabel: string;
  icon: ReactElement;
  route: string;
  tag: EModule;
  authorizedRoles?: ERole[];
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
        <li className="w-full">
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
      <li className="w-full">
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
  const { theme, toggleTheme } = useTheme();

  const containerRef = useRef<HTMLDivElement>(null as unknown as HTMLDivElement);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [fullName, setFullName] = useState("Kettley Thairyne");

  const userRole = useMemo(() => getTokenProperty("role") as ERole, []);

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
        fallbackLabel: "Task",
        route: "tasks",
        tag: EModule.Tasks,
        icon: <FiCheckSquare />,
      },
      {
        nameKey: "sidebar.calendar",
        fallbackLabel: "Calendário",
        route: "calendar",
        tag: EModule.Calendar,
        icon: <FiCalendar />,
      },
      {
        nameKey: "sidebar.finances",
        fallbackLabel: "Finanças",
        route: "finances",
        tag: EModule.Finances,
        icon: <FiCreditCard />,
      },
      {
        nameKey: "sidebar.transactions",
        fallbackLabel: "Transações",
        route: "transactions",
        tag: EModule.Transactions,
        icon: <FiRepeat />,
      },
      {
        nameKey: "sidebar.goals",
        fallbackLabel: "Metas",
        route: "goals",
        tag: EModule.Goals,
        icon: <FiTarget />,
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
        icon: <FiSettings />,
        footer: true,
      },
    ],
    []
  );

  const filteredMainItems = useMemo(
    () =>
      mainItems.filter(
        (item) =>
          !item.authorizedRoles || item.authorizedRoles.includes(userRole)
      ),
    [mainItems, userRole]
  );

  const filteredFooterItems = useMemo(
    () =>
      footerItems.filter(
        (item) =>
          !item.authorizedRoles || item.authorizedRoles.includes(userRole)
      ),
    [footerItems, userRole]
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

  const isRouteActive = (route: string) =>
    location.pathname === `/${route}` ||
    location.pathname.startsWith(`/${route}/`);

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
            "flex h-full flex-col items-center px-3 py-4",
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
            <ul className="flex w-full flex-col gap-2">
              {filteredMainItems.map((item) => (
                <SidebarItem
                  key={item.route}
                  item={item}
                  isActive={isRouteActive(item.route)}
                  collapsed={collapsed}
                  onClick={() => handleItemClick(item)}
                  t={t}
                />
              ))}
            </ul>

            <div className="mt-auto flex w-full flex-col gap-2 pb-1">
              {filteredFooterItems.map((item) => (
                <SidebarItem
                  key={item.route}
                  item={item}
                  isActive={isRouteActive(item.route)}
                  collapsed={collapsed}
                  onClick={() => handleItemClick(item)}
                  t={t}
                />
              ))}

              <button
                type="button"
                onClick={toggleTheme}
                className={cn(
                  "flex w-full flex-col items-center justify-center gap-2 rounded-[18px] px-2 py-3",
                  sidebarTokens.text,
                  sidebarTokens.hoverBg
                )}
                title="Alternar tema"
              >
                {theme === "dark" ? (
                  <FiSun className={cn("text-[20px]", sidebarTokens.icon)} />
                ) : (
                  <FiMoon className={cn("text-[20px]", sidebarTokens.icon)} />
                )}
              </button>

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

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Alternar tema"
            className="rounded-[12px] p-2 text-[var(--app-mobile-topbar-icon)] hover:bg-[var(--app-mobile-topbar-hover)]"
          >
            {theme === "dark" ? (
              <FiSun className="text-[20px]" />
            ) : (
              <FiMoon className="text-[20px]" />
            )}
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

