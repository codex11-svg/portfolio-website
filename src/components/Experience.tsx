import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { timeline } from "../data/experience";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative py-28 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="font-mono text-xs text-[#58A6FF] tracking-[0.2em] uppercase">
              05 — Journey
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[#F5F7FA] tracking-[-0.03em] leading-[0.95]">
            Milestones & <span className="gradient-text-accent">path.</span>
          </h2>
          <p className="text-[#9CA3AF] text-[15px] mt-4 max-w-lg mx-auto">
            The projects, education and engineering work that shaped my
            practice.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#58A6FF] via-white/10 to-transparent" />

          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative flex mb-8 last:mb-0 pl-14 md:pl-16"
            >
              {/* Dot */}
              <div className="absolute left-5 md:left-6 -translate-x-1/2 z-10">
                <div className="w-3 h-3 rounded-full bg-[#05070A] border-2 border-[#58A6FF]" />
              </div>

              {/* Card */}
              <div className="flex-1 p-5 rounded-2xl glass hover:border-white/20 transition hover-lift">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="text-[10px] font-mono text-[#58A6FF] uppercase tracking-widest mb-1.5">
                      {item.period}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#F5F7FA] tracking-tight leading-tight mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B7280]">{item.organization}</p>
                  </div>
                  <div className="text-2xl shrink-0">{item.emoji}</div>
                </div>
                <p className="text-sm text-[#9CA3AF] leading-relaxed mb-3">
                  {item.description}
                </p>
                {item.tags && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#0A0D14] text-[#9CA3AF] border border-white/5 uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
