import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Sparkle } from "./Stickers";
import { timeline } from "../data/experience";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".latest-line").forEach((el, i) => {
        gsap.fromTo(
          el,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.95,
            ease: "power4.out",
            delay: i * 0.08,
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      });
      gsap.utils.toArray<HTMLElement>(".latest-row").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 45, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            delay: i * 0.05,
            scrollTrigger: { trigger: el, start: "top 92%" },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={rootRef}
      className="relative px-4 md:px-8 py-20 md:py-32"
    >
      <Sparkle className="absolute top-12 left-[6%] w-12 animate-floaty pointer-events-none" />

      <div className="flex items-end justify-between gap-4 mb-10 md:mb-14">
        <div>
          <div className="overflow-hidden">
            <p className="latest-line font-b uppercase tracking-[0.25em] text-sm text-[#F596A8]">
              Latest
            </p>
          </div>
          <div className="overflow-hidden">
            <h2 className="latest-line h2-exact font-d font-bold">
              Where&apos;s Nihal?
            </h2>
          </div>
        </div>
        <p className="hidden md:block max-w-[260px] text-sm text-[#f9fcf4]/60 text-right">
          Fresh off the press — what I&apos;ve been building, testing, and
          shipping.
        </p>
      </div>

      <div className="rounded-[1.25rem] border border-[#615e83] bg-[#101230] overflow-hidden">
        {timeline.map((it, i) => {
          const row = (
            <div
              className={`latest-row group relative grid md:grid-cols-12 gap-2 md:gap-4 items-start md:items-center px-5 md:px-8 py-6 md:py-7 cursor-pointer ${
                i !== timeline.length - 1 ? "border-b border-[#615e83]" : ""
              }`}
            >
              <span className="absolute inset-0 bg-[#F596A8] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)]" />
              <div className="relative md:col-span-2 flex items-center gap-3">
                <span className="font-mono text-xs tabular-nums text-[#F596A8] group-hover:text-[#141838]/75 transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm font-b text-[#f9fcf4]/55 group-hover:text-[#141838] transition-colors">
                  {it.period}
                </p>
              </div>
              <div className="relative md:col-span-4">
                <h3 className="font-d font-bold tracking-tight text-xl md:text-2xl leading-tight group-hover:text-[#141838] transition-colors">
                  {it.title}
                </h3>
                <p className="text-xs font-b text-[#F596A8] group-hover:text-[#141838]/75 transition-colors mt-1">
                  {it.organization}
                </p>
              </div>
              <p className="relative md:col-span-5 text-sm md:text-base text-[#f9fcf4]/75 group-hover:text-[#141838]/85 transition-colors leading-relaxed">
                {it.description}
              </p>
              <span className="relative hidden md:grid md:col-span-1 place-items-center justify-self-end w-11 h-11 rounded-full border border-[#615e83] bg-[#46517b] group-hover:bg-[#f9fcf4] group-hover:text-[#141838] group-hover:rotate-45 transition-all duration-500">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </div>
          );

          return it.href ? (
            <a
              key={`${it.title}-${it.period}`}
              href={it.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              {row}
            </a>
          ) : (
            <div key={`${it.title}-${it.period}`}>{row}</div>
          );
        })}
      </div>
    </section>
  );
}
