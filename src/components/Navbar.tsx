import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Stack" },
  { href: "#projects", label: "Work" },
  { href: "#github", label: "GitHub" },
  { href: "#experience", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4"
      >
        <div
          className={`w-full max-w-6xl transition-all duration-500 rounded-2xl ${
            scrolled
              ? "glass shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
              : "bg-transparent border-transparent"
          }`}
        >
          <div className="px-5 py-3 flex items-center justify-between">
            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-[#0A0D14] border border-white/10 flex items-center justify-center font-mono font-bold text-[#58A6FF] text-sm group-hover:border-[#58A6FF]/40 transition-colors">
                N
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-[#F5F7FA] text-base tracking-tight">
                  Nihal Mujawar
                </span>
                <span className="text-[10px] font-mono text-[#6B7280] tracking-wider uppercase">
                  Full-Stack · ECS
                </span>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-1 px-1 py-1 rounded-xl bg-[#0A0D14]/70 backdrop-blur-xl border border-white/5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-1.5 text-[13px] font-medium text-[#9CA3AF] hover:text-[#F5F7FA] transition-colors rounded-lg hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-1.5">
              <a
                href="https://github.com/codex11-svg"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:text-[#F5F7FA] hover:bg-white/5 transition"
              >
                <GithubIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:text-[#F5F7FA] hover:bg-white/5 transition"
              >
                <LinkedinIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href="#contact"
                className="relative ml-1 px-4 py-2 text-[13px] font-semibold rounded-lg bg-[#F5F7FA] text-[#05070A] hover:bg-white transition flex items-center gap-1.5"
              >
                Hire me
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <button
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-[#F5F7FA] bg-white/5 border border-white/5"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden glass rounded-2xl overflow-hidden shadow-2xl"
          >
            <nav className="flex flex-col p-2 gap-0.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-[#9CA3AF] hover:text-[#F5F7FA] hover:bg-white/5 rounded-xl transition flex items-center justify-between"
                >
                  <span className="font-medium">{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#58A6FF]" />
                </a>
              ))}
              <div className="flex items-center gap-2 p-2 mt-1 border-t border-white/5">
                <a href="https://github.com/codex11-svg" className="p-2 text-[#9CA3AF]">
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com" className="p-2 text-[#9CA3AF]">
                  <LinkedinIcon className="w-5 h-5" />
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="ml-auto px-4 py-2 text-sm font-semibold rounded-lg bg-[#F5F7FA] text-[#05070A]"
                >
                  Hire me
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
