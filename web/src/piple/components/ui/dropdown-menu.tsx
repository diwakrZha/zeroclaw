import {
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { cn } from "@/piple/lib/cn";

export interface DropdownMenuItem {
  label: string;
  onClick: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  danger?: boolean;
  separator?: never;
}

export type DropdownMenuItemOrSeparator =
  | DropdownMenuItem
  | { separator: true; label?: never; onClick?: never };

export interface DropdownMenuProps {
  trigger: ReactNode;
  items: DropdownMenuItemOrSeparator[];
  align?: "left" | "right";
  className?: string;
}

function MenuItemButton({
  item,
  index,
  refCallback,
  onKeyDown,
  onSelect,
}: {
  item: DropdownMenuItem;
  index: number;
  refCallback: (el: HTMLButtonElement | null) => void;
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>, i: number) => void;
  onSelect: () => void;
}) {
  return (
    <button
      key={item.label}
      ref={refCallback}
      role="menuitem"
      type="button"
      disabled={item.disabled}
      tabIndex={-1}
      onClick={() => {
        item.onClick();
        onSelect();
      }}
      onKeyDown={(e) => {
        onKeyDown(e, index);
      }}
      className={cn(
        "flex w-full items-center gap-2.5 px-3 py-2 text-sm",
        "transition-colors duration-100 cursor-pointer",
        item.danger
          ? "text-[var(--color-status-error)] hover:bg-[rgba(255,68,102,0.08)]"
          : "text-[var(--color-text-primary)] hover:bg-[rgba(0,128,255,0.06)]",
        "disabled:opacity-40 disabled:cursor-not-allowed",
      )}
    >
      {item.icon != null && (
        <span aria-hidden="true" className="shrink-0 text-[var(--color-text-muted)]">
          {item.icon}
        </span>
      )}
      {item.label}
    </button>
  );
}

export function DropdownMenu({ trigger, items, align = "left", className }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const actionItems = items.filter((item): item is DropdownMenuItem => !("separator" in item));

  const close = useCallback(() => {
    setOpen(false);
    setActiveIndex(-1);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [open, close]);

  useEffect(() => {
    if (open && activeIndex >= 0) {
      itemRefs.current[activeIndex]?.focus();
    }
  }, [open, activeIndex]);

  const handleTriggerKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(true);
        setActiveIndex(0);
      } else if (e.key === "Escape") {
        close();
      }
    },
    [close],
  );

  const handleItemKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const lastIndex = actionItems.length - 1;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex(Math.min(index + 1, lastIndex));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex(Math.max(index - 1, 0));
      } else if (e.key === "Escape" || e.key === "Tab") {
        close();
      }
    },
    [actionItems.length, close],
  );

  let actionItemIndex = -1;

  return (
    <div ref={containerRef} className={cn("relative inline-block", className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          setOpen((prev) => !prev);
          setActiveIndex(-1);
        }}
        onKeyDown={handleTriggerKeyDown}
        className="focus-visible:outline-2 focus-visible:outline-[var(--color-accent-blue)] rounded"
      >
        {trigger}
      </button>

      {open && (
        <div
          role="menu"
          aria-orientation="vertical"
          className={cn(
            "absolute z-50 top-full mt-1.5 min-w-40",
            "bg-[var(--color-bg-card)]",
            "border border-[var(--color-border-default)]",
            "rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]",
            "py-1",
            "animate-[fadeInScale_0.15s_ease-out_both]",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          {items.map((item, i) => {
            if ("separator" in item) {
              return (
                <hr
                  // eslint-disable-next-line @eslint-react/no-array-index-key -- separators have no stable identity
                  key={`sep-${i}`}
                  className="my-1 h-px border-0 bg-[var(--color-border-subtle)]"
                />
              );
            }
            actionItemIndex += 1;
            const idx = actionItemIndex;
            return (
              <MenuItemButton
                key={item.label}
                item={item}
                index={idx}
                refCallback={(el) => {
                  itemRefs.current[idx] = el;
                }}
                onKeyDown={handleItemKeyDown}
                onSelect={close}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
