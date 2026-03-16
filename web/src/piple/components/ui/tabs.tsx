import { type KeyboardEvent, type ReactNode, useRef } from "react";

import { cn } from "@/piple/lib/cn";

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

function resolveNextTab(
  key: string,
  enabled: TabItem[],
  currentEnabledIndex: number,
): TabItem | undefined {
  switch (key) {
    case "ArrowRight":
      return enabled[(currentEnabledIndex + 1) % enabled.length];
    case "ArrowLeft":
      return enabled[(currentEnabledIndex - 1 + enabled.length) % enabled.length];
    case "Home":
      return enabled[0];
    case "End":
      return enabled[enabled.length - 1];
    default:
      return undefined;
  }
}

export function Tabs({
  tabs,
  activeTab,
  onTabChange,
  children,
  className,
  contentClassName,
}: TabsProps) {
  const tabListRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const current = tabs[index];
    if (!current) return;
    const enabled = tabs.filter((t) => !t.disabled);
    const currentEnabledIndex = enabled.findIndex((t) => t.id === current.id);
    const nextTab = resolveNextTab(e.key, enabled, currentEnabledIndex);

    if (nextTab) {
      e.preventDefault();
      onTabChange(nextTab.id);
      tabListRef.current
        ?.querySelector<HTMLButtonElement>(`[data-tab-id="${nextTab.id}"]`)
        ?.focus();
    }
  };

  return (
    <div className={cn("flex flex-col", className)}>
      {/* Tab bar */}
      <div
        ref={tabListRef}
        role="tablist"
        aria-orientation="horizontal"
        className="flex items-end gap-0 border-b border-[var(--color-border-subtle)]"
      >
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              data-tab-id={tab.id}
              disabled={tab.disabled}
              aria-selected={isActive}
              aria-controls={`tabpanel-${tab.id}`}
              id={`tab-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => {
                if (!tab.disabled) onTabChange(tab.id);
              }}
              onKeyDown={(e) => {
                handleKeyDown(e, index);
              }}
              className={cn(
                "relative flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium",
                "transition-colors duration-150 cursor-pointer",
                "focus-visible:outline-2 focus-visible:outline-[var(--color-accent-blue)]",
                "focus-visible:outline-offset-[-2px] rounded-t-md",
                "disabled:opacity-40 disabled:cursor-not-allowed",
                isActive
                  ? "text-[var(--color-accent-blue)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]",
              )}
            >
              {tab.icon != null && (
                <span aria-hidden="true" className="shrink-0">
                  {tab.icon}
                </span>
              )}
              {tab.label}

              {/* Active underline indicator */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute bottom-0 left-0 right-0 h-0.5 rounded-full",
                  "bg-[var(--color-accent-blue)]",
                  "transition-opacity duration-150",
                  isActive ? "opacity-100" : "opacity-0",
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Tab panels */}
      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`tabpanel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={tab.id !== activeTab}
          className={cn(tab.id === activeTab ? "block" : "hidden", contentClassName)}
        >
          {tab.id === activeTab && children}
        </div>
      ))}
    </div>
  );
}
