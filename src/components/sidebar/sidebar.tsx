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

const SidebarLogo = memo(() => {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="block"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_sidebar_logo)">
        <rect
          x="-24"
          y="-9"
          width="145"
          height="101"
          fill="url(#paint0_radial_sidebar_logo)"
        />
        <path
          d="M23.2916 34.1665C21.1698 34.1729 19.1231 33.3817 17.5575 31.9497C15.9918 30.5177 15.0215 28.5496 14.839 26.4357C14.6565 24.3218 15.2751 22.2165 16.5722 20.5374C17.8693 18.8583 19.7501 17.728 21.8416 17.3707C28.7291 16.0415 30.5416 15.4132 32.9583 12.4165C34.1666 14.8332 35.3749 17.4673 35.3749 22.0832C35.3749 28.729 29.5991 34.1665 23.2916 34.1665Z"
          stroke="#1C1B1F"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.4165 35.375C12.4165 31.75 14.6519 28.8983 18.5548 28.125C21.479 27.545 24.4998 25.7083 25.7082 24.5"
          stroke="#1C1B1F"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <radialGradient
          id="paint0_radial_sidebar_logo"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(89.6925 106.536 -152.948 104.089 39.8265 -4.39647)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#CEF205" stopOpacity="0.8" />
          <stop offset="0.473211" stopColor="#81E168" />
          <stop offset="0.89717" stopColor="#6ADA85" />
          <stop offset="0.959507" stopColor="#014017" />
        </radialGradient>
        <clipPath id="clip0_sidebar_logo">
          <rect width="48" height="48" rx="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
});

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
    if (!tokenName || !tokenName[0]) return;

    const parts = tokenName[0].split(" ");
    setFullName(`${parts[0]}${parts[1] ? ` ${parts[1]}` : ""}`);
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
          "fixed left-0 top-0 z-[998] h-full w-[100px] flex-col",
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
          <div className="mb-5 flex w-full justify-center">
            <button
              type="button"
              onClick={() => navigate("/home")}
              className="flex h-[48px] w-[48px] items-center justify-center overflow-hidden rounded-[16px]"
              aria-label="Ir para dashboard"
            >
              <SidebarLogo />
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

      <div className="sticky top-0 z-[1000] flex h-14 items-center justify-between border-b border-[var(--app-sidebar-border)] bg-[var(--app-mobile-topbar-bg)] px-4 lg:hidden">
        <div className="flex items-center gap-3">
          <div className="flex h-[38px] w-[38px] items-center justify-center overflow-hidden rounded-[12px]">
            <svg
              width="38"
              height="38"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="block"
              aria-hidden="true"
            >
              <g clipPath="url(#clip0_sidebar_logo_mobile)">
                <rect
                  x="-24"
                  y="-9"
                  width="145"
                  height="101"
                  fill="url(#paint0_radial_sidebar_logo_mobile)"
                />
                <path
                  d="M23.2916 34.1665C21.1698 34.1729 19.1231 33.3817 17.5575 31.9497C15.9918 30.5177 15.0215 28.5496 14.839 26.4357C14.6565 24.3218 15.2751 22.2165 16.5722 20.5374C17.8693 18.8583 19.7501 17.728 21.8416 17.3707C28.7291 16.0415 30.5416 15.4132 32.9583 12.4165C34.1666 14.8332 35.3749 17.4673 35.3749 22.0832C35.3749 28.729 29.5991 34.1665 23.2916 34.1665Z"
                  stroke="#1C1B1F"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12.4165 35.375C12.4165 31.75 14.6519 28.8983 18.5548 28.125C21.479 27.545 24.4998 25.7083 25.7082 24.5"
                  stroke="#1C1B1F"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <defs>
                <radialGradient
                  id="paint0_radial_sidebar_logo_mobile"
                  cx="0"
                  cy="0"
                  r="1"
                  gradientTransform="matrix(89.6925 106.536 -152.948 104.089 39.8265 -4.39647)"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#CEF205" stopOpacity="0.8" />
                  <stop offset="0.473211" stopColor="#81E168" />
                  <stop offset="0.89717" stopColor="#6ADA85" />
                  <stop offset="0.959507" stopColor="#014017" />
                </radialGradient>
                <clipPath id="clip0_sidebar_logo_mobile">
                  <rect width="48" height="48" rx="16" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </div>

          <span className="text-[14px] font-semibold text-[var(--app-mobile-topbar-text)]">
            {fullName}
          </span>
        </div>
        <div className="flex items-center gap-1">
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

          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label="Abrir menu"
            className="rounded-[12px] p-2 text-[var(--app-mobile-topbar-icon)] hover:bg-[var(--app-mobile-topbar-hover)]"
          >
            <FiMenu className="text-[22px]" />
          </button>
        </div>
      </div>
    </div>
  );
});

export default Sidebar;

