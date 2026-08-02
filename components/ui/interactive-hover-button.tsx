import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

type InteractiveHoverButtonProps =
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: string;
  };

export function InteractiveHoverButton({
  children,
  className,
  href,
  ...props
}: InteractiveHoverButtonProps) {
  const classes = cn(
    // inline-flex required — overflow-hidden is ignored on inline <a>/Link
    "group relative inline-flex w-auto cursor-pointer overflow-hidden rounded-full border border-[var(--hairline)] bg-[var(--canvas-elevated)] p-2 px-6 text-center font-semibold text-[var(--ink)]",
    className,
  );

  const content = (
    <>
      <div className="flex items-center justify-center gap-2">
        <div className="h-2 w-2 shrink-0 rounded-full bg-[var(--ink)] transition-all duration-300 group-hover:scale-[100.8]" />
        <span className="inline-block text-sm transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
          {children}
        </span>
      </div>
      <div className="absolute top-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 text-[var(--on-primary)] opacity-0 transition-all duration-300 group-hover:-translate-x-5 group-hover:opacity-100">
        <span className="text-sm">{children}</span>
        <ArrowRight className="size-4 shrink-0" />
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
