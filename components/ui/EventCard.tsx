// LIGHT-THEME SUBSTITUTIONS:
// - Logo panel bg: #fff (white card on warm background reads cleanly)
// - Alt card bg: var(--background-alt)
// - All borders: var(--border)
// - Foreground: var(--foreground)
// - Muted: var(--foreground-muted)
// - Category tag accent: var(--accent-hex) or var(--accent-green)
// - flip=false → logo left, text right
// - flip=true  → text left, logo right
// - Logo uses object-contain so PNG proportions are never distorted
// - Event name removed from logo panel (name lives in text panel heading)
// - Artist lineup + CTA commented out, ready to uncomment

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Event } from "@/types";

export function EventCard({
  event,
  index,
  category,
  categoryColor = "cyan",
  flip = false,
  className,
}: {
  event: Event;
  index?: string;
  category?: string;
  categoryColor?: "cyan" | "green";
  flip?: boolean;
  className?: string;
}) {
  const accentColor =
    categoryColor === "green" ? "var(--accent-green)" : "var(--accent-hex)";

  const logoPanelBorder = flip
    ? "border-l border-border sm:order-2"
    : "border-r border-border sm:order-1";

  const textPanelOrder = flip ? "sm:order-1" : "sm:order-2";

  const logoPanel = (
    <div
      className={cn(
        "relative flex items-center justify-center p-12",
        "min-h-56 sm:min-h-full",
        logoPanelBorder,
      )}
      style={{
        backgroundImage: `radial-gradient(circle, var(--border) 1px, transparent 1px)`,
        backgroundSize: "20px 20px",
      }}
    >
      <div className="relative h-48 w-full max-w-[220px] sm:h-56">
        <Image
          src={event.imageSrc}
          alt={`${event.name} logo`}
          fill
          className="object-contain"
          sizes="(min-width: 640px) 25vw, 50vw"
        />
      </div>
    </div>
  );

  const textPanel = (
    <div
      className={cn(
        "flex flex-col justify-between gap-8 p-8 sm:p-10",
        textPanelOrder,
      )}
    >
      {/* Name + index */}
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-heading text-6xl leading-[0.88] tracking-[0.04em] text-[var(--foreground)] sm:text-7xl">
          {event.name}
        </h3>
        {index && (
          <span className="shrink-0 pt-1 font-mono text-[10px] tracking-[0.3em] text-[var(--border)]">
            {index}
          </span>
        )}
      </div>

      {/* Tagline + description */}
      <div className="space-y-3">
        <p className="font-serif italic text-base leading-relaxed text-[var(--foreground-muted)]">
          {event.tagline}
        </p>
        <p className="max-w-sm text-sm leading-7 text-[var(--foreground-muted)]">
          {event.description}
        </p>
      </div>

      {/* Meta */}
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline gap-5">
          <span className="w-12 shrink-0 font-mono text-[9px] tracking-[0.26em] uppercase text-[var(--foreground-muted)]">
            DATE
          </span>
          <span className="font-mono text-xs tracking-[0.08em] text-[var(--foreground)]">
            {event.date}
          </span>
        </div>
        <div className="flex items-baseline gap-5">
          <span className="w-12 shrink-0 font-mono text-[9px] tracking-[0.26em] uppercase text-[var(--foreground-muted)]">
            VENUE
          </span>
          <span className="font-mono text-xs tracking-[0.08em] text-[var(--foreground)]">
            {event.venue}
          </span>
        </div>
        <div className="flex items-baseline gap-5">
          <span className="w-12 shrink-0 font-mono text-[9px] tracking-[0.26em] uppercase text-[var(--foreground-muted)]">
            CITY
          </span>
          <span className="font-mono text-xs tracking-[0.08em] text-[var(--foreground)]">
            {event.city}
          </span>
        </div>
      </div>

      {/* Artist lineup — uncomment when ready */}
      {/*
      <div className="flex flex-wrap gap-2">
        {event.artists?.map((artist) => (
          <span
            key={artist}
            className="border border-border font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--foreground-muted)] px-2.5 py-1"
          >
            {artist}
          </span>
        ))}
      </div>
      */}

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-border pt-5">
        <div className="flex items-center gap-3">
          {category && (
            <span
              className="border-l-2 pl-2.5 font-mono text-[9px] tracking-[0.26em] uppercase"
              style={{ color: accentColor, borderColor: accentColor }}
            >
              {category}
            </span>
          )}
          {categoryColor === "green" && (
            <span
              className="inline-block h-1.5 w-1.5 animate-pulse rounded-full"
              style={{ background: "var(--accent-green)" }}
            />
          )}
        </div>

        {/* CTA — uncomment when ticket link is ready */}
        {/*
        
          href={event.ticketUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[9px] tracking-[0.22em] uppercase text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground)]"
        >
          Buy Tickets →
        </a>
        */}
      </div>
    </div>
  );

  return (
    <div
      className={cn(
        "grid border border-border sm:grid-cols-2",
        // remove top border on second card to avoid double border
        flip && "-mt-px",
        flip ? "bg-[var(--background-alt)]" : "bg-[var(--background)]",
        className,
      )}
    >
      {flip ? (
        <>
          {textPanel}
          {logoPanel}
        </>
      ) : (
        <>
          {logoPanel}
          {textPanel}
        </>
      )}
    </div>
  );
}
