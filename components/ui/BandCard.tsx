import Image from "next/image"
import { cn } from "@/lib/utils"
import type { Band } from "@/types"

export function BandCard({ band, className }: { band: Band; className?: string }) {
  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-none border border-border bg-card/40",
        "transition-transform duration-200 hover:-translate-y-0.5",
        className
      )}
    >
      <div className="relative aspect-square w-full">
        <Image
          src={band.imageSrc}
          alt={band.name}
          fill
          className="object-cover opacity-90 transition-opacity duration-200 group-hover:opacity-100"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          priority={false}
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/90 via-background/30 to-transparent" />
      </div>

      <div className="space-y-2 p-4">
        <h3 className="font-heading text-3xl leading-none tracking-[0.06em]">
          {band.name}
        </h3>
        <p className="text-sm leading-6 text-muted-foreground">{band.bio}</p>
        {band.tags?.length ? (
          <ul className="flex flex-wrap gap-2 pt-1">
            {band.tags.map((t) => (
              <li
                key={t}
                className="rounded-none border border-border bg-background/30 px-2 py-1 text-[11px] tracking-[0.22em] text-foreground/85"
              >
                {t}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  )
}

