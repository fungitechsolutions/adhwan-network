import { cn } from "@/lib/utils";

const LINES = Array.from({ length: 22 }, (_, i) => {
  const o = i * 7;
  return `M0 ${40 + o} C 220 ${20 + o * 1.5}, 380 ${230 + o * 0.35}, 640 ${190 + o * 0.5} S 1060 ${20 + o * 1.3}, 1280 ${90 + o * 0.8}`;
});

/** Decorative sound-wave lines behind centred sections. */
export function WaveLines({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1280 360"
      preserveAspectRatio="none"
      fill="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 h-[360px] w-full stroke-white/15",
        className,
      )}
    >
      {LINES.map((d) => (
        <path key={d} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
