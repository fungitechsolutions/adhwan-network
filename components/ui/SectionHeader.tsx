import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  action?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center",
        className,
      )}
    >
      <div
        className={cn(
          "max-w-2xl",
          align === "center" && "text-center",
        )}
      >
        <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--mute)]">
          {eyebrow}
        </p>
        <h2 className="mt-3 text-[32px] font-semibold leading-10 tracking-[-1.28px] text-[var(--ink)] sm:text-[clamp(1.75rem,3vw,2rem)] sm:leading-10">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 text-base leading-6 text-[var(--body)]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
