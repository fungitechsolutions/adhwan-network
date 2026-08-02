"use client";

import { useState } from "react";
import { type Colors, Liquid } from "@/components/ui/liquid-gradient";
import { cn } from "@/lib/utils";

const COLORS: Colors = {
  color1: "#FFFFFF",
  color2: "#007cf0",
  color3: "#50e3c2",
  color4: "#FCFCFE",
  color5: "#F9F9FD",
  color6: "#7928ca",
  color7: "#0070f3",
  color8: "#ff0080",
  color9: "#eb367f",
  color10: "#7D7BF4",
  color11: "#00dfd8",
  color12: "#C5C1EA",
  color13: "#ff4d4d",
  color14: "#B6BAF6",
  color15: "#f9cb28",
  color16: "#290ECB",
  color17: "#3F4CC0",
};

type LiquidButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
  size?: "default" | "sm";
};

/** Desktop liquid CTA — mix-blend aurora fill. */
export function LiquidButton({
  children,
  onClick,
  className,
  type = "button",
  "aria-label": ariaLabel,
  size = "default",
}: LiquidButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isSm = size === "sm";
  const radius = isSm ? "rounded-[6px]" : "rounded-full";

  return (
    <div
      className={cn(
        "relative inline-block overflow-visible border border-[var(--hairline)]",
        isSm
          ? "h-8 min-w-[7.5rem] rounded-[6px]"
          : "h-10 w-full rounded-full sm:w-auto sm:min-w-[9.5rem]",
        className,
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute top-[8%] left-1/2 h-[128%] w-[113%] -translate-x-1/2 opacity-70 blur-[19px]",
          radius,
        )}
      >
        <span
          className={cn("absolute inset-0 bg-[#d9d9d9] blur-[6.5px]", radius)}
        />
        <div className={cn("relative h-full w-full overflow-hidden", radius)}>
          <Liquid isHovered={isHovered} colors={COLORS} />
        </div>
      </div>

      <div
        className={cn(
          "pointer-events-none absolute top-1/2 left-1/2 h-[113%] w-[92%] -translate-x-1/2 -translate-y-[40%] bg-[#0a0a12] blur-[7.3px]",
          radius,
        )}
      />

      <div
        className={cn(
          "relative z-[1] h-full w-full overflow-hidden isolate",
          radius,
        )}
      >
        <span className={cn("absolute inset-0 bg-[#d9d9d9]", radius)} />
        <span className={cn("absolute inset-0 bg-black", radius)} />
        <Liquid isHovered={isHovered} colors={COLORS} />
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={`spark-${i}`}
            className={cn(
              "absolute inset-0 border-[3px] border-solid border-white/20 mix-blend-overlay",
              radius,
              i <= 2 ? "blur-[3px]" : i === 3 ? "blur-[5px]" : "blur-[2px]",
            )}
          />
        ))}
        <span
          className={cn(
            "absolute top-1/2 left-1/2 h-[43%] w-[71%] -translate-x-1/2 -translate-y-[40%] bg-[#001133] blur-[15px]",
            radius,
          )}
        />
      </div>

      <button
        type={type}
        aria-label={ariaLabel}
        className={cn(
          "absolute inset-0 z-10 cursor-pointer bg-transparent",
          radius,
        )}
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
      >
        <span
          className={cn(
            "flex h-full items-center justify-center gap-2 font-medium whitespace-nowrap text-white",
            isSm ? "px-2.5 text-sm" : "px-4 text-base",
          )}
        >
          {children}
        </span>
      </button>
    </div>
  );
}
