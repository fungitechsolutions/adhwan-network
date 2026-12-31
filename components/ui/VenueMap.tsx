"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Streets of Butwal and Tilottama from OpenStreetMap, saved in the repo so there
 * is no map service or key. Units are metres from this point; y grows southwards.
 * Each line is [x, y, dx, dy, dx, dy, ...].
 */
const DATA = "/assets/butwal-map.json";
const ORIGIN = { lat: 27.65, lon: 83.47 };
const KX = 111320 * Math.cos((ORIGIN.lat * Math.PI) / 180);
const KY = 110850;

type Kind = "minor" | "main" | "trunk" | "stream" | "river" | "water";
type Streets = Record<Kind, number[][]>;
type Camera = { x: number; y: number; w: number };
export type Spot = {
  name: string;
  lat: number;
  lon: number;
  /** Set when only the neighbourhood is known: metres around the point. */
  radius?: number;
};

const place = (s: { lat: number; lon: number }) => ({
  x: (s.lon - ORIGIN.lon) * KX,
  y: -(s.lat - ORIGIN.lat) * KY,
});

/** Smooth pan and zoom between two views (van Wijk and Nuij). */
function flight(a: Camera, b: Camera) {
  const rho = 1.25;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d = Math.hypot(dx, dy);
  if (d < 1) {
    const s = Math.log(b.w / a.w);
    return {
      length: Math.abs(s) / rho,
      at: (t: number) => ({ x: b.x, y: b.y, w: a.w * Math.exp(s * t) }),
    };
  }
  const r2 = rho * rho;
  const b0 = (b.w ** 2 - a.w ** 2 + r2 * r2 * d * d) / (2 * a.w * r2 * d);
  const b1 = (b.w ** 2 - a.w ** 2 - r2 * r2 * d * d) / (2 * b.w * r2 * d);
  const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0);
  const r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
  const length = (r1 - r0) / rho;
  return {
    length,
    at: (t: number) => {
      const s = t * length;
      const u =
        (a.w / (r2 * d)) *
        (Math.cosh(r0) * Math.tanh(rho * s + r0) - Math.sinh(r0));
      return {
        x: a.x + u * dx,
        y: a.y + u * dy,
        w: (a.w * Math.cosh(r0)) / Math.cosh(rho * s + r0),
      };
    },
  };
}

function toPaths(streets: Streets) {
  const paths = {} as Record<Kind, Path2D>;
  for (const kind of Object.keys(streets) as Kind[]) {
    const path = new Path2D();
    for (const line of streets[kind]) {
      let x = line[0];
      let y = line[1];
      path.moveTo(x, y);
      for (let i = 2; i < line.length; i += 2) {
        x += line[i];
        y += line[i + 1];
        path.lineTo(x, y);
      }
    }
    paths[kind] = path;
  }
  return paths;
}

/** A dark map of the venues that flies to whichever one is active. */
export function VenueMap({
  spots,
  active,
  onSelect,
  className,
}: {
  spots: Spot[];
  active: number | null;
  onSelect: (index: number | null) => void;
  className?: string;
}) {
  const [ready, setReady] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pins = useRef<(HTMLButtonElement | null)[]>([]);
  const go = useRef<((index: number | null) => void) | null>(null);
  const target = useRef(active);

  useEffect(() => {
    const frame = box.current;
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!frame || !el || !ctx) return;

    const css = getComputedStyle(el);
    const blue = css.getPropertyValue("--brand-blue").trim();
    const green = css.getPropertyValue("--brand-green").trim();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = spots.map(place);
    let paths: Record<Kind, Path2D> | null = null;
    let width = 0;
    let height = 0;
    let ratio = 1;
    let camera: Camera = { x: 0, y: 0, w: 10000 };
    let reveal = still ? 1 : 0;
    let raf = 0;
    let gone = false;

    /** `w` is how many metres fit across the frame. */
    const view = (index: number | null): Camera => {
      if (index !== null) {
        const wide = spots[index].radius ? 2600 : 1700;
        return { ...points[index], w: wide * Math.max(0.6, width / 640) };
      }
      const xs = points.map((p) => p.x);
      const ys = points.map((p) => p.y);
      const tall = Math.max(...ys) - Math.min(...ys);
      return {
        x: (Math.max(...xs) + Math.min(...xs)) / 2,
        y: (Math.max(...ys) + Math.min(...ys)) / 2,
        w: ((tall * 1.5) / height) * width,
      };
    };

    const draw = () => {
      const scale = width / camera.w;
      const px = (min: number, metres: number) =>
        Math.max(min, metres * scale) / scale;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, el.width, el.height);
      if (paths) {
        ctx.setTransform(
          ratio * scale,
          0,
          0,
          ratio * scale,
          ratio * (width / 2 - camera.x * scale),
          ratio * (height / 2 - camera.y * scale),
        );
        ctx.save();
        if (reveal < 1) {
          const out = Math.hypot(width, height) / 2 / scale;
          ctx.beginPath();
          ctx.arc(camera.x, camera.y, out * reveal, 0, 6.2832);
          ctx.clip();
        }
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        const stroke = (kind: Kind, color: string, size: number, a = 1) => {
          ctx.globalAlpha = a;
          ctx.strokeStyle = color;
          ctx.lineWidth = size;
          ctx.stroke(paths![kind]);
        };
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = blue;
        ctx.fill(paths.water);
        stroke("stream", blue, px(0.6, 5), 0.5);
        stroke("river", blue, px(2, 40), 0.75);
        stroke("minor", "#8fa3b3", px(0.5, 7), 0.42);
        stroke("main", "#c9d6df", px(1, 11), 0.6);
        stroke("trunk", green, px(2.4, 18), 0.95);
        ctx.restore();
        spots.forEach((spot, i) => {
          if (!spot.radius) return;
          ctx.beginPath();
          ctx.arc(points[i].x, points[i].y, spot.radius, 0, 6.2832);
          ctx.globalAlpha = 0.22 * reveal;
          ctx.fillStyle = "#fff";
          ctx.fill();
          ctx.globalAlpha = 0.9 * reveal;
          ctx.strokeStyle = "#fff";
          ctx.lineWidth = 1.5 / scale;
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
      }
      points.forEach((p, i) => {
        const pin = pins.current[i];
        if (!pin) return;
        const x = width / 2 + (p.x - camera.x) * scale;
        const y = height / 2 + (p.y - camera.y) * scale;
        pin.style.transform = `translate(${x}px, ${y}px)`;
        const inside = x > -20 && x < width + 20 && y > -20 && y < height + 20;
        pin.style.visibility = inside ? "" : "hidden";
      });
    };

    const animate = (time: number, step: (t: number) => void) => {
      cancelAnimationFrame(raf);
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / time));
        step(t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
        draw();
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    go.current = (index) => {
      target.current = index;
      if (!width) return;
      const next = view(index);
      if (still || !paths) {
        camera = next;
        draw();
        return;
      }
      const path = flight(camera, next);
      const shown = reveal;
      animate(Math.min(2200, 700 + path.length * 480), (t) => {
        camera = path.at(t);
        reveal = shown + (1 - shown) * t;
      });
    };

    const resize = new ResizeObserver(() => {
      width = frame.clientWidth;
      height = frame.clientHeight;
      if (!width || !height) return;
      ratio = Math.min(window.devicePixelRatio, 2);
      el.width = width * ratio;
      el.height = height * ratio;
      cancelAnimationFrame(raf);
      if (paths && reveal > 0) reveal = 1;
      camera = view(target.current);
      draw();
    });
    resize.observe(frame);

    const load = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        load.disconnect();
        fetch(DATA)
          .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
          .then((streets: Streets) => {
            if (gone) return;
            paths = toPaths(streets);
            if (still) draw();
            else show.observe(frame);
            setReady(true);
          })
          // The pins and the list still work without the streets.
          .catch(() => !gone && setReady(true));
      },
      { rootMargin: "800px" },
    );
    const show = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show.disconnect();
        if (reveal === 0)
          animate(1900, (t) => {
            reveal = t;
          });
      },
      { threshold: 0.3 },
    );
    load.observe(frame);
    return () => {
      gone = true;
      go.current = null;
      cancelAnimationFrame(raf);
      resize.disconnect();
      load.disconnect();
      show.disconnect();
    };
  }, [spots]);

  useEffect(() => {
    if (target.current !== active) go.current?.(active);
  }, [active]);

  return (
    <div
      ref={box}
      className={cn("relative overflow-hidden bg-[#05090d]", className)}
    >
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
      <div
        className={cn(
          "transition-opacity duration-700",
          ready ? "opacity-100" : "opacity-0",
        )}
      >
        {spots.map((spot, i) => (
          <button
            key={spot.name}
            ref={(el) => {
              pins.current[i] = el;
            }}
            type="button"
            aria-label={`Show ${spot.name} on the map`}
            aria-pressed={active === i}
            onClick={() => onSelect(active === i ? null : i)}
            className={cn(
              "map-pin focus-ring absolute top-0 left-0 -mt-6 -ml-6 flex h-12 cursor-pointer items-center",
              active === i && "map-pin-on z-10",
            )}
          >
            <span className="flex size-12 items-center justify-center">
              {spot.radius ? null : <span className="map-dot" />}
            </span>
            <span
              className={cn(
                "display -ml-1 px-2.5 py-1.5 text-xl leading-none whitespace-nowrap transition-colors",
                active === i
                  ? "bg-[var(--brand-green)] text-black"
                  : "bg-black/85 text-white",
              )}
            >
              {spot.name}
            </span>
          </button>
        ))}
      </div>
      {active !== null ? (
        <button
          type="button"
          onClick={() => onSelect(null)}
          className="btn-fill focus-ring absolute! top-4 right-4 min-h-11 rounded-full border border-white/70 bg-black/80 px-5 text-base font-semibold"
        >
          Show all
        </button>
      ) : null}
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring absolute right-0 bottom-0 bg-black/80 px-3 py-1.5 text-sm text-white/80 hover:text-white"
      >
        © OpenStreetMap contributors
      </a>
    </div>
  );
}
