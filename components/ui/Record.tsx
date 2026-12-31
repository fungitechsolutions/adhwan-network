import { cn } from "@/lib/utils";

/** A vinyl record. Spins, or sits still when the music has stopped. */
export function Record({
  spinning = false,
  className,
}: {
  spinning?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 200"
      className={cn(spinning && "record-spin", className)}
    >
      <circle cx="100" cy="100" r="99" fill="#15181c" />
      {[92, 85, 78, 71, 64, 57, 50].map((r) => (
        <circle
          key={r}
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke="#343a41"
          strokeWidth="1.2"
        />
      ))}
      {/* Light catching the grooves, on opposite sides */}
      <path d="M100 100 58 10a99 99 0 0 1 34-9Z" fill="#fff" opacity="0.16" />
      <path d="M100 100 142 190a99 99 0 0 1-34 9Z" fill="#fff" opacity="0.16" />
      <circle cx="100" cy="100" r="37" fill="var(--brand-green)" />
      <path d="M63 100a37 37 0 0 0 74 0Z" fill="var(--brand-blue)" />
      <circle cx="100" cy="100" r="6" fill="#000" />
    </svg>
  );
}
