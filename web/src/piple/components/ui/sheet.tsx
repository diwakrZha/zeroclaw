import { type KeyboardEvent, type ReactNode, useCallback, useEffect } from "react";

import { cn } from "@/piple/lib/cn";

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  width?: number | string;
  className?: string;
}

export function Sheet({ open, onClose, title, children, width = 380, className }: SheetProps) {
  const widthValue = typeof width === "number" ? `${width}px` : width;

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleBackdropKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") onClose();
    },
    [onClose],
  );

  return (
    <>
      {/* Backdrop */}
      <div
        role="presentation"
        aria-hidden={!open}
        onClick={onClose}
        onKeyDown={handleBackdropKeyDown}
        className={cn(
          "fixed inset-0 z-40",
          "bg-[rgba(5,5,16,0.7)] backdrop-blur-sm",
          "transition-opacity duration-300 ease-out",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      />

      {/* Panel — custom animated sheet, not a native <dialog> */}
      {/* biome-ignore lint/a11y/useSemanticElements: animated slide panel requires div for CSS transitions */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "sheet-title" : undefined}
        style={{ width: widthValue }}
        className={cn(
          "fixed right-0 top-0 bottom-0 z-50",
          "bg-[var(--color-bg-secondary)]",
          "border-l border-[var(--color-border-default)]",
          "shadow-[-16px_0_48px_rgba(0,0,0,0.4)]",
          "flex flex-col",
          "transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full",
          className,
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border-subtle)] shrink-0">
          {title && (
            <h2 id="sheet-title" className="text-sm font-semibold text-[var(--color-text-primary)]">
              {title}
            </h2>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className={cn(
              "ml-auto flex items-center justify-center w-7 h-7 rounded-md",
              "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]",
              "hover:bg-[rgba(255,255,255,0.05)]",
              "transition-colors duration-150",
              "focus-visible:outline-2 focus-visible:outline-[var(--color-accent-blue)]",
            )}
          >
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M1 1L13 13M13 1L1 13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </>
  );
}
