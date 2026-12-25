import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { timeline } from "../data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 px-4 sm:px-8 border-t border-[#6F7BA9]/25"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-12 sm:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF9BB4] mb-3">
            Latest
          </p>
          <h2 className="wordmark-display text-5xl sm:text-7xl md:text-8xl text-[#F9FCF4]">
            Where&apos;s Nihal?
          </h2>
        </div>

        <div className="divide-y divide-[#6F7BA9]/30 border-t border-b border-[#6F7BA9]/30">
          {timeline.map((item, idx) => {
            const inner = (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: Math.min(idx * 0.05, 0.25), duration: 0.45 }}
                className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-7 sm:py-9 items-baseline hover:pl-2 transition-all"
              >
                <div className="md:col-span-2 font-mono text-xs sm:text-sm font-semibold text-[#FF9BB4] uppercase tracking-wider">
                  {item.period}
                </div>

                <div className="md:col-span-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F9FCF4] group-hover:text-[#FF9BB4] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-[#6F7BA9] mt-1">
                    {item.organization}
                  </p>
                </div>

                <div className="md:col-span-5 text-sm sm:text-base text-[#F9FCF4]/80 leading-relaxed">
                  {item.description}
                </div>

                <div className="md:col-span-1 flex md:justify-end">
                  {item.href ? (
                    <span className="h-9 w-9 rounded-full bg-[#252D4F] text-[#F9FCF4] group-hover:bg-[#FF9BB4] group-hover:text-[#1D2440] flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  ) : null}
                </div>
              </motion.div>
            );

            return item.href ? (
              <a
                key={`${item.title}-${item.period}`}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {inner}
              </a>
            ) : (
              <div key={`${item.title}-${item.period}`}>{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
