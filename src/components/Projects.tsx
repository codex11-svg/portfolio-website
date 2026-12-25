import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X } from "lucide-react";
import { GithubIcon } from "./Icons";
import WebGLPreview from "./WebGLPreview";
import {
  wodniackProjects,
  getProjectImage,
  type WorkItem,
} from "../data/wodniackProjects";

gsap.registerPlugin(ScrollTrigger);

const HEADER_LETTERS = ["W", "O", "R", "K"];
const PREVIEW_W = 300;
const PREVIEW_H = 225;

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeSrc, setActiveSrc] = useState<string>("");
  const [hoverStamp, setHoverStamp] = useState(0);
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });
  const [selected, setSelected] = useState<WorkItem | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const lastPosRef = useRef({ x: 0, y: 0, t: 0 });
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);
  const quickRotRef = useRef<gsap.QuickToFunc | null>(null);

  const thumbnails = useMemo(() => {
    if (typeof document === "undefined") return {} as Record<string, string>;
    const map: Record<string, string> = {};
    for (const item of wodniackProjects) {
      map[item.id] = getProjectImage(item);
    }
    return map;
  }, []);

  useEffect(() => {
    const check = () =>
      setIsMobile(
        window.matchMedia("(max-width: 767px)").matches ||
          window.matchMedia("(pointer: coarse)").matches
      );
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const el = previewRef.current;
    if (!el || isMobile) return;
    quickXRef.current = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    quickYRef.current = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    quickRotRef.current = gsap.quickTo(el, "rotation", {
      duration: 0.4,
      ease: "power3.out",
    });
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) return;
    const hideOnScroll = () => {
      if (!hoveredId) return;
      setHoveredId(null);
      if (previewRef.current) {
        gsap.to(previewRef.current, {
          scale: 0.88,
          opacity: 0,
          duration: 0.2,
          ease: "power2.out",
        });
      }
    };
    window.addEventListener("scroll", hideOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", hideOnScroll);
  }, [hoveredId, isMobile]);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".wodniack-letter", {
        yPercent: 105,
        opacity: 0,
        duration: 0.8,
        stagger: 0.03,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".wodniack-header",
          start: "top 92%",
          once: true,
        },
      });

      ScrollTrigger.batch(".work-row-item", {
        start: "top 92%",
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.05,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
          batch.forEach((row) => {
            const divider = row.querySelector(".work-divider");
            if (divider) {
              gsap.fromTo(
                divider,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 0.65,
                  ease: "power3.out",
                  transformOrigin: "left center",
                  clearProps: "transform",
                }
              );
            }
          });
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const computeClampedPos = (clientX: number, clientY: number) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Keep preview cleanly away from the right-hand code column AND inside viewport
    const maxRightX = vw - PREVIEW_W - 220;
    const x = Math.max(24, Math.min(maxRightX, clientX - PREVIEW_W / 2));
    const y = Math.max(80, Math.min(vh - PREVIEW_H - 24, clientY - PREVIEW_H - 18));
    return { x, y };
  };

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const now = performance.now();
    const dt = Math.max(now - lastPosRef.current.t, 16);
    const vx = ((e.clientX - lastPosRef.current.x) / dt) * 16;
    const vy = ((e.clientY - lastPosRef.current.y) / dt) * 16;
    lastPosRef.current = { x: e.clientX, y: e.clientY, t: now };

    const { x, y } = computeClampedPos(e.clientX, e.clientY);
    const clampedRot = Math.max(-5, Math.min(5, vx * 0.2));
    quickXRef.current?.(x);
    quickYRef.current?.(y);
    quickRotRef.current?.(clampedRot);
    setVelocity({ x: vx, y: vy });
  };

  const handleRowEnter = (item: WorkItem, e: React.MouseEvent<HTMLButtonElement>) => {
    if (isMobile) return;
    const src = thumbnails[item.id] ?? getProjectImage(item);
    setActiveSrc(src);
    setHoveredId(item.id);
    setHoverStamp((s) => s + 1);

    lastPosRef.current = { x: e.clientX, y: e.clientY, t: performance.now() };
    const el = previewRef.current;
    if (el) {
      const { x, y } = computeClampedPos(e.clientX, e.clientY);
      gsap.killTweensOf(el, "scale,opacity");
      gsap.set(el, { x, y });
      gsap.to(el, {
        scale: 1,
        opacity: 1,
        duration: 0.35,
        ease: "power3.out",
      });
    }
  };

  const handleListLeave = () => {
    if (isMobile) return;
    setHoveredId(null);
    const el = previewRef.current;
    if (el) {
      gsap.killTweensOf(el, "scale,opacity");
      gsap.to(el, {
        scale: 0.88,
        opacity: 0,
        duration: 0.25,
        ease: "power3.out",
      });
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative px-4 md:px-10 py-20 md:py-28 bg-[#141838] text-[#f9fcf4]"
    >
      {/* Spaced wodniack.dev W O R K + real project count header */}
      <div className="wodniack-header flex items-baseline justify-between gap-4 mb-10 md:mb-14 pb-6 border-b border-white/20">
        <h2
          className="font-d font-bold tracking-[0.14em] leading-none flex items-baseline overflow-hidden"
          style={{ fontSize: "clamp(3rem, 9.5vw, 8.5rem)" }}
          aria-label={`WORK (${wodniackProjects.length})`}
        >
          {HEADER_LETTERS.map((l, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <span className="wodniack-letter inline-block">{l}</span>
            </span>
          ))}
        </h2>

        <span
          className="font-mono font-medium text-[#F596A8] tabular-nums"
          style={{ fontSize: "clamp(1.25rem, 2.8vw, 2.25rem)" }}
        >
          ({String(wodniackProjects.length).padStart(2, "0")})
        </span>
      </div>

      {/* Crisp floating WebGL preview (positioned above & away from right-hand codes) */}
      {!isMobile && (
        <div
          ref={previewRef}
          className="fixed top-0 left-0 z-30 pointer-events-none rounded-[12px] overflow-hidden shadow-2xl border border-white/25 bg-[#101230]"
          style={{
            width: PREVIEW_W,
            height: PREVIEW_H,
            opacity: 0,
            transform: "scale(0.88)",
          }}
        >
          <WebGLPreview
            imageSrc={activeSrc}
            active={hoveredId !== null}
            velocityX={velocity.x}
            velocityY={velocity.y}
            hoverStamp={hoverStamp}
          />
        </div>
      )}

      {/* Vertical numbered project rows (real work only) */}
      <div
        onMouseMove={handleListMouseMove}
        onMouseLeave={handleListLeave}
        className="relative"
      >
        {wodniackProjects.map((item) => (
          <div key={item.id} className="work-row-item relative">
            <button
              type="button"
              onMouseEnter={(e) => handleRowEnter(item, e)}
              onClick={() => setSelected(item)}
              className="group relative w-full min-h-[78px] md:min-h-[96px] py-4 md:py-5 px-2 md:px-4 flex items-center justify-between gap-6 text-left overflow-hidden cursor-pointer"
            >
              {/* Bottom-up sweep fill */}
              <span
                className="pointer-events-none absolute inset-0 bg-[#f9fcf4] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                aria-hidden="true"
              />

              {/* LEFT: Mobile static thumbnail + rolling duplicate project name */}
              <div className="relative z-10 flex items-center gap-4 min-w-0">
                {isMobile && thumbnails[item.id] && (
                  <img
                    src={thumbnails[item.id]}
                    alt={item.client}
                    className="w-16 h-12 rounded-md object-cover shrink-0 border border-white/15"
                    loading="lazy"
                  />
                )}

                <span
                  className="relative inline-flex flex-col overflow-hidden h-[1.15em] leading-[1.15] font-d font-medium tracking-[-0.02em]"
                  style={{ fontSize: "clamp(1.6rem, 3.8vw, 3.4rem)" }}
                >
                  <span className="block text-[#f9fcf4] transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full whitespace-nowrap">
                    {item.client}
                  </span>
                  <span
                    className="block text-[#141838] transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full whitespace-nowrap"
                    aria-hidden="true"
                  >
                    {item.client}
                  </span>
                </span>
              </div>

              {/* RIGHT: monospace code + arrow (always readable above preview layer) */}
              <div className="relative z-40 flex items-center gap-4 shrink-0 pl-4">
                <span className="hidden sm:inline-block font-mono text-xs md:text-sm tracking-tight text-[#f9fcf4]/60 group-hover:text-[#141838] transition-colors duration-300">
                  {item.code}
                </span>
                <ArrowUpRight className="w-5 h-5 text-[#F596A8] group-hover:text-[#141838] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </div>
            </button>

            <div className="work-divider h-px w-full bg-white/20 origin-left" />
          </div>
        ))}
      </div>

      {/* wodniack.dev closing WWWOOORRRRKKKK echo strip */}
      <div className="mt-10 overflow-hidden select-none pointer-events-none" aria-hidden="true">
        <div className="flex w-max animate-marquee whitespace-nowrap font-d font-bold tracking-[0.06em] text-white/10 text-[clamp(2.5rem,6vw,5.5rem)] leading-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="pr-10">
              WWWOOORRRRKKKK
            </span>
          ))}
        </div>
      </div>

      {/* Case-study Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[110] bg-[#101230]/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-[1.5rem] bg-[#f9fcf4] text-[#141838] p-6 md:p-8 border-2 border-[#141838] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 grid place-items-center w-10 h-10 rounded-full bg-[#141838] text-[#f9fcf4] hover:bg-[#F596A8] hover:text-[#141838] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {thumbnails[selected.id] && (
              <div className="rounded-xl overflow-hidden aspect-[4/2.2] mb-5 border border-[#141838]/15">
                <img
                  src={thumbnails[selected.id]}
                  alt={selected.client}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#F596A8] text-[#141838] font-semibold">
                {selected.code}
              </span>
              <span className="font-mono text-xs text-[#141838]/65 uppercase tracking-wider">
                {selected.category} · {selected.year}
              </span>
            </div>

            <h3 className="font-d font-bold tracking-tight text-3xl md:text-5xl leading-none mb-4">
              {selected.client}
            </h3>

            <p className="text-sm md:text-base text-[#141838]/85 leading-relaxed mb-5">
              {selected.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {selected.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#141838]/20 bg-[#141838]/8 px-3 py-1 text-xs font-mono font-medium text-[#141838]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#141838]/15">
              {selected.live && (
                <a
                  href={selected.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#141838] text-[#f9fcf4] font-b text-sm px-6 py-3 hover:bg-[#F596A8] hover:text-[#141838] transition-colors"
                >
                  Visit Live Site <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {selected.github && (
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#141838] text-[#141838] font-b text-sm px-6 py-3 hover:bg-[#141838] hover:text-[#f9fcf4] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" /> Source Code
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
