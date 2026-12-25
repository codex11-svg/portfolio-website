import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X } from "lucide-react";
import { Star, Squiggle } from "./Stickers";
import { GithubIcon } from "./Icons";
import { projects, projectCategories, type Project } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".work-title-line").forEach((el, i) => {
        gsap.fromTo(
          el,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.95,
            ease: "power4.out",
            delay: i * 0.08,
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      });
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 70, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            delay: (i % 3) * 0.08,
            scrollTrigger: { trigger: el, start: "top 92%" },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, [activeCategory]);

  const tilt = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(e.currentTarget, {
      rotateY: x * 8,
      rotateX: y * -8,
      scale: 1.02,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 800,
    });
  };

  const untilt = (e: React.MouseEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      duration: 0.6,
      ease: "elastic.out(1,0.5)",
    });
  };

  return (
    <section
      id="projects"
      ref={rootRef}
      className="relative px-4 md:px-8 py-20 md:py-32"
    >
      <Star className="absolute top-10 right-[8%] w-12 animate-floaty pointer-events-none" />
      <Squiggle className="absolute bottom-6 left-[6%] w-40 opacity-60 pointer-events-none" />

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-16">
        <div>
          <div className="overflow-hidden">
            <p className="work-title-line font-b uppercase tracking-[0.25em] text-sm text-[#F596A8]">
              Work · {String(projects.length).padStart(2, "0")}
            </p>
          </div>
          <div className="overflow-hidden">
            <h2 className="work-title-line h2-exact font-d font-bold">
              on the screen
            </h2>
          </div>
        </div>

        {/* Category filter pills */}
        <div className="flex flex-wrap items-center gap-2">
          {projectCategories.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full font-b pill-text px-5 py-3 border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#F596A8] text-[#141838] border-[#F596A8]"
                    : "bg-[#46517b]/40 text-[#f9fcf4] border-[#615e83] hover:bg-[#f9fcf4] hover:text-[#141838]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
        {filtered.map((p) => (
          <article
            key={p.id}
            onMouseMove={tilt}
            onMouseLeave={untilt}
            onClick={() => setSelected(p)}
            className="work-card group relative rounded-[1.25rem] border border-[#615e83] bg-[#101230] overflow-hidden cursor-pointer hover:border-[#F596A8] transition-colors duration-500 flex flex-col"
          >
            {/* Top visual poster header */}
            <div className="relative overflow-hidden p-6 min-h-[175px] flex flex-col justify-between bg-[#141838]">
              <div
                className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full opacity-25 blur-2xl group-hover:opacity-45 transition-opacity duration-500"
                style={{ backgroundColor: p.accent }}
              />
              <div className="flex items-start justify-between gap-2 relative z-10">
                <span
                  className="inline-flex items-center rounded-full px-3 py-1.5 pill-text font-b text-[#141838]"
                  style={{ backgroundColor: p.accent }}
                >
                  {p.isLatest ? "Latest" : p.eyebrow}
                </span>
                <span className="grid place-items-center w-10 h-10 rounded-full bg-[#f9fcf4] text-[#141838] translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>
              <h3 className="relative z-10 font-d font-bold tracking-tight text-2xl md:text-3xl leading-[1.05] text-[#f9fcf4] mt-6">
                {p.title}
              </h3>
            </div>

            <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-xs font-b uppercase tracking-wider text-[#6f7ba9]">
                    {p.category}
                  </span>
                  <span className="font-b text-sm text-[#F596A8]">{p.year}</span>
                </div>
                <p className="text-sm md:text-base text-[#f9fcf4]/75 leading-relaxed">
                  {p.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#615e83] px-3 py-1 pill-text font-b bg-[#46517b]/40 text-[#f9fcf4]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Case-study Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[110] bg-[#101230]/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-xl w-full rounded-[1.5rem] bg-[#f9fcf4] text-[#141838] p-6 md:p-8 border-2 border-[#141838] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 grid place-items-center w-10 h-10 rounded-full bg-[#141838] text-[#f9fcf4] hover:bg-[#F596A8] hover:text-[#141838] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span
              className="inline-flex rounded-full px-3.5 py-1.5 pill-text font-b text-[#141838] mb-4"
              style={{ backgroundColor: selected.accent }}
            >
              {selected.eyebrow} · {selected.year}
            </span>

            <h3 className="font-d font-bold tracking-tight text-3xl md:text-5xl leading-none mb-4">
              {selected.title}
            </h3>

            <p className="text-sm md:text-base text-[#141838]/85 leading-relaxed mb-5">
              {selected.longDescription}
            </p>

            {selected.highlights && selected.highlights.length > 0 && (
              <ul className="space-y-1.5 mb-6">
                {selected.highlights.map((h) => (
                  <li
                    key={h}
                    className="text-sm font-medium text-[#141838] flex items-center gap-2"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0 border border-[#141838]"
                      style={{ backgroundColor: selected.accent }}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-2 mb-6">
              {selected.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#141838]/25 bg-[#141838]/8 px-3 py-1 pill-text font-b text-[#141838]"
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
                  className="inline-flex items-center gap-2 rounded-full bg-[#141838] text-[#f9fcf4] font-b pill-text px-5 py-3 hover:bg-[#F596A8] hover:text-[#141838] transition-colors"
                >
                  Visit Live Site <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              <a
                href={selected.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#141838] text-[#141838] font-b pill-text px-5 py-3 hover:bg-[#141838] hover:text-[#f9fcf4] transition-colors"
              >
                <GithubIcon className="w-4 h-4" /> Source Code
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
