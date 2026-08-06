import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Code2, Cpu, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";
import { personal } from "../data/personal";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: <Code2 className="w-5 h-5" />,
      label: "Backend",
      value: "FastAPI · MongoDB · Firebase",
      color: "text-[#58A6FF]",
    },
    {
      icon: <Cpu className="w-5 h-5" />,
      label: "Systems",
      value: "Arduino · 8086 Assembly",
      color: "text-[#22D3EE]",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      value: "India · Remote Ready",
      color: "text-[#F5F7FA]",
    },
  ];

  return (
    <section id="about" className="relative py-28 px-6" ref={ref}>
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
                01 — About
              </span>
              <div className="h-px flex-1 max-w-[60px] bg-white/10" />
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-[#F5F7FA] tracking-[-0.03em] leading-[0.95]">
              I build <span className="gradient-text-accent">fast</span>,<br />
              reliable systems.
            </h2>
          </div>
          <p className="md:col-span-4 text-[#9CA3AF] text-[15px] leading-relaxed">
            A concise overview of who I am, what I build, and the engineering
            principles I follow.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-6 gap-4 auto-rows-[minmax(140px,auto)]">
          {/* Identity — large card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-4 md:row-span-2 glass rounded-2xl p-8 hover:border-[#58A6FF]/30 transition-all relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#58A6FF]/5 blur-3xl group-hover:bg-[#58A6FF]/10 transition-all" />
            <div className="relative h-full flex flex-col">
              <div className="flex items-start gap-5 mb-6">
                <div className="shrink-0">
                  <div className="w-24 h-24 rounded-xl bg-[#0A0D14] border border-white/10 p-0.5 overflow-hidden">
                    <img
                      src={personal.avatar}
                      alt={personal.name}
                      className="w-full h-full rounded-lg object-cover"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-2xl font-bold text-[#F5F7FA] tracking-tight mb-1">
                    {personal.name}
                  </h3>
                  <p className="font-mono text-xs text-[#58A6FF] mb-2">
                    @{personal.username}
                  </p>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#58A6FF]/10 border border-[#58A6FF]/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#58A6FF]" />
                    <span className="text-[11px] font-mono text-[#58A6FF] uppercase tracking-wider">
                      {personal.title}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-[15px] text-[#C8D1DD] leading-relaxed mb-6">
                {personal.bio.long}
              </p>

              <div className="mt-auto pt-4 border-t border-white/5 flex flex-wrap gap-4 text-xs font-mono text-[#6B7280]">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#58A6FF]" />
                  {personal.locationEmoji} {personal.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-3 h-3 text-[#22D3EE]" />
                  B.E. ECS
                </span>
                <span className="flex items-center gap-1.5">
                  <Code2 className="w-3 h-3 text-[#C7F284]" />
                  {personal.stats.joined}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Domain highlights */}
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.05 }}
              className="glass rounded-2xl p-5 hover:border-white/20 transition-all flex flex-col justify-between"
            >
              <div className={`${h.color} mb-2 w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center`}>
                {h.icon}
              </div>
              <div>
                <div className="text-[10px] font-mono text-[#6B7280] uppercase tracking-widest mb-1">
                  {h.label}
                </div>
                <div className="text-sm font-medium text-[#F5F7FA]">
                  {h.value}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-2 glass rounded-2xl p-5 hover:border-white/20 transition-all"
          >
            <div className="text-[10px] font-mono text-[#6B7280] uppercase tracking-widest mb-2">
              Repos
            </div>
            <div className="font-display text-4xl font-bold text-[#F5F7FA] tracking-tight">
              {personal.stats.repos}
            </div>
            <div className="text-xs text-[#6B7280] mt-1">public · shipping</div>
          </motion.div>

          {/* Domains full */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="md:col-span-4 glass rounded-2xl p-5 hover:border-white/20 transition-all"
          >
            <div className="text-[10px] font-mono text-[#6B7280] uppercase tracking-widest mb-3">
              Domain Expertise
            </div>
            <div className="flex flex-wrap gap-2">
              {personal.domains.map((d) => (
                <span
                  key={d}
                  className="text-xs font-mono px-3 py-1.5 rounded-md bg-[#0A0D14] border border-white/10 text-[#C8D1DD]"
                >
                  {d}
                </span>
              ))}
            </div>
          </motion.div>

          {/* GitHub link */}
          <motion.a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-2 rounded-2xl p-5 bg-[#58A6FF] text-[#05070A] hover:bg-white transition-all group relative overflow-hidden shine flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <GithubIcon className="w-5 h-5" />
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest opacity-70">
                View on
              </div>
              <div className="font-display font-bold text-lg leading-tight">
                GitHub
              </div>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
