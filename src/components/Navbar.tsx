import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { personal } from "../data/personal";

const navItems = [
  { label: "Projects", href: "#projects", note: "on the screen" },
  { label: "About", href: "#about", note: "this guy" },
  { label: "Latest", href: "#experience", note: "where's nihal?" },
  { label: "Stack", href: "#skills", note: "under the hood" },
  { label: "Contact", href: "#contact", note: "say hello" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.round((window.scrollY / max) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-4 sm:px-8 pt-4 sm:pt-6">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          {/* Left: subtle scroll / monogram pill */}
          <a
            href="#top"
            className="pointer-events-auto group inline-flex items-center gap-2.5 rounded-full bg-[#151A30]/80 backdrop-blur-md border border-[#6F7BA9]/35 px-3.5 py-2 text-[#F9FCF4] hover:border-[#FF9BB4]/70 transition-colors"
            aria-label="Back to top"
          >
            <span className="h-2 w-2 rounded-full bg-[#FF9BB4] group-hover:scale-125 transition-transform" />
            <span className="font-mono text-xs font-medium tracking-wider tabular-nums">
              {String(scrollPct).padStart(2, "0")}
            </span>
          </a>

          {/* Right: Trevor-inspired minimal circular "=" menu + cream pill CTA */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="h-11 w-11 rounded-full bg-[#F9FCF4] text-[#1D2440] flex flex-col items-center justify-center gap-1.5 shadow-lg hover:bg-[#FF9BB4] transition-colors cursor-pointer"
            >
              <span className="block h-[2px] w-4 bg-[#1D2440] rounded-full" />
              <span className="block h-[2px] w-4 bg-[#1D2440] rounded-full" />
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F9FCF4] text-[#1D2440] px-5 h-11 text-sm font-bold tracking-tight shadow-lg hover:bg-[#FF9BB4] transition-colors"
            >
              <span>Say Hello</span>
            </a>
          </div>
        </div>
      </header>

      {/* Full-screen editorial navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-[#151A30] text-[#F9FCF4] flex flex-col justify-between p-6 sm:p-10"
          >
            <div className="flex items-center justify-between max-w-[1440px] w-full mx-auto">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF9BB4]">
                {personal.username}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="h-12 w-12 rounded-full bg-[#F9FCF4] text-[#1D2440] flex items-center justify-center hover:bg-[#FF9BB4] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="max-w-[1440px] w-full mx-auto my-auto py-8">
              <ul className="space-y-2 sm:space-y-3">
                {navItems.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex flex-wrap items-baseline gap-4 py-1 text-[#FF9BB4] hover:text-[#F9FCF4] transition-colors"
                    >
                      <span className="wordmark-display text-5xl sm:text-7xl md:text-8xl tracking-tight">
                        {item.label}
                      </span>
                      <span className="editorial-italic text-lg sm:text-2xl text-[#6F7BA9] group-hover:text-[#FF9BB4] transition-colors">
                        {item.note}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#6F7BA9]/30 pt-6 text-sm">
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F9FCF4] hover:text-[#FF9BB4] transition-colors font-medium"
                >
                  GitHub <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  className="text-[#F9FCF4] hover:text-[#FF9BB4] transition-colors font-medium"
                >
                  {personal.email}
                </a>
              </div>
              <span className="font-mono text-xs text-[#6F7BA9]">
                {personal.shortLocation} · © 2026
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
