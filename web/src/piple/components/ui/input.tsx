import type { InputHTMLAttributes } from "react";

import { cn } from "@/piple/lib/cn";

function ariaDescribedBy(
  id: string | undefined,
  error: string | undefined,
  hint: string | undefined,
): string | undefined {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string | undefined;
  hint?: string | undefined;
}

export function Input({ label, error, hint, id, className, disabled, ...props }: InputProps) {
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className={cn(
            "text-xs font-medium tracking-wide",
            disabled ? "text-[var(--color-text-muted)]" : "text-[var(--color-text-secondary)]",
          )}
        >
          {label}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        disabled={disabled}
        aria-invalid={error !== undefined}
        aria-describedby={ariaDescribedBy(inputId, error, hint)}
        className={cn(
          "h-9 w-full rounded-lg px-3 text-sm",
          "bg-[var(--color-bg-input)] text-[var(--color-text-primary)]",
          "border transition-all duration-200 ease-out",
          "placeholder:text-[var(--color-text-muted)]",
          "focus:outline-none",
          error
            ? [
                "border-[var(--color-status-error)]",
                "focus:border-[var(--color-status-error)]",
                "focus:shadow-[0_0_0_3px_rgba(255,68,102,0.15)]",
              ].join(" ")
            : [
                "border-[var(--color-border-default)]",
                "focus:border-[var(--color-accent-blue)]",
                "focus:shadow-[0_0_0_3px_var(--color-glow-blue)]",
              ].join(" "),
          "disabled:opacity-40 disabled:cursor-not-allowed",
          className,
        )}
      />

      {error && (
        <span
          id={`${inputId}-error`}
          role="alert"
          className="text-xs text-[var(--color-status-error)]"
        >
          {error}
        </span>
      )}

      {!error && hint && (
        <span id={`${inputId}-hint`} className="text-xs text-[var(--color-text-muted)]">
          {hint}
        </span>
      )}
    </div>
  );
}
