import { useState, type ReactNode } from "react";
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Clock,
  LayoutGrid,
  LogOut,
  Menu,
  Moon,
  Plus,
  Search,
  Settings,
  Sun,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { useTheme } from "../../hooks/useTheme.ts";
import { Breadcrumb, type BreadcrumbItem } from "../../components/layout/Breadcrumb.tsx";

export type WorkspaceRoute =
  "dashboard" | "new-analysis" | "history" | "roadmap" | "profile" | "settings";

interface SidebarNavItem {
  id: WorkspaceRoute;
  label: string;
  icon: LucideIcon;
}

const WORKSPACE_NAV_ITEMS: readonly SidebarNavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { id: "new-analysis", label: "New Analysis", icon: Plus },
  { id: "history", label: "Analysis History", icon: Clock },
];

const ACCOUNT_NAV_ITEMS: readonly SidebarNavItem[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "settings", label: "Settings", icon: Settings },
];

export interface WorkspaceLayoutProps {
  activeRoute: WorkspaceRoute;
  breadcrumbs: readonly BreadcrumbItem[];
  onNavigate: (route: WorkspaceRoute) => void;
  onHomeClick?: () => void;
  onSignOut: () => void;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  userName?: string;
  children: ReactNode;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Authenticated workspace shell with collapsible sidebar, top search/utility bar, and nested breadcrumbs.
 */
export function WorkspaceLayout({
  activeRoute,
  breadcrumbs,
  onNavigate,
  onHomeClick,
  onSignOut,
  searchQuery = "",
  onSearchChange,
  userName = "Alok Raj Singh",
  children,
}: WorkspaceLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const isDark = theme === "dark";
  const themeLabel = isDark ? "Switch to light mode" : "Switch to dark mode";
  const initials = getInitials(userName);
  const firstName = userName.trim().split(/\s+/)[0] || "User";
  const isNestedRoute = breadcrumbs.length > 2;

  const handleNavSelect = (route: WorkspaceRoute) => {
    onNavigate(route);
    setIsMobileSidebarOpen(false);
  };

  const renderNavGroup = (
    heading: string,
    items: readonly SidebarNavItem[],
    collapsed: boolean,
  ) => (
    <div>
      {collapsed ? (
        <div className="mx-2 mb-2 border-t border-border-subtle" aria-hidden="true" />
      ) : (
        <p className="px-3 text-[11px] font-semibold tracking-wider text-muted uppercase">
          {heading}
        </p>
      )}
      <ul className={collapsed ? "space-y-1.5" : "mt-2 space-y-1"}>
        {items.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeRoute === item.id || (activeRoute === "roadmap" && item.id === "dashboard");

          const activeClass = collapsed
            ? "flex w-full items-center justify-center rounded-xl border border-brand-primary bg-status-info-bg p-2.5 text-brand-primary dark:border-brand-accent dark:bg-surface-raised dark:text-link"
            : "flex w-full items-center gap-3 rounded-xl border-l-4 border-brand-primary bg-status-info-bg px-3 py-2.5 text-left text-sm font-semibold text-brand-primary dark:border-brand-accent dark:bg-surface-raised dark:text-link";

          const inactiveClass = collapsed
            ? "flex w-full items-center justify-center rounded-xl p-2.5 text-secondary transition-colors hover:bg-canvas hover:text-primary"
            : "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-secondary transition-colors hover:bg-canvas hover:text-primary";

          return (
            <li key={item.id}>
              <button
                type="button"
                aria-current={isActive ? "page" : undefined}
                aria-label={collapsed ? item.label : undefined}
                title={collapsed ? item.label : undefined}
                onClick={() => handleNavSelect(item.id)}
                className={isActive ? activeClass : inactiveClass}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {collapsed ? null : <span>{item.label}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  const renderSidebarContent = (collapsed: boolean) => (
    <div className="flex h-full flex-col justify-between bg-surface">
      <div>
        <div
          className={
            collapsed
              ? "flex h-16 items-center justify-center border-b border-border-subtle px-3"
              : "flex h-16 items-center justify-between border-b border-border-subtle px-5"
          }
        >
          <a
            href="/"
            aria-label={collapsed ? "Resume Analyzer home" : undefined}
            title={collapsed ? "Resume Analyzer" : undefined}
            onClick={(event) => {
              if (
                !onHomeClick ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                event.button !== 0
              ) {
                return;
              }
              event.preventDefault();
              setIsMobileSidebarOpen(false);
              onHomeClick();
            }}
            className="inline-flex items-center gap-2.5 rounded-lg text-left"
          >
            <span
              aria-hidden="true"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary font-display text-base font-bold text-white dark:bg-brand-accent dark:text-ink"
            >
              R
            </span>
            {collapsed ? null : (
              <span className="leading-tight">
                <span className="block font-display text-sm font-bold text-primary">
                  Resume Analyzer
                </span>
                <span className="block text-[10px] font-semibold tracking-wider text-muted uppercase">
                  Workspace
                </span>
              </span>
            )}
          </a>

          {collapsed ? null : (
            <button
              type="button"
              aria-label="Close workspace menu"
              onClick={() => setIsMobileSidebarOpen(false)}
              className="inline-flex size-8 items-center justify-center rounded-lg border border-border-control text-primary lg:hidden"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <nav aria-label="Workspace navigation" className="space-y-6 px-3 py-5">
          {renderNavGroup("Workspace", WORKSPACE_NAV_ITEMS, collapsed)}
          <div>
            {renderNavGroup("Account", ACCOUNT_NAV_ITEMS, collapsed)}
            <button
              type="button"
              aria-label={collapsed ? "Sign out" : undefined}
              title={collapsed ? "Sign out" : undefined}
              onClick={onSignOut}
              className={
                collapsed
                  ? "mt-1.5 flex w-full items-center justify-center rounded-xl p-2.5 text-secondary transition-colors hover:bg-canvas hover:text-primary"
                  : "mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-secondary transition-colors hover:bg-canvas hover:text-primary"
              }
            >
              <LogOut className="size-4 shrink-0" aria-hidden="true" />
              {collapsed ? null : <span>Sign out</span>}
            </button>
          </div>
        </nav>
      </div>

      <div className="border-t border-border-subtle p-4">
        <div
          title={collapsed ? `${userName} — Personal workspace` : undefined}
          className={
            collapsed
              ? "flex items-center justify-center py-1"
              : "flex items-center gap-3 rounded-xl px-2 py-1.5"
          }
        >
          <span
            aria-hidden="true"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-subtle font-display text-xs font-bold text-ink dark:text-primary"
          >
            {initials}
          </span>
          {collapsed ? null : (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-primary">{userName}</p>
              <p className="truncate text-xs text-muted">Personal workspace</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-canvas text-primary">
      <aside
        className={`relative z-40 hidden shrink-0 border-r border-border-subtle bg-surface transition-[width] duration-200 lg:block ${
          isSidebarCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="sticky top-0 h-screen">
          {renderSidebarContent(isSidebarCollapsed)}

          <button
            type="button"
            onClick={() => setIsSidebarCollapsed((collapsed) => !collapsed)}
            aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!isSidebarCollapsed}
            title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="absolute top-16 -right-3.5 z-40 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full border border-border-control bg-surface text-secondary shadow-xs transition-colors hover:bg-surface-subtle hover:text-ink dark:hover:text-primary"
          >
            {isSidebarCollapsed ? (
              <ChevronRight className="size-4" aria-hidden="true" />
            ) : (
              <ChevronLeft className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </aside>

      {isMobileSidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setIsMobileSidebarOpen(false)}
            className="fixed inset-0 bg-brand-deep/40"
          />
          <aside
            aria-label="Mobile workspace navigation"
            className="relative z-10 h-full w-64 border-r border-border-subtle bg-surface shadow-xl"
          >
            {renderSidebarContent(false)}
          </aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-border-subtle bg-surface">
          <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                aria-label="Open workspace menu"
                aria-expanded={isMobileSidebarOpen}
                onClick={() => setIsMobileSidebarOpen(true)}
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border-control bg-surface text-primary lg:hidden"
              >
                <Menu className="size-4" aria-hidden="true" />
              </button>

              {isNestedRoute ? (
                <span className="truncate text-sm font-medium text-secondary">
                  {breadcrumbs[0]?.label ?? "Workspace"}
                </span>
              ) : (
                <Breadcrumb items={breadcrumbs} className="truncate" />
              )}
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              {onSearchChange ? (
                <div className="relative hidden sm:block">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search analyses"
                    aria-label="Search analyses"
                    className="w-52 rounded-xl border border-border-control bg-surface py-1.5 pr-3 pl-9 text-sm text-primary placeholder:text-muted md:w-64"
                  />
                </div>
              ) : null}

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={themeLabel}
                aria-pressed={isDark}
                className="inline-flex size-9 items-center justify-center rounded-full border border-border-control bg-surface text-secondary transition-colors hover:bg-surface-subtle hover:text-ink dark:hover:text-primary"
              >
                {isDark ? (
                  <Sun className="size-4" aria-hidden="true" />
                ) : (
                  <Moon className="size-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                aria-label="Notifications"
                onClick={() => handleNavSelect("dashboard")}
                className="inline-flex size-9 items-center justify-center rounded-full border border-border-control bg-surface text-secondary transition-colors hover:bg-surface-raised hover:text-primary"
              >
                <Bell className="size-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handleNavSelect("profile")}
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-canvas py-1 pr-3 pl-1 text-sm font-semibold text-primary transition-colors hover:border-border-control dark:bg-surface-raised"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-7 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-white dark:bg-brand-accent dark:text-ink"
                >
                  {initials[0]}
                </span>
                <span className="hidden sm:inline">{firstName}</span>
                <span className="sr-only"> profile</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 bg-canvas px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-6xl">
            {isNestedRoute ? <Breadcrumb items={breadcrumbs} className="mb-5" /> : null}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
