import { type KeyboardEvent, type ReactNode, useCallback, useEffect, useRef } from "react";

import { cn } from "@/piple/lib/cn";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  size?: "sm" | "default" | "lg";
}

const sizeClasses = {
  sm: "w-full max-w-sm",
  default: "w-full max-w-lg",
  lg: "w-full max-w-2xl",
};

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  className,
  size = "default",
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleClose = useCallback(() => {
    onClose();
    previousFocusRef.current?.focus();
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDialogElement>) => {
      if (e.target === dialogRef.current) handleClose();
    },
    [handleClose],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDialogElement>) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    },
    [handleClose],
  );

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- dialog backdrop click is standard
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      aria-labelledby={title ? "dialog-title" : undefined}
      aria-describedby={description ? "dialog-desc" : undefined}
      className={cn(
        "fixed inset-0 m-auto p-0 rounded-xl",
        "bg-[var(--color-bg-card)] text-[var(--color-text-primary)]",
        "border border-[var(--color-border-default)]",
        "shadow-[0_24px_64px_rgba(0,0,0,0.6)]",
        "backdrop:bg-[rgba(5,5,16,0.75)] backdrop:backdrop-blur-sm",
        "open:animate-[fadeInScale_0.2s_ease-out_both]",
        sizeClasses[size],
        className,
      )}
    >
      {(title ?? description) && (
        <div className="flex flex-col gap-1 px-6 pt-6 pb-4 border-b border-[var(--color-border-subtle)]">
          {title && (
            <h2
              id="dialog-title"
              className="text-base font-semibold text-[var(--color-text-primary)]"
            >
              {title}
            </h2>
          )}
          {description && (
            <p id="dialog-desc" className="text-sm text-[var(--color-text-secondary)]">
              {description}
            </p>
          )}
        </div>
      )}

      <div className="px-6 py-5">{children}</div>
    </dialog>
  );
}
