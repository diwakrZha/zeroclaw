import { Database, LogOut, PlayCircle, Settings, Workflow } from "lucide-react";
import { NavLink } from "react-router-dom";

import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/piple/lib/cn";

interface NavItem {
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { to: "/flows", icon: Workflow, label: "Flows" },
  { to: "/runs", icon: PlayCircle, label: "Runs" },
  { to: "/memory", icon: Database, label: "Memory" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

export function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="sidebar-shell">
      <BrandMark />

      <nav className="flex-1 overflow-y-auto py-2 px-2" aria-label="Primary navigation">
        {NAV_ITEMS.map((item) => (
          <SidebarLink key={item.to} item={item} />
        ))}
      </nav>

      <SidebarFooter onLogout={logout} />
    </aside>
  );
}

function BrandMark() {
  return (
    <div className="flex items-center gap-2.5 h-12 px-3 border-b border-[var(--color-border-subtle)]">
      {/* Icon mark — always visible */}
      <div
        className="h-7 w-7 shrink-0 rounded-lg flex items-center justify-center text-[var(--color-text-on-accent)] text-xs font-bold"
        style={{ background: "var(--color-accent)" }}
        aria-hidden="true"
      >
        P
      </div>
      {/* Brand text — hidden when sidebar is collapsed */}
      <span className="sidebar-label text-[15px] font-semibold text-[var(--color-text-primary)] tracking-tight leading-none">
        Piple
      </span>
    </div>
  );
}

function SidebarLink({ item }: { item: NavItem }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-3 h-9 px-2.5 rounded-lg text-sm font-medium",
          "transition-colors duration-150 cursor-pointer select-none",
          isActive
            ? "bg-[var(--color-accent-subtle)] text-[var(--color-accent)]"
            : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]",
        )
      }
    >
      {({ isActive }) => (
        <>
          {/* Active left-border accent */}
          {isActive && (
            <span
              aria-hidden="true"
              className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-full bg-[var(--color-accent)]"
            />
          )}
          <Icon
            className={cn(
              "h-4 w-4 shrink-0 transition-colors duration-150",
              isActive
                ? "text-[var(--color-accent)]"
                : "text-[var(--color-text-muted)] group-hover:text-[var(--color-text-secondary)]",
            )}
          />
          <span className="sidebar-label truncate">{item.label}</span>
        </>
      )}
    </NavLink>
  );
}

interface SidebarFooterProps {
  onLogout: () => void;
}

function SidebarFooter({ onLogout }: SidebarFooterProps) {
  return (
    <div className="px-2 py-3 border-t border-[var(--color-border-subtle)] flex flex-col gap-1">
      {/* Avatar placeholder */}
      <div className="flex items-center gap-2.5 px-2 h-9">
        <div
          className="h-6 w-6 shrink-0 rounded-full bg-[var(--color-accent-subtle)] border border-[var(--color-border-default)]"
          aria-hidden="true"
        />
        <span className="sidebar-label text-xs text-[var(--color-text-muted)] truncate">Owner</span>
      </div>

      {/* Logout */}
      <button
        type="button"
        onClick={onLogout}
        className={cn(
          "group flex items-center gap-3 h-9 w-full px-2.5 rounded-lg text-sm font-medium",
          "text-[var(--color-text-muted)] transition-colors duration-150",
          "hover:bg-[var(--color-status-error)]/8 hover:text-[var(--color-status-error)]",
        )}
      >
        <LogOut className="h-4 w-4 shrink-0" />
        <span className="sidebar-label">Sign out</span>
      </button>
    </div>
  );
}
