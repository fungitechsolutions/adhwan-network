"use client";

import { cn } from "@/lib/utils";

type AuroraButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  "aria-label"?: string;
};

/**
 * Mobile-only CTA — spinning aurora border + soft pulse.
 * Intentionally different from the desktop liquid button.
 */
export function AuroraButton({
  children,
  onClick,
  className,
  "aria-label": ariaLabel,
}: AuroraButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className={cn(
        "aurora-btn group relative w-full overflow-hidden rounded-[6px] p-px",
        className,
      )}
    >
      <span className="aurora-btn-spin pointer-events-none absolute inset-[-40%] opacity-90" />
      <span className="aurora-btn-pulse pointer-events-none absolute inset-0 rounded-[6px]" />
      <span className="relative z-[1] flex h-10 w-full items-center justify-center gap-2 rounded-[5px] bg-[var(--canvas)] px-4 text-sm font-medium text-[var(--ink)]">
        {children}
        <span
          aria-hidden
          className="inline-block transition-transform duration-300 group-active:translate-x-0.5"
        >
          →
        </span>
      </span>
    </button>
  );
}
