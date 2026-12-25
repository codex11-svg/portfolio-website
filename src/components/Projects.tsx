import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X } from "lucide-react";
import { GithubIcon } from "./Icons";
import ThreeBackdrop from "./ThreeBackdrop";
import {
  wodniackProjects,
  getProjectImage,
  type WorkItem,
} from "../data/wodniackProjects";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ["All", "Full Stack", "Backend", "Frontend", "Systems"];

function mapCategory(item: WorkItem): string {
  const c = item.category.toLowerCase();
  if (c.includes("backend") || c.includes("institutional") || c.includes("api")) return "Backend";
  if (c.includes("community") || c.includes("frontend")) return "Frontend";
  if (c.includes("cli") || c.includes("automation") || c.includes("systems")) return "Systems";
  return "Full Stack";
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState<WorkItem | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return wodniackProjects;
    return wodniackProjects.filter((item) => mapCategory(item) === activeCategory);
  }, [activeCategory]);

  const thumbnails = useMemo(() => {
    if (typeof document === "undefined") return {} as Record<string, string>;
    const map: Record<string, string> = {};
    for (const item of wodniackProjects) {
      map[item.id] = getProjectImage(item);
    }
    return map;
  }, []);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".work3d-head", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          once: true,
        },
      });

      ScrollTrigger.batch(".polaroid-3d-card", {
        start: "top 92%",
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { y: 48, opacity: 0, rotateX: 12 },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              duration: 0.7,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        },
      });
    }, root);

    return () => ctx.revert();
  }, [activeCategory]);

  // Subtle in-place 3D tilt on each card itself (zero floating popup box!)
  const handleTilt = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rotY = (px - 0.5) * 14;
    const rotX = (0.5 - py) * 12;

    gsap.to(card, {
      rotateX: rotX,
      rotateY: rotY,
      z: 28,
      scale: 1.02,
      duration: 0.3,
      ease: "power2.out",
      transformPerspective: 1100,
      overwrite: "auto",
    });

    const sheen = card.querySelector(".card-sheen") as HTMLElement | null;
    if (sheen) {
      sheen.style.opacity = "1";
      sheen.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.28), transparent 62%)`;
    }
  };

  const handleUntilt = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      z: 0,
      scale: 1,
      duration: 0.55,
      ease: "elastic.out(1, 0.5)",
      overwrite: "auto",
    });
    const sheen = card.querySelector(".card-sheen") as HTMLElement | null;
    if (sheen) sheen.style.opacity = "0";
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative px-4 sm:px-6 md:px-10 py-24 md:py-32 bg-[#141838] text-[#f9fcf4] overflow-hidden border-t border-white/10"
    >
      {/* True WebGL 3D perspective grid, wave distortion, particles & wireframe depth */}
      <ThreeBackdrop />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Clean responsive header (no clipped edge counter) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="work3d-head font-mono uppercase tracking-[0.25em] text-xs md:text-sm text-[#F596A8] mb-3">
              Work · ({String(wodniackProjects.length).padStart(2, "0")}) Real Builds
            </p>
            <h2 className="work3d-head h2-exact font-d font-bold leading-[0.98]">
              on the{" "}
              <span className="text-[#F596A8]">screen</span>
            </h2>
          </div>

          <div className="work3d-head flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full font-b pill-text px-5 py-2.5 border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#F596A8] text-[#141838] border-[#F596A8]"
                      : "bg-[#101230]/75 backdrop-blur text-[#f9fcf4] border-[#615e83] hover:bg-[#f9fcf4] hover:text-[#141838]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* True 3D perspective Polaroid depth grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-9"
          style={{ perspective: "1400px" }}
        >
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              onMouseMove={handleTilt}
              onMouseLeave={handleUntilt}
              onClick={() => setSelected(item)}
              className="polaroid-3d-card group relative rounded-[18px] bg-[#f9fcf4] text-[#141838] p-3.5 pb-5 border-2 border-[#141838] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] cursor-pointer flex flex-col"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Decorative masking tape tab */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 rounded-sm shadow-sm z-20"
                style={{
                  backgroundColor: item.accentA,
                  opacity: 0.9,
                  transform: `translateX(-50%) rotate(${idx % 2 === 0 ? -3 : 3}deg)`,
                }}
              />

              {/* Subtle 3D specular light sheen */}
              <div
                aria-hidden="true"
                className="card-sheen pointer-events-none absolute inset-0 rounded-[16px] z-30 opacity-0 transition-opacity duration-300"
              />

              {/* Peeling corner curl */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 w-0 h-0 border-style-solid border-l-[0px] border-t-[0px] border-b-[20px] border-r-[20px] border-b-[#141838]/20 border-r-transparent group-hover:border-b-[32px] group-hover:border-r-[32px] transition-all duration-300 rounded-br-[16px] z-20"
              />

              {/* Sharp artwork frame */}
              <div
                className="relative rounded-[12px] overflow-hidden aspect-[4/2.7] bg-[#141838] mb-4"
                style={{ transform: "translateZ(18px)" }}
              >
                {thumbnails[item.id] && (
                  <img
                    src={thumbnails[item.id]}
                    alt={item.client}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                )}
                <span
                  className="absolute top-3 left-3 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#141838]"
                  style={{ backgroundColor: item.accentA }}
                >
                  {item.year}
                </span>
                <span className="absolute top-3 right-3 grid place-items-center w-9 h-9 rounded-full bg-[#f9fcf4] text-[#141838] shadow-md transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              {/* Clean Polaroid caption */}
              <div
                className="px-1 flex-1 flex flex-col justify-between gap-3"
                style={{ transform: "translateZ(10px)" }}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h3 className="font-d font-bold tracking-tight text-xl md:text-2xl leading-tight">
                      {item.client}
                    </h3>
                    <span className="font-mono text-[11px] text-[#141838]/55 shrink-0">
                      {item.code.split("/")[0].slice(-2)}/{String(wodniackProjects.length).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-sm text-[#141838]/75 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#141838]/12">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#141838]/8 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#141838]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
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
