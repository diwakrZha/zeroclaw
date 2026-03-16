import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/piple/lib/cn";

export type ButtonVariant = "default" | "outline" | "ghost" | "destructive";
export type ButtonSize = "sm" | "default" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  default: [
    "bg-[var(--color-accent-blue)] text-white",
    "hover:bg-[var(--color-accent-blue-hover)]",
    "active:scale-[0.98]",
    "shadow-[0_0_0_0_transparent]",
    "hover:shadow-[0_0_16px_var(--color-glow-blue)]",
  ].join(" "),
  outline: [
    "bg-transparent text-[var(--color-text-primary)]",
    "border border-[var(--color-border-default)]",
    "hover:border-[var(--color-accent-blue)]",
    "hover:bg-[rgba(0,128,255,0.06)]",
    "active:scale-[0.98]",
  ].join(" "),
  ghost: [
    "bg-transparent text-[var(--color-text-secondary)]",
    "hover:bg-[rgba(0,128,255,0.06)]",
    "hover:text-[var(--color-text-primary)]",
    "active:scale-[0.98]",
  ].join(" "),
  destructive: [
    "bg-[var(--color-status-error)] text-white",
    "hover:bg-[#e03050]",
    "active:scale-[0.98]",
    "hover:shadow-[0_0_16px_rgba(255,68,102,0.35)]",
  ].join(" "),
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-7 px-3 text-xs rounded-md gap-1.5",
  default: "h-9 px-4 text-sm rounded-lg gap-2",
  lg: "h-11 px-6 text-base rounded-xl gap-2.5",
};

export function Button({
  variant = "default",
  size = "default",
  className,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      {...props}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center font-medium",
        "transition-all duration-200 ease-out",
        "cursor-pointer select-none whitespace-nowrap",
        "disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        "focus-visible:outline-[var(--color-accent-blue)]",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </button>
  );
}
