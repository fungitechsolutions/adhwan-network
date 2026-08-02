import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Event } from "@/types";

const DEFAULT_COVER =
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&q=80";

export function EventCard({
  event,
  index,
  category,
  coverSrc,
  className,
}: {
  event: Event;
  index?: string;
  category?: string;
  coverSrc?: string;
  categoryColor?: "orange" | "green";
  flip?: boolean;
  className?: string;
}) {
  return (
    <a
      href={`#${event.id}`}
      className={cn(
        "group relative block aspect-[4/5] overflow-hidden rounded-xl border border-[var(--hairline)] sm:aspect-[3/4]",
        className,
      )}
      style={{ background: "var(--card)" }}
    >
      <Image
        src={coverSrc ?? DEFAULT_COVER}
        alt=""
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        sizes="(min-width: 1024px) 40vw, 90vw"
      />
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.35) 50%, rgba(10,10,10,0.2) 100%)",
        }}
        aria-hidden
      />

      <div className="absolute top-5 left-5 flex items-center gap-3">
        {index ? (
          <span className="font-mono text-[11px] tabular-nums text-[var(--mute)]">
            {index}
          </span>
        ) : null}
        {category ? (
          <span className="font-mono text-[10px] uppercase tracking-wide text-[var(--link)]">
            {category}
          </span>
        ) : null}
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
        <div className="relative mb-4 h-14 w-28 opacity-90 transition-opacity group-hover:opacity-100">
          <Image
            src={event.imageSrc}
            alt={`${event.name} logo`}
            fill
            className="object-contain object-left brightness-0 invert"
            sizes="112px"
          />
        </div>
        <h3 className="text-2xl font-semibold leading-tight tracking-[-0.4px] text-[var(--ink)] sm:text-3xl">
          {event.name}
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-5 text-[var(--body)] opacity-80 transition-opacity duration-300 group-hover:opacity-100">
          {event.tagline}
        </p>
        <span className="mt-5 inline-flex items-center font-mono text-[11px] uppercase tracking-wide text-[var(--ink)] transition-colors group-hover:text-[var(--link)]">
          Explore now
        </span>
      </div>
    </a>
  );
}
