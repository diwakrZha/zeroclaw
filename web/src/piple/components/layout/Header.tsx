import { MessageSquare } from "lucide-react";
import { useLocation } from "react-router-dom";

import { cn } from "@/piple/lib/cn";
import { useUiStore } from "@/piple/stores/uiStore";

/*
 * Route → breadcrumb label map.
 * Segments are matched from the first path segment so nested routes work.
 */
const ROUTE_LABELS: Record<string, string> = {
  "/flows": "Flows",
  "/runs": "Runs",
  "/memory": "Memory",
  "/settings": "Settings",
};

function breadcrumbFor(pathname: string): string {
  const first = pathname.split("/")[1] ?? "";
  return ROUTE_LABELS[`/${first}`] ?? "Piple";
}

export function Header() {
  const location = useLocation();
  const toggleRightPanel = useUiStore((s) => s.toggleRightPanel);
  const rightPanelMode = useUiStore((s) => s.rightPanelMode);
  const panelOpen = rightPanelMode !== "closed";

  const breadcrumb = breadcrumbFor(location.pathname);

  return (
    <header className="flex items-center justify-between h-12 px-4 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-card)] shrink-0">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 min-w-0" aria-label="Breadcrumb">
        <span className="text-[var(--color-text-muted)] text-sm leading-none hidden sm:inline">
          Piple
        </span>
        <span
          className="text-[var(--color-border-default)] text-sm leading-none hidden sm:inline"
          aria-hidden="true"
        >
          /
        </span>
        <span className="text-sm font-medium text-[var(--color-text-primary)] leading-none truncate">
          {breadcrumb}
        </span>
      </div>

      {/* Right panel toggle */}
      <button
        type="button"
        onClick={() => {
          toggleRightPanel();
        }}
        aria-label={panelOpen ? "Close chat panel" : "Open chat panel"}
        aria-expanded={panelOpen}
        className={cn(
          "flex items-center justify-center h-8 w-8 rounded-lg",
          "transition-colors duration-150",
          panelOpen
            ? "bg-[var(--color-accent-subtle)] text-[var(--color-accent)]"
            : "text-[var(--color-text-muted)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-secondary)]",
        )}
      >
        <MessageSquare className="h-4 w-4" />
      </button>
    </header>
  );
}
