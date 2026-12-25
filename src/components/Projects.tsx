import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { GithubIcon } from "./Icons";
import { projects, projectCategories, type Project } from "../data/projects";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-[1440px] mx-auto">
        {/* Dual-tone Trevor-style section heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF9BB4] mb-3">
              Selected Work · {String(projects.length).padStart(2, "0")}
            </p>
            <h2 className="wordmark-display text-5xl sm:text-7xl md:text-8xl text-[#F9FCF4]">
              Projects{" "}
              <span className="editorial-italic text-[#FF9BB4] text-4xl sm:text-6xl md:text-7xl block sm:inline">
                on the screen
              </span>
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            {projectCategories.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#FF9BB4] text-[#1D2440] shadow-lg scale-[1.03]"
                      : "bg-[#252D4F] text-[#F9FCF4] hover:bg-[#6F7BA9]/40"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Peeling Polaroid collage grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 28, rotate: project.tilt }}
                whileInView={{ opacity: 1, y: 0, rotate: project.tilt }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, scale: 0.92 }}
                whileHover={{ rotate: 0, y: -8, scale: 1.02 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setSelected(project)}
                className="polaroid-card polaroid-peel group p-4 pb-6 flex flex-col cursor-pointer"
              >
                {/* Decorative masking tape strip */}
                <span
                  className="tape-strip -top-2.5 left-1/2 -translate-x-1/2"
                  style={{
                    transform: `translateX(-50%) rotate(${idx % 2 === 0 ? -3 : 3}deg)`,
                    backgroundColor: `${project.accent}CC`,
                  }}
                />

                {/* Top visual poster plate */}
                <div
                  className="rounded-xl p-5 min-h-[165px] flex flex-col justify-between relative overflow-hidden"
                  style={{ backgroundColor: "#1D2440" }}
                >
                  <div
                    className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full opacity-25 blur-xl"
                    style={{ backgroundColor: project.accent }}
                  />
                  <div className="flex items-start justify-between gap-2 relative z-10">
                    <span
                      className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#1D2440]"
                      style={{ backgroundColor: project.accent }}
                    >
                      {project.eyebrow}
                    </span>
                    <span className="font-mono text-xs text-[#F9FCF4]/70">
                      {project.year}
                    </span>
                  </div>

                  <div className="relative z-10 mt-6">
                    <h3 className="wordmark-display text-2xl sm:text-3xl text-[#F9FCF4] leading-tight">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Polaroid caption area */}
                <div className="pt-4 px-1 flex-1 flex flex-col justify-between gap-4">
                  <p className="text-sm text-[#1D2440]/85 leading-relaxed font-medium">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#1D2440]/12">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded bg-[#1D2440]/8 text-[#1D2440]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1D2440] group-hover:translate-x-0.5 transition-transform shrink-0">
                      Open <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case-study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[110] bg-[#151A30]/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="polaroid-card max-w-xl w-full p-6 sm:p-8 relative"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 h-10 w-10 rounded-full bg-[#1D2440] text-[#F9FCF4] flex items-center justify-center hover:bg-[#FF9BB4] hover:text-[#1D2440] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span
                className="inline-flex rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1D2440] mb-4"
                style={{ backgroundColor: selected.accent }}
              >
                {selected.eyebrow} · {selected.year}
              </span>

              <h3 className="wordmark-display text-3xl sm:text-5xl text-[#1D2440] mb-4">
                {selected.title}
              </h3>

              <p className="text-sm sm:text-base text-[#1D2440]/85 leading-relaxed mb-5">
                {selected.longDescription}
              </p>

              {selected.highlights && selected.highlights.length > 0 && (
                <ul className="space-y-1.5 mb-6">
                  {selected.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-sm font-semibold text-[#1D2440] flex items-center gap-2"
                    >
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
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
                    className="font-mono text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full bg-[#1D2440]/10 text-[#1D2440]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#1D2440]/15">
                {selected.live && (
                  <a
                    href={selected.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1D2440] text-[#F9FCF4] px-5 py-2.5 text-sm font-bold hover:bg-[#FF9BB4] hover:text-[#1D2440] transition-colors"
                  >
                    Visit Live Site <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#1D2440] text-[#1D2440] px-5 py-2.5 text-sm font-bold hover:bg-[#1D2440] hover:text-[#F9FCF4] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" /> Source Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
