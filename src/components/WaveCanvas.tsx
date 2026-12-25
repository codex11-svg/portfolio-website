import { useEffect, useRef } from "react";
import gsap from "gsap";

type Pt = { x: number; y: number; off: number; vel: number };

/**
 * Interactive dense vertical-line wave field inspired by wodniack.dev.
 * Each point is a spring-damper particle driven by idle sine breathing,
 * radial mouse/touch warp, and live scroll velocity.
 */
export default function WaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let lines: Pt[][] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999, active: false };
    let phase = 0;
    let lastScrollY = window.scrollY;
    let scrollVel = 0;
    let inView = true;

    const build = () => {
      const spacing = w < 640 ? 10 : 12;
      const step = 16;
      lines = [];
      for (let x = spacing / 2; x < w; x += spacing) {
        const line: Pt[] = [];
        for (let y = -step; y <= h + step; y += step) {
          line.push({ x, y, off: 0, vel: 0 });
        }
        lines.push(line);
      }
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onMove);

    const R = 150;
    const R2 = R * R;

    const tick = () => {
      if (w === 0 || !inView) return;

      const curY = window.scrollY;
      scrollVel += (curY - lastScrollY - scrollVel) * 0.15;
      lastScrollY = curY;

      ctx.clearRect(0, 0, w, h);
      const t = prefersReduced ? 0 : performance.now() * 0.001;
      const boost = prefersReduced ? 0 : Math.min(Math.abs(scrollVel) * 0.35, 22);
      phase += scrollVel * 0.012;

      ctx.strokeStyle = "rgba(245, 150, 168, 0.55)";
      ctx.lineWidth = 1;

      for (let li = 0; li < lines.length; li++) {
        const line = lines[li];
        ctx.beginPath();
        for (let i = 0; i < line.length; i++) {
          const p = line[i];
          const breathe = prefersReduced
            ? 0
            : Math.sin(t * 1.1 + li * 0.3 + p.y * 0.02 + phase) * (3.5 + boost * 0.4);
          let acc = (breathe - p.off) * 0.055 - p.vel * 0.14;

          if (mouse.active && !prefersReduced) {
            const dx = p.x + p.off - mouse.x;
            const dy = p.y - mouse.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < R2) {
              const f = Math.exp(-d2 / (R2 * 0.45));
              acc += (dx / R) * 3.0 * f;
            }
          }
          p.vel += acc;
          p.off += p.vel;
          const px = p.x + p.off;

          if (i === 0) {
            ctx.moveTo(px, p.y);
          } else {
            const prev = line[i - 1];
            const prevX = prev.x + prev.off;
            ctx.quadraticCurveTo(prevX, prev.y, (prevX + px) / 2, (prev.y + p.y) / 2);
          }
        }
        ctx.stroke();
      }
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onMove);
    };
  }, []);

  return (
    <div
      className="relative w-full border-y border-white/15 bg-[#101230] overflow-hidden"
      style={{ height: "clamp(120px, 18vh, 210px)" }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full touch-pan-y" />
    </div>
  );
}
