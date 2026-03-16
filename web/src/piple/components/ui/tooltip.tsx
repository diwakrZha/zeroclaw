import type { ReactNode } from "react";

import { cn } from "@/piple/lib/cn";

export type TooltipPosition = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  content: string;
  children: ReactNode;
  position?: TooltipPosition;
  className?: string;
  contentClassName?: string;
  delay?: "none" | "short" | "default";
}

const positionClasses: Record<
  TooltipPosition,
  { wrapper: string; tooltip: string; arrow: string }
> = {
  top: {
    wrapper: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    tooltip: "",
    arrow:
      "top-full left-1/2 -translate-x-1/2 border-t-[var(--color-bg-card)] border-l-transparent border-r-transparent border-b-transparent",
  },
  bottom: {
    wrapper: "top-full left-1/2 -translate-x-1/2 mt-2",
    tooltip: "",
    arrow:
      "bottom-full left-1/2 -translate-x-1/2 border-b-[var(--color-bg-card)] border-l-transparent border-r-transparent border-t-transparent",
  },
  left: {
    wrapper: "right-full top-1/2 -translate-y-1/2 mr-2",
    tooltip: "",
    arrow:
      "left-full top-1/2 -translate-y-1/2 border-l-[var(--color-bg-card)] border-t-transparent border-b-transparent border-r-transparent",
  },
  right: {
    wrapper: "left-full top-1/2 -translate-y-1/2 ml-2",
    tooltip: "",
    arrow:
      "right-full top-1/2 -translate-y-1/2 border-r-[var(--color-bg-card)] border-t-transparent border-b-transparent border-l-transparent",
  },
};

const delayClasses: Record<NonNullable<TooltipProps["delay"]>, string> = {
  none: "delay-0",
  short: "delay-100",
  default: "delay-300",
};

export function Tooltip({
  content,
  children,
  position = "top",
  className,
  contentClassName,
  delay = "default",
}: TooltipProps) {
  const pos = positionClasses[position];
  const delayClass = delayClasses[delay];

  return (
    <span className={cn("relative inline-flex group", className)} data-tooltip-position={position}>
      {children}

      {/* Tooltip bubble */}
      <span
        role="tooltip"
        className={cn(
          "absolute z-50 pointer-events-none",
          "px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap",
          "bg-[var(--color-bg-card)] text-[var(--color-text-primary)]",
          "border border-[var(--color-border-default)]",
          "shadow-[0_4px_16px_rgba(0,0,0,0.4)]",
          "opacity-0 scale-95",
          "transition-all duration-150 ease-out",
          "group-hover:opacity-100 group-hover:scale-100",
          "group-focus-within:opacity-100 group-focus-within:scale-100",
          delayClass,
          "group-hover:delay-[inherit]",
          pos.wrapper,
          contentClassName,
        )}
      >
        {content}

        {/* Arrow */}
        <span aria-hidden="true" className={cn("absolute w-0 h-0", "border-4", pos.arrow)} />
      </span>
    </span>
  );
}
