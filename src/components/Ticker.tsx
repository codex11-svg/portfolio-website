import { useEffect, useRef } from "react";
import gsap from "gsap";

const SEGMENT =
  "▸ 01001110 01001001 01001000 01000001 01001100  /////  CHIPLUN · IN  /////  ECS 3RD YR  /////  NEXT.JS · TS · THREE.JS  /////  OFFLINE-FIRST PWAS  /////  GSAP · LENIS  ◂  ";

/**
 * Scroll-velocity-coupled seamless infinite marquee inspired by wodniack.dev.
 * Scrolling down accelerates the drift; scrolling up gently reverses it.
 */
export default function Ticker() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let x = 0;
    let lastScrollY = window.scrollY;
    let scrollVel = 0;

    const tick = () => {
      const half = track.scrollWidth / 2;
      if (half <= 0) return;

      const curY = window.scrollY;
      scrollVel += (curY - lastScrollY - scrollVel) * 0.14;
      lastScrollY = curY;

      const speed = 0.85 + Math.max(-6, Math.min(8, scrollVel * 0.25));
      x -= speed;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      track.style.transform = `translate3d(${x}px, 0, 0)`;
    };

    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <div
      className="flex h-10 items-center overflow-hidden border-y border-white/15 bg-[#101230] text-[#F596A8]"
      aria-hidden="true"
    >
      <div
        ref={trackRef}
        className="flex whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em]"
        style={{ willChange: "transform" }}
      >
        {[0, 1].map((half) => (
          <span key={half} className="flex shrink-0">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className="pr-4">
                {SEGMENT}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
