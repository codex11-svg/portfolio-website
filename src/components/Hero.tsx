import { useRef } from "react";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Cpu, Terminal, Sparkles, Radio } from "lucide-react";
import { personal } from "../data/personal";
import { projects } from "../data/projects";

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const latestProject = projects.find((p) => p.isLatest) ?? projects[0];

  // Subtle cursor parallax for the collage objects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 24);
    mouseY.set(ny * 18);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-20 sm:pt-24 pb-8 sm:pb-12 px-4 sm:px-8"
    >
      {/* Monumental edge-to-edge pink display wordmark */}
      <motion.div
        style={{ y: wordmarkY }}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1440px] w-full mx-auto text-center select-none pointer-events-none z-10 mt-2 sm:mt-4"
      >
        <h1 className="wordmark-display text-[#FF9BB4] text-[clamp(3.6rem,13.5vw,13.2rem)] leading-[0.86] tracking-[-0.052em]">
          {personal.name}
        </h1>
      </motion.div>

      {/* Centerpiece living collage ("snapshots into the builder's mind") */}
      <motion.div
        style={{ y: portraitY }}
        className="relative max-w-[1100px] w-full mx-auto flex-1 flex items-center justify-center -mt-4 sm:-mt-12 md:-mt-16 z-20"
      >
        <div className="relative w-[270px] sm:w-[340px] md:w-[390px] aspect-square flex items-center justify-center">
          {/* Sticker 1: Terminal pill (top-left) */}
          <motion.div
            style={{
              x: useTransform(springX, (v) => v * -0.9),
              y: useTransform(springY, (v) => v * -0.9),
              ["--sticker-rot" as string]: "-10deg",
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="sticker-float absolute -top-6 -left-6 sm:-top-8 sm:-left-16 z-30 rounded-2xl bg-[#F9FCF4] text-[#1D2440] px-4 py-3 shadow-2xl border-2 border-[#1D2440]/10"
          >
            <div className="flex items-center gap-2 font-mono text-xs font-bold">
              <Terminal className="w-4 h-4 text-[#FF9BB4]" />
              <span>next + ts</span>
            </div>
          </motion.div>

          {/* Sticker 2: Hardware chip (top-right) */}
          <motion.div
            style={{
              x: useTransform(springX, (v) => v * 1.1),
              y: useTransform(springY, (v) => v * -0.7),
              ["--sticker-rot" as string]: "8deg",
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="sticker-float absolute -top-4 -right-5 sm:-top-6 sm:-right-14 z-30 rounded-2xl bg-[#FFE07D] text-[#1D2440] px-4 py-2.5 shadow-2xl"
          >
            <div className="flex items-center gap-2 font-bold text-xs sm:text-sm tracking-tight">
              <Cpu className="w-4 h-4" />
              <span>ECS · 3rd Yr</span>
            </div>
          </motion.div>

          {/* Sticker 3: Offline-First badge (mid-right) */}
          <motion.div
            style={{
              x: useTransform(springX, (v) => v * 0.75),
              y: useTransform(springY, (v) => v * 0.9),
              ["--sticker-rot" as string]: "-6deg",
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="sticker-float absolute bottom-10 -right-8 sm:-right-20 z-30 rounded-full bg-[#8BE0B0] text-[#1D2440] px-4 py-2 shadow-2xl"
          >
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider">
              <Radio className="w-3.5 h-3.5" />
              <span>Offline-First</span>
            </div>
          </motion.div>

          {/* Sticker 4: Pink Spark badge (mid-left) */}
          <motion.div
            style={{
              x: useTransform(springX, (v) => v * -0.6),
              y: useTransform(springY, (v) => v * 0.8),
              ["--sticker-rot" as string]: "12deg",
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="sticker-float absolute bottom-14 -left-7 sm:-left-16 z-30 rounded-full bg-[#FF9BB4] text-[#1D2440] px-3.5 py-2 shadow-2xl"
          >
            <div className="flex items-center gap-1 font-bold text-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{personal.shortLocation}</span>
            </div>
          </motion.div>

          {/* Torn-paper cutout frame holding Nihal's real GitHub portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: -1 }}
            transition={{ delay: 0.15, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotate: 1, scale: 1.02 }}
            className="torn-frame w-full h-full flex items-center justify-center relative"
          >
            <img
              src={personal.avatar}
              alt={`${personal.name} portrait`}
              className="w-full h-full object-cover rounded-xl bg-[#252D4F]"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom row: Tilted "Latest" Polaroid card (left) + quick anchor links (right) */}
      <div className="max-w-[1440px] w-full mx-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 z-30 mt-8 sm:mt-0">
        {/* Bottom-left tilted Latest Polaroid */}
        <motion.a
          href={latestProject.live ?? latestProject.github}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 24, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          whileHover={{ rotate: 0, y: -6, scale: 1.03 }}
          className="polaroid-card polaroid-peel group relative w-[240px] sm:w-[265px] p-3 pb-4 block cursor-pointer"
        >
          <span className="absolute -top-3.5 left-4 inline-flex items-center rounded-full bg-[#FF9BB4] text-[#1D2440] text-[11px] font-bold uppercase tracking-wider px-3 py-1 shadow-md">
            Latest
          </span>
          <div className="rounded-lg bg-[#1D2440] text-[#F9FCF4] p-3.5 flex flex-col justify-between min-h-[100px]">
            <div className="flex items-start justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF9BB4]">
                {latestProject.eyebrow}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#FF9BB4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
            </div>
            <p className="font-bold text-lg leading-tight mt-2 text-[#F9FCF4]">
              {latestProject.title}
            </p>
          </div>
          <p className="mt-2.5 px-1 text-[11px] font-mono text-[#1D2440]/75 flex items-center justify-between">
            <span>Live on Vercel</span>
            <span>{latestProject.year}</span>
          </p>
        </motion.a>

        {/* Bottom-right quick category pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="flex flex-wrap items-center gap-2.5"
        >
          {[
            { label: "projects", href: "#projects" },
            { label: "latest", href: "#experience" },
            { label: "about", href: "#about" },
            { label: "stack", href: "#skills" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full border border-[#6F7BA9]/45 bg-[#151A30]/55 backdrop-blur-sm px-4 py-2 text-xs sm:text-sm font-medium lowercase text-[#F9FCF4] hover:bg-[#FF9BB4] hover:text-[#1D2440] hover:border-[#FF9BB4] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Editorial tagline band right below hero inside the canvas */}
      <div className="max-w-[1200px] w-full mx-auto text-center mt-16 sm:mt-24 pt-12 border-t border-[#6F7BA9]/25">
        <p className="wordmark-display text-2xl sm:text-4xl md:text-5xl text-[#F9FCF4] leading-[1.12] tracking-[-0.03em] text-balance">
          Finding the extraordinary in the ordinary —{" "}
          <span className="editorial-italic text-[#FF9BB4] font-semibold">
            building practical systems for real people.
          </span>
        </p>
      </div>
    </section>
  );
}
