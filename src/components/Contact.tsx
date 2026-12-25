import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail, ArrowUpRight } from "lucide-react";
import { personal } from "../data/personal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in some contexts
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 px-4 sm:px-8 border-t border-[#6F7BA9]/25"
    >
      <div className="max-w-[1200px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF9BB4] mb-4">
            Contact · <span className="editorial-italic normal-case text-base tracking-normal text-[#F9FCF4]">let&apos;s build</span>
          </p>
          <h2 className="wordmark-display text-5xl sm:text-7xl md:text-8xl text-[#F9FCF4] leading-[0.95] mb-6">
            Got something cool{" "}
            <span className="editorial-italic text-[#FF9BB4] block sm:inline">
              in mind?
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#F9FCF4]/80 max-w-xl mx-auto mb-10 leading-relaxed">
            Whether it&apos;s an offline-first web app, a clean Next.js build, or a student robotics idea — I&apos;m always up for talking shop.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF9BB4] text-[#1D2440] px-7 py-3.5 text-sm sm:text-base font-bold hover:bg-[#F9FCF4] transition-colors shadow-xl"
            >
              <Mail className="w-4 h-4" />
              {personal.email}
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full bg-[#252D4F] border border-[#6F7BA9]/45 text-[#F9FCF4] px-6 py-3.5 text-sm font-bold hover:border-[#FF9BB4] hover:text-[#FF9BB4] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#8BE0B0]" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" /> Copy Email
                </>
              )}
            </button>

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#6F7BA9]/45 text-[#F9FCF4] px-6 py-3.5 text-sm font-bold hover:bg-[#F9FCF4] hover:text-[#1D2440] transition-colors"
            >
              GitHub <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
