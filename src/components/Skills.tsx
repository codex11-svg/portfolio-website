import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { skills, skillCategories } from "../data/skills";

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState("languages");

  const activeSkills = skills[active] || [];

  return (
    <section id="skills" className="relative py-28 px-6" ref={ref}>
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
                02 — Stack
              </span>
              <div className="h-px flex-1 max-w-[60px] bg-white/10" />
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-[#F5F7FA] tracking-[-0.03em] leading-[0.95]">
              Tools I use <span className="gradient-text-accent">daily.</span>
            </h2>
          </div>
          <p className="md:col-span-4 text-[#9CA3AF] text-[15px] leading-relaxed">
            The languages, frameworks and tools I rely on to ship production
            software — from web stacks to embedded systems.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {skillCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              className={`px-4 py-2 rounded-lg font-mono text-xs tracking-wider uppercase transition-all flex items-center gap-2 ${
                active === cat.key
                  ? "bg-[#F5F7FA] text-[#05070A] font-semibold"
                  : "text-[#9CA3AF] hover:text-[#F5F7FA] bg-white/5 border border-white/5 hover:border-white/10"
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {activeSkills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group p-5 rounded-2xl glass hover:border-[#58A6FF]/30 transition-all hover-lift relative"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0A0D14] border border-white/10 flex items-center justify-center text-lg group-hover:border-[#58A6FF]/40 transition-colors">
                    {skill.icon}
                  </div>
                  <span className="font-medium text-[#F5F7FA]">{skill.name}</span>
                </div>
                <span className="font-mono text-xs text-[#58A6FF]">{skill.level}</span>
              </div>
              <div className="relative h-1 bg-[#0A0D14] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: i * 0.04, ease: "easeOut" }}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#58A6FF] to-[#22D3EE] rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
