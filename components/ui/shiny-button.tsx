"use client";

import React from "react";
import { motion, type MotionProps } from "motion/react";

import { cn } from "@/lib/utils";

const animationProps: MotionProps = {
  initial: { "--x": "100%", scale: 0.8 },
  animate: { "--x": "-100%", scale: 1 },
  whileTap: { scale: 0.95 },
  transition: {
    repeat: Infinity,
    repeatType: "loop",
    repeatDelay: 1,
    type: "spring",
    stiffness: 20,
    damping: 15,
    mass: 2,
    scale: {
      type: "spring",
      stiffness: 200,
      damping: 5,
      mass: 0.5,
    },
  },
};

interface ShinyButtonProps
  extends Omit<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      keyof MotionProps
    >,
    MotionProps {
  children: React.ReactNode;
  className?: string;
  /** Rendered outside the shine mask so icons stay visible. */
  icon?: React.ReactNode;
  /** `light` = white pill; `dark` = dark pill with light shine */
  tone?: "light" | "dark";
}

export const ShinyButton = React.forwardRef<
  HTMLButtonElement,
  ShinyButtonProps
>(({ children, className, icon, tone = "light", ...props }, ref) => {
  const isDark = tone === "dark";

  return (
    <motion.button
      ref={ref}
      className={cn(
        "group relative inline-flex cursor-pointer items-center justify-center overflow-visible rounded-lg border border-solid px-6 py-2 font-medium backdrop-blur-xl transition-shadow duration-300 ease-in-out hover:shadow",
        className,
      )}
      {...animationProps}
      {...props}
    >
      <span className="relative z-[1] flex size-full items-center justify-center gap-2 text-sm tracking-wide">
        <span
          className="inline-flex items-center"
          style={{
            maskImage:
              "linear-gradient(-75deg,#000 calc(var(--x) + 20%),transparent calc(var(--x) + 30%),#000 calc(var(--x) + 100%))",
            WebkitMaskImage:
              "linear-gradient(-75deg,#000 calc(var(--x) + 20%),transparent calc(var(--x) + 30%),#000 calc(var(--x) + 100%))",
          }}
        >
          {children}
        </span>
        {icon ? (
          <span className="inline-flex shrink-0 items-center">{icon}</span>
        ) : null}
      </span>
      <span
        style={{
          mask: "linear-gradient(rgb(0,0,0), rgb(0,0,0)) content-box exclude,linear-gradient(rgb(0,0,0), rgb(0,0,0))",
          WebkitMask:
            "linear-gradient(rgb(0,0,0), rgb(0,0,0)) content-box exclude,linear-gradient(rgb(0,0,0), rgb(0,0,0))",
          backgroundImage: isDark
            ? "linear-gradient(-75deg,rgba(255,255,255,0.08) calc(var(--x)+20%),rgba(255,255,255,0.55) calc(var(--x)+25%),rgba(255,255,255,0.08) calc(var(--x)+100%))"
            : "linear-gradient(-75deg,rgba(0,0,0,0.06) calc(var(--x)+20%),rgba(0,0,0,0.35) calc(var(--x)+25%),rgba(0,0,0,0.06) calc(var(--x)+100%))",
        }}
        className="pointer-events-none absolute inset-0 z-10 block rounded-[inherit] p-px"
      />
    </motion.button>
  );
});

ShinyButton.displayName = "ShinyButton";
