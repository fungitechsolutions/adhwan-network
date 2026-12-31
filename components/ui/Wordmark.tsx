"use client";

import { useEffect, useRef } from "react";

const TEXT = "ADHWAN";
const BARS = 72;

/** The name as a level meter: bars play inside the letters and jump under the pointer. */
export function Wordmark({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(canvas);
    const blue = css.getPropertyValue("--brand-blue").trim();
    const green = css.getPropertyValue("--brand-green").trim();
    const levels = new Array<number>(BARS).fill(0);
    let width = 0;
    let height = 0;
    let left = 0;
    let frame = 0;
    let visible = false;
    let pointer = -9999;

    const draw = (time: number) => {
      const t = time / 1000;
      const step = width / BARS;
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#2e3238";
      ctx.fillRect(0, 0, width, height);
      const fill = ctx.createLinearGradient(0, height, 0, 0);
      fill.addColorStop(0, blue);
      fill.addColorStop(0.75, green);
      ctx.fillStyle = fill;
      for (let i = 0; i < BARS; i++) {
        const wave =
          0.42 +
          0.2 * Math.sin(i * 0.27 + t * 1.6) +
          0.14 * Math.sin(i * 0.71 - t * 2.5);
        const away = ((i + 0.5) * step - pointer) / (width * 0.09);
        const near = 0.6 * Math.exp(-(away * away));
        const goal = Math.min(1, wave + near);
        levels[i] = still ? goal : levels[i] + (goal - levels[i]) * 0.13;
        const h = levels[i] * height;
        ctx.fillRect(i * step, height - h, step * 0.8, h);
      }
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillText(TEXT, left, height);
      if (visible && !still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      width = canvas.clientWidth;
      if (!width) return;
      // Size the type so the letters run edge to edge, then fit the canvas to it.
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.font = `100px ${css.fontFamily}`;
      const box = ctx.measureText(TEXT);
      const inked = box.actualBoundingBoxLeft + box.actualBoundingBoxRight;
      const scale = width / inked;
      height = Math.floor(box.actualBoundingBoxAscent * scale);
      left = box.actualBoundingBoxLeft * scale;
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.font = `${100 * scale}px ${css.fontFamily}`;
      cancelAnimationFrame(frame);
      draw(performance.now());
    };

    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const inside = e.clientY > box.top - 60 && e.clientY < box.bottom + 40;
      pointer = inside ? e.clientX - box.left : -9999;
    };

    const sizes = new ResizeObserver(() => {
      if (canvas.clientWidth !== width) resize();
    });
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    let gone = false;
    document.fonts.load(`100px ${css.fontFamily}`, TEXT).then(() => {
      if (gone) return;
      resize();
      sizes.observe(canvas);
      views.observe(canvas);
    });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
