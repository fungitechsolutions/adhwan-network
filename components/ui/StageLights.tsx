"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/** x: where the lamp hangs, tilt: resting angle, sway: seconds per swing. */
const LAMPS = [
  { x: 6, tilt: -24, sway: 11, color: "var(--brand-blue)" },
  { x: 24, tilt: -10, sway: 14, color: "var(--brand-green)" },
  { x: 42, tilt: 8, sway: 12, color: "var(--brand-blue)" },
  { x: 60, tilt: -7, sway: 15, color: "var(--brand-blue)" },
  { x: 78, tilt: 12, sway: 13, color: "var(--brand-green)" },
  { x: 95, tilt: 25, sway: 10, color: "var(--brand-blue)" },
];

/** Moving-head beams that switch on in turn, sway, and lean to the pointer. */
export function StageLights({ className }: { className?: string }) {
  const aim = useMotionValue(0);
  const lean = useSpring(aim, { stiffness: 40, damping: 16 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const onMove = (e: PointerEvent) =>
      aim.set((0.5 - e.clientX / window.innerWidth) * 26);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [aim]);

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen",
        className,
      )}
    >
      {LAMPS.map((lamp, i) => (
        <motion.div
          key={lamp.x}
          className="absolute top-0 -ml-[28vmax] h-[125%] w-[56vmax] origin-top motion-reduce:transform-none!"
          style={{ left: `${lamp.x}%`, rotate: lean }}
        >
          <div
            className="beam"
            style={
              {
                "--beam": lamp.color,
                "--tilt": `${lamp.tilt}deg`,
                "--sway": `${lamp.sway}s`,
                "--on": `${0.25 + i * 0.16}s`,
              } as React.CSSProperties
            }
          />
        </motion.div>
      ))}
    </div>
  );
}
