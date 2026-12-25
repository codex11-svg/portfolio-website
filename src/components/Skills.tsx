import { motion } from "framer-motion";
import { personal } from "../data/personal";
import { skills, skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-8 border-t border-[#6F7BA9]/25 overflow-hidden">
      {/* Playful Trevor-style Quote Break */}
      <div className="max-w-[1200px] mx-auto text-center mb-20 sm:mb-28">
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="wordmark-display text-3xl sm:text-5xl md:text-6xl text-[#F9FCF4] leading-[1.08] tracking-[-0.035em]"
        >
          {personal.quote.prefix}{" "}
          <span className="editorial-italic text-[#FF9BB4]">
            {personal.quote.highlight}.
          </span>
        </motion.blockquote>
        <p className="mt-6 font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#6F7BA9]">
          {personal.quote.attribution} · {personal.quote.context}
        </p>
      </div>

      {/* Kinetic Ticker Ribbon */}
      <div className="relative -mx-4 sm:-mx-8 py-4 mb-20 bg-[#FF9BB4] text-[#1D2440] overflow-hidden -rotate-1 shadow-xl">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...personal.ticker, ...personal.ticker, ...personal.ticker, ...personal.ticker].map(
            (item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-6 px-6 text-lg sm:text-2xl font-extrabold tracking-tight"
              >
                <span>{item}</span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#1D2440]" />
              </span>
            )
          )}
        </div>
      </div>

      {/* Stack Grid */}
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-12 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF9BB4] mb-3">
            Toolkit
          </p>
          <h2 className="wordmark-display text-5xl sm:text-7xl md:text-8xl text-[#F9FCF4]">
            Stack{" "}
            <span className="editorial-italic text-[#FF9BB4] text-4xl sm:text-6xl md:text-7xl block sm:inline">
              under the hood
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => {
            const list = skills[cat.key] ?? [];
            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.05, duration: 0.45 }}
                className="rounded-2xl bg-[#252D4F]/85 border border-[#6F7BA9]/30 p-6 hover:border-[#FF9BB4]/60 transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-xl font-bold text-[#F9FCF4]">{cat.label}</h3>
                  <span
                    className="h-3.5 w-3.5 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {list.map((s) => (
                    <span
                      key={s.name}
                      className="rounded-full bg-[#1D2440] text-[#F9FCF4] border border-[#6F7BA9]/35 px-3.5 py-1.5 text-xs sm:text-sm font-semibold hover:bg-[#F9FCF4] hover:text-[#1D2440] transition-colors"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
