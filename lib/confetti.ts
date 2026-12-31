const COLORS = ["#8dc63f", "#0e76bd", "#ffffff", "#d3e94a"];

/** One burst of paper from a point on the screen. Cleans up after itself. */
export function confetti(x: number, y: number) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const width = window.innerWidth;
  const height = window.innerHeight;
  const ratio = Math.min(window.devicePixelRatio, 2);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60";
  canvas.setAttribute("aria-hidden", "true");
  ctx.scale(ratio, ratio);
  document.body.append(canvas);

  const power = Math.min(1, 0.55 + width / 2600);
  const pieces = Array.from({ length: 130 }, (_, i) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;
    const speed = (420 + Math.random() * 820) * power;
    return {
      x,
      y: y + (Math.random() - 0.5) * 120,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      w: 7 + Math.random() * 8,
      h: 5 + Math.random() * 12,
      spin: Math.random() * 6.3,
      turn: (Math.random() - 0.5) * 9,
      flip: 4 + Math.random() * 8,
      color: COLORS[i % COLORS.length],
    };
  });

  const start = performance.now();
  let last = start;
  const tick = (now: number) => {
    const dt = Math.min(0.033, (now - last) / 1000);
    const age = (now - start) / 1000;
    last = now;
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = Math.max(0, Math.min(1, (3.4 - age) / 0.7));
    for (const p of pieces) {
      const drag = Math.exp(-1.7 * dt);
      p.vx *= drag;
      p.vy = p.vy * drag + 760 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.spin += p.turn * dt;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.spin);
      ctx.scale(1, Math.cos(age * p.flip));
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (age < 3.4) requestAnimationFrame(tick);
    else canvas.remove();
  };
  requestAnimationFrame(tick);
}
