import { Heart, ArrowUp, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { personal } from "../data/personal";

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-10 px-6 border-t border-white/5 bg-[#030407]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-[#58A6FF]/50 to-transparent" />

      <div className="relative max-w-6xl mx-auto">
        {/* Big CTA */}
        <div className="text-center mb-16 pb-16 border-b border-white/5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-xs text-[#58A6FF] mb-6 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#58A6FF]" />
            Ready to ship
          </div>
          <h3 className="font-display text-4xl md:text-6xl font-bold text-[#F5F7FA] tracking-[-0.03em] mb-4 leading-[0.95]">
            Have a project <br className="md:hidden" />
            in mind<span className="text-[#58A6FF]">?</span>
          </h3>
          <p className="text-[#9CA3AF] mb-8 max-w-md mx-auto">
            Let's build something engineers respect.
          </p>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F5F7FA] text-[#05070A] font-semibold hover:bg-white transition"
          >
            Start a conversation
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-lg bg-[#0A0D14] border border-white/10 flex items-center justify-center font-mono font-bold text-[#58A6FF] text-sm">
                N
              </div>
              <div>
                <div className="font-display font-bold text-[#F5F7FA]">Nihal Mujawar</div>
                <div className="text-[10px] font-mono text-[#6B7280] tracking-wider uppercase">
                  Full-Stack · ECS
                </div>
              </div>
            </div>
            <p className="text-sm text-[#6B7280] leading-relaxed max-w-xs">
              {personal.tagline}. Built in {personal.location}.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[10px] text-[#58A6FF] uppercase tracking-[0.2em] mb-4">
              Navigate
            </h4>
            <ul className="space-y-2 text-sm">
              {["About", "Projects", "GitHub", "Contact"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="text-[#9CA3AF] hover:text-[#F5F7FA] transition inline-flex items-center gap-2 group"
                  >
                    <span className="text-[#6B7280] group-hover:text-[#58A6FF] transition">—</span>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] text-[#58A6FF] uppercase tracking-[0.2em] mb-4">
              Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {["React", "Vite", "Tailwind", "Framer", "TypeScript"].map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#0A0D14] border border-white/5 text-[#9CA3AF]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5">
          <p className="text-xs text-[#6B7280] flex items-center gap-2 font-mono">
            © 2025 {personal.name}
            <span>·</span>
            Built with <Heart className="w-3 h-3 text-[#58A6FF] fill-[#58A6FF]" />
          </p>
          <div className="flex items-center gap-2">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#0A0D14] border border-white/5 text-[#9CA3AF] hover:text-[#F5F7FA] hover:border-[#58A6FF]/40 transition"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#0A0D14] border border-white/5 text-[#9CA3AF] hover:text-[#F5F7FA] hover:border-[#58A6FF]/40 transition"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="#home"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#F5F7FA] text-[#05070A] hover:bg-white transition"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
