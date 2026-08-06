import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Terminal, Sparkles } from "lucide-react";
import { GithubIcon } from "./Icons";
import { personal } from "../data/personal";

const roles = [
  "Full-Stack Developer",
  "Backend Engineer",
  "Systems Engineer",
  "React Developer",
  "Embedded Systems",
];

function Typewriter() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    const speed = deleting ? 30 : 70;

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1600);
        }
      } else {
        if (text.length > 0) {
          setText(current.slice(0, text.length - 1));
        } else {
          setDeleting(false);
          setIndex((i) => (i + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, index]);

  return (
    <span className="inline-flex items-baseline">
      <span className="gradient-text-accent">{text}</span>
      <span className="cursor-blink ml-1 w-[3px] h-[0.85em] bg-[#58A6FF] align-baseline" />
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16"
    >
      <div className="absolute inset-0 grid-bg opacity-70" />

      {/* Single subtle orb */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="orb top-1/3 left-1/4 w-[500px] h-[500px] bg-[#58A6FF] opacity-30"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Status bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between gap-4 mb-10 pb-6 border-b border-white/5"
        >
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#F5F7FA]/10" />
              <div className="w-2 h-2 rounded-full bg-[#F5F7FA]/10" />
              <div className="w-2 h-2 rounded-full bg-[#58A6FF]" />
            </div>
            <span className="font-mono text-xs text-[#6B7280]">
              nihal@portfolio ~ %
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C7F284] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C7F284]" />
            </span>
            <span className="text-xs font-mono text-[#6B7280] tracking-wider uppercase hidden sm:inline">
              Available for work
            </span>
          </div>
        </motion.div>

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-2 mb-6"
        >
          <div className="h-px w-10 bg-[#58A6FF]" />
          <span className="font-mono text-xs text-[#58A6FF] uppercase tracking-[0.2em]">
            Full-Stack & Systems Engineer
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display font-bold text-[clamp(3rem,10vw,8rem)] leading-[0.9] tracking-[-0.04em] mb-6"
        >
          <span className="block text-[#F5F7FA]">Nihal</span>
          <span className="block text-[#F5F7FA]">
            Mujawar<span className="text-[#58A6FF]">.</span>
          </span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-display text-2xl md:text-4xl font-semibold mb-8 h-12 md:h-14 flex items-center"
        >
          <Terminal className="w-5 h-5 md:w-6 md:h-6 text-[#58A6FF] mr-3" />
          <Typewriter />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg md:text-xl text-[#9CA3AF] max-w-2xl mb-10 leading-relaxed"
        >
          Engineering scalable full-stack web apps, real-time backends, and
          embedded systems — from{" "}
          <span className="text-[#F5F7FA] font-medium">FastAPI + MongoDB</span>{" "}
          to{" "}
          <span className="text-[#F5F7FA] font-medium">React + Firebase</span>{" "}
          and <span className="text-[#F5F7FA] font-medium">Arduino</span>.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center gap-3 mb-12"
        >
          <a
            href="#projects"
            className="group px-6 py-3.5 rounded-lg bg-[#F5F7FA] text-[#05070A] font-semibold hover:bg-white transition flex items-center gap-2 text-[15px]"
          >
            View my work
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="px-6 py-3.5 rounded-lg glass text-[#F5F7FA] font-semibold hover:bg-white/5 transition flex items-center gap-2 text-[15px] border border-white/10"
          >
            Get in touch
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex items-center gap-2 px-6 py-3.5 rounded-lg text-[#9CA3AF] hover:text-[#F5F7FA] transition font-mono text-sm"
          >
            <GithubIcon className="w-4 h-4" />
            @codex11-svg
          </a>
        </motion.div>

        {/* Meta strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap items-center gap-6 text-sm text-[#6B7280] pt-6 border-t border-white/5"
        >
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#58A6FF]" />
            <span>{personal.locationEmoji} {personal.location}</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-white/10" />
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C7F284]" />
            <span>B.E. Electronics & Computer Science</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-white/10 hidden sm:block" />
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-[#58A6FF] font-mono">13</span>
            <span>public repos shipped</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono text-[#6B7280] uppercase tracking-[0.3em]">
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-10 bg-gradient-to-b from-[#58A6FF] to-transparent"
        />
      </motion.div>
    </section>
  );
}
