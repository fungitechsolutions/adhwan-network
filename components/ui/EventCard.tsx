import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Event } from "@/types";

export function EventCard({
  event,
  flip = false,
  className,
}: {
  event: Event;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid items-stretch gap-6 lg:grid-cols-2 lg:gap-10",
        className,
      )}
    >
      <div
        className={cn(
          "relative min-h-70 overflow-hidden border border-border",
          flip && "lg:order-2",
        )}
      >
        <Image
          src={event.imageSrc}
          alt={`${event.name} banner`}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority={false}
        />
      </div>

      <div className={cn("flex flex-col justify-center", flip && "lg:order-1")}>
        <div className="inline-flex w-fit flex-wrap items-center gap-x-2 gap-y-1 border border-border bg-background/30 px-3 py-2 text-[11px] tracking-[0.28em] text-muted-foreground">
          <span className="whitespace-nowrap">{event.date}</span>
          <span className="text-border hidden sm:inline">/</span>
          <span className="whitespace-nowrap">
            {event.venue} — {event.city}
          </span>
        </div>

        <h3 className="mt-4 font-heading text-5xl leading-none tracking-[0.06em] md:text-6xl">
          {event.name}
        </h3>
        <p className="mt-2 font-serif text-lg text-foreground/90">
          {event.tagline}
        </p>
        <p className="mt-4 max-w-prose text-sm leading-7 text-muted-foreground">
          {event.description}
        </p>
      </div>
    </div>
  );
}
