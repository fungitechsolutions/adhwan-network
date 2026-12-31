"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const GRAVITY = 2600;
const DAMPING = 1.3;

/**
 * A crew pass on a lanyard. It swings in when it comes into view, sways with
 * the scroll, and can be grabbed and thrown. Hangs still with reduced motion.
 */
export function CrewPass({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const area = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const strap = useRef<SVGPathElement>(null);

  useEffect(() => {
    const box = area.current;
    const pass = card.current;
    const line = strap.current;
    if (!box || !pass || !line) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // The clip, measured from where the lanyard hangs.
    let length = pass.offsetTop;
    let x = -length * 0.95;
    let y = length * 0.2;
    let vx = 0;
    let vy = 0;
    let tilt = 0;
    let spin = 0;
    let raf = 0;
    let last = 0;
    let visible = false;
    let shown = false;
    let grab: { id: number; dx: number; dy: number } | null = null;
    let goal = { x: 0, y: 0 };
    let scroll = window.scrollY;

    const paint = () => {
      const reach = Math.hypot(x, y);
      const slack = Math.max(0, length - reach);
      pass.style.transform = `translate(${x}px, ${y - length}px) rotate(${tilt}rad)`;
      line.setAttribute(
        "d",
        `M0 0 Q${x / 2 + slack * 0.25} ${y / 2 + slack * 0.7} ${x} ${y}`,
      );
    };

    const step = (dt: number) => {
      if (grab) {
        // Follow the hand, but the lanyard only reaches so far.
        const far = Math.hypot(goal.x, goal.y) || 1;
        const max = length * 1.12;
        const k = far > max ? max / far : 1;
        const nx = x + (goal.x * k - x) * Math.min(1, dt * 22);
        const ny = y + (goal.y * k - y) * Math.min(1, dt * 22);
        vx = (nx - x) / dt;
        vy = (ny - y) / dt;
        x = nx;
        y = ny;
      } else {
        const drag = Math.exp(-DAMPING * dt);
        vx *= drag;
        vy = vy * drag + GRAVITY * dt;
        x += vx * dt;
        y += vy * dt;
        const reach = Math.hypot(x, y) || 1;
        if (reach > length) {
          const ux = x / reach;
          const uy = y / reach;
          x = ux * length;
          y = uy * length;
          const out = vx * ux + vy * uy;
          if (out > 0) {
            // Taut: a small bounce along the strap, the rest keeps swinging.
            const bounce = out > 500 ? 1.18 : 1;
            vx -= out * bounce * ux;
            vy -= out * bounce * uy;
          }
        }
      }
      // The card lags behind the strap, then settles in line with it.
      const line = Math.atan2(-x, Math.max(y, length * 0.25));
      spin += ((line - tilt) * 130 - spin * 9) * dt;
      tilt += spin * dt;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      for (let i = 0; i < 4; i++) step(Math.max(dt, 0.001) / 4);
      paint();
      const resting =
        !grab &&
        Math.abs(x) < 0.3 &&
        Math.hypot(vx, vy) < 3 &&
        Math.abs(spin) < 0.003 &&
        Math.abs(tilt) < 0.002;
      raf = visible && !resting ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (raf || !visible || !shown) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      grab = { id: e.pointerId, dx: e.clientX - x, dy: e.clientY - y };
      goal = { x, y };
      pass.setPointerCapture(e.pointerId);
      wake();
    };
    const onMove = (e: PointerEvent) => {
      if (grab?.id !== e.pointerId) return;
      goal = { x: e.clientX - grab.dx, y: e.clientY - grab.dy };
    };
    const onUp = (e: PointerEvent) => {
      if (grab?.id === e.pointerId) grab = null;
    };
    const onScroll = () => {
      const by = window.scrollY - scroll;
      scroll = window.scrollY;
      if (!visible || !shown || grab) return;
      vx += Math.max(-60, Math.min(60, by * 0.5));
      wake();
    };

    pass.style.opacity = "0";
    line.style.opacity = "0";
    const views = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (entry.intersectionRatio >= 0.3 && !shown) {
          shown = true;
          pass.style.opacity = "";
          line.style.opacity = "";
        }
        wake();
      },
      { threshold: [0, 0.3] },
    );
    views.observe(box);
    const resize = new ResizeObserver(() => {
      const next = pass.offsetTop;
      if (next === length) return;
      x *= next / length;
      y *= next / length;
      length = next;
      paint();
      wake();
    });
    resize.observe(box);
    pass.addEventListener("pointerdown", onDown);
    pass.addEventListener("pointermove", onMove);
    pass.addEventListener("pointerup", onUp);
    pass.addEventListener("pointercancel", onUp);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      views.disconnect();
      resize.disconnect();
      pass.removeEventListener("pointerdown", onDown);
      pass.removeEventListener("pointermove", onMove);
      pass.removeEventListener("pointerup", onUp);
      pass.removeEventListener("pointercancel", onUp);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={area} className={cn("relative", className)}>
      <svg
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-px w-px overflow-visible"
      >
        <defs>
          {/* The strap fades out where it hangs from, rather than ending in mid-air. */}
          <radialGradient
            id="strap-fade"
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="80"
          >
            <stop offset="0" stopColor="var(--brand-green)" stopOpacity="0" />
            <stop offset="1" stopColor="var(--brand-green)" />
          </radialGradient>
        </defs>
        <path
          ref={strap}
          d="M0 0 V160"
          fill="none"
          stroke="url(#strap-fade)"
          strokeWidth="16"
          strokeLinejoin="round"
          className="transition-opacity duration-300"
        />
      </svg>
      <div
        ref={card}
        className="relative mx-auto w-[86%] max-w-[370px] md:w-full origin-top cursor-grab touch-pan-y transition-opacity duration-300 select-none active:cursor-grabbing"
      >
        <span
          aria-hidden
          className="absolute -top-3 left-1/2 z-10 h-10 w-7 -translate-x-1/2 rounded-md bg-gradient-to-b from-[#e8eaed] to-[#8b9097]"
        />
        <div className="rounded-[22px] bg-[var(--brand-blue)] p-4 pt-12 pb-16 shadow-[0_30px_60px_rgb(0_0_0/0.55)] sm:p-5 sm:pt-14 sm:pb-[clamp(4rem,6.5vw,6rem)]">
          <p
            aria-hidden
            className="display flex items-end justify-between pb-4 text-white"
          >
            <span className="text-5xl leading-none sm:text-6xl">Crew</span>
            <span className="text-right text-lg leading-tight sm:text-xl">
              Adhwan
              <br />
              Network
            </span>
          </p>
          <div className="relative aspect-[1284/1485] overflow-hidden rounded-lg">
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              draggable={false}
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
