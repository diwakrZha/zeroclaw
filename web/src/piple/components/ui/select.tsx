import type { SelectHTMLAttributes } from "react";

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

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  options: SelectOption[];
  label?: string;
  error?: string;
  hint?: string;
  placeholder?: string;
}

export function Select({
  options,
  label,
  error,
  hint,
  placeholder,
  id,
  className,
  disabled,
  ...props
}: SelectProps) {
  const selectId = id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className={cn(
            "text-xs font-medium tracking-wide",
            disabled ? "text-[var(--color-text-muted)]" : "text-[var(--color-text-secondary)]",
          )}
        >
          {label}
        </label>
      )}

      <div className="relative">
        <select
          {...props}
          id={selectId}
          disabled={disabled}
          aria-invalid={error !== undefined}
          aria-describedby={ariaDescribedBy(selectId, error, hint)}
          className={cn(
            "h-9 w-full appearance-none rounded-lg pl-3 pr-8 text-sm",
            "bg-[var(--color-bg-input)] text-[var(--color-text-primary)]",
            "border transition-all duration-200 ease-out",
            "focus:outline-none cursor-pointer",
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
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Chevron icon */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2",
            disabled ? "text-[var(--color-text-muted)]" : "text-[var(--color-text-secondary)]",
          )}
        >
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.5 4.5L6 8L9.5 4.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      {error && (
        <span
          id={`${selectId}-error`}
          role="alert"
          className="text-xs text-[var(--color-status-error)]"
        >
          {error}
        </span>
      )}

      {!error && hint && (
        <span id={`${selectId}-hint`} className="text-xs text-[var(--color-text-muted)]">
          {hint}
        </span>
      )}
    </div>
  );
}
