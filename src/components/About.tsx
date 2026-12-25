import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { personal } from "../data/personal";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 px-4 sm:px-8 border-t border-[#6F7BA9]/25"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Asymmetrical Polaroid portrait card */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ rotate: 1, scale: 1.02 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <div className="polaroid-card polaroid-peel w-full max-w-[360px] p-4 pb-6 relative">
              <span
                className="tape-strip -top-2.5 left-1/2 -translate-x-1/2"
                style={{ transform: "translateX(-50%) rotate(-4deg)" }}
              />
              <div className="aspect-[4/4.2] rounded-xl overflow-hidden bg-[#1D2440]">
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-4 px-1 flex items-center justify-between text-xs font-mono text-[#1D2440]/80">
                <span className="inline-flex items-center gap-1 font-bold">
                  <MapPin className="w-3.5 h-3.5 text-[#1D2440]" />
                  {personal.shortLocation}
                </span>
                <span>@{personal.username}</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial About copy mirroring "About / This Guy" */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF9BB4] mb-3">
              About · <span className="editorial-italic normal-case text-base tracking-normal text-[#F9FCF4]">this guy</span>
            </p>
            <h2 className="wordmark-display text-4xl sm:text-6xl md:text-7xl text-[#F9FCF4] leading-[0.98] mb-8">
              A curious builder{" "}
              <span className="editorial-italic text-[#FF9BB4] font-semibold">
                intrigued by the systems around him.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#F9FCF4]/85 leading-relaxed max-w-2xl mb-6">
              {personal.bio.long}
            </p>

            <div className="flex flex-wrap gap-2.5 mb-8">
              {[
                "Offline-First B2B Tools",
                "Next.js + TypeScript",
                "FastAPI & MongoDB",
                "Embedded Systems",
              ].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full bg-[#252D4F] border border-[#6F7BA9]/40 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#F9FCF4]"
                >
                  {pill}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F9FCF4] text-[#1D2440] px-6 py-3 text-sm font-bold hover:bg-[#FF9BB4] transition-colors"
              >
                Explore GitHub <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#6F7BA9]/50 text-[#F9FCF4] px-6 py-3 text-sm font-bold hover:border-[#FF9BB4] hover:text-[#FF9BB4] transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
