import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";
import { projects, projectCategories } from "../data/projects";

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 grid md:grid-cols-12 gap-6 items-end"
        >
          <div className="md:col-span-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-[#58A6FF] tracking-[0.2em] uppercase">
                03 — Work
              </span>
              <div className="h-px flex-1 max-w-[60px] bg-white/10" />
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-[#F5F7FA] tracking-[-0.03em] leading-[0.95]">
              Selected <span className="gradient-text-accent">projects.</span>
            </h2>
          </div>
          <p className="md:col-span-4 text-[#9CA3AF] text-[15px] leading-relaxed">
            Real products I've engineered — from hyperlocal platforms to
            institutional management tools.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg font-mono text-xs tracking-wider uppercase transition-all ${
                filter === cat
                  ? "bg-[#58A6FF] text-[#05070A] font-semibold"
                  : "text-[#9CA3AF] hover:text-[#F5F7FA] bg-white/5 border border-white/5 hover:border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((project, i) => (
            <motion.a
              key={project.id}
              href={project.github}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group block p-6 rounded-2xl glass hover:border-[#58A6FF]/30 transition-all hover-lift relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#58A6FF]/0 via-transparent to-[#22D3EE]/0 group-hover:from-[#58A6FF]/5 group-hover:to-[#22D3EE]/5 transition-all" />

              <div className="relative">
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#0A0D14] border border-white/10 flex items-center justify-center text-xl group-hover:border-[#58A6FF]/40 transition">
                      {project.emoji}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#F5F7FA] tracking-tight group-hover:text-[#58A6FF] transition-colors">
                        {project.title}
                      </h3>
                      <div className="text-[10px] font-mono text-[#6B7280] uppercase tracking-widest mt-0.5">
                        {project.category}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#F5F7FA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <p className="text-sm text-[#9CA3AF] mb-5 leading-relaxed">
                  {project.longDescription}
                </p>

                {/* Highlights */}
                {project.highlights && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#58A6FF]/20 text-[#58A6FF] uppercase tracking-wider"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#0A0D14] text-[#9CA3AF] border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="https://github.com/codex11-svg?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 px-6 py-3 rounded-lg glass hover:border-[#58A6FF]/30 transition-all font-mono text-sm text-[#9CA3AF] hover:text-[#F5F7FA]"
          >
            <GithubIcon className="w-4 h-4" />
            View all 13 repositories
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
