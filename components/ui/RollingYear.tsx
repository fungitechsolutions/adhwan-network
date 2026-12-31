/** Tape-counter digits that roll to the given year. */
export function RollingYear({ year }: { year: string }) {
  return (
    <p className="display flex leading-none">
      <span className="sr-only">{year}</span>
      {[...year].map((digit, i) => (
        <span key={i} aria-hidden className="block h-[1.1em] overflow-hidden">
          <span
            className="block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            style={{ transform: `translateY(${Number(digit) * -10}%)` }}
          >
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n} className="block h-[1.1em] leading-[1.1]">
                {n}
              </span>
            ))}
          </span>
        </span>
      ))}
    </p>
  );
}
