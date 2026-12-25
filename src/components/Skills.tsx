import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Asterisk, Squiggle } from "./Stickers";
import { personal } from "../data/personal";
import { skills, skillCategories } from "../data/skills";

gsap.registerPlugin(ScrollTrigger);

const SPINES = [
  {
    title: "Next.js & TypeScript",
    sub: "Fast, resilient full-stack web apps",
    color: "#F596A8",
    spine: "N",
    darkText: true,
  },
  {
    title: "GSAP & Lenis Motion",
    sub: "Scroll choreography with zero jank",
    color: "#f9fcf4",
    spine: "G",
    darkText: true,
  },
  {
    title: "Offline-First PWAs",
    sub: "Barcode, OCR & local retail sync",
    color: "#46517b",
    spine: "P",
    darkText: false,
  },
  {
    title: "FastAPI & Hardware",
    sub: "MongoDB, Firebase & 8086 systems",
    color: "#c6313e",
    spine: "F",
    darkText: false,
  },
];

export default function Skills() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".stack-line").forEach((el, i) => {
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
      gsap.utils.toArray<HTMLElement>(".stack-book").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 75, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            delay: i * 0.08,
            scrollTrigger: { trigger: el, start: "top 92%" },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={rootRef}
      className="relative px-4 md:px-8 py-20 md:py-32 overflow-hidden"
    >
      <Asterisk className="absolute top-10 right-[8%] w-12 animate-spin-slow pointer-events-none" />
      <Squiggle className="absolute bottom-8 left-[5%] w-40 opacity-50 pointer-events-none" />

      <div className="flex items-end justify-between gap-4 mb-10 md:mb-16">
        <div>
          <div className="overflow-hidden">
            <p className="stack-line font-b uppercase tracking-[0.25em] text-sm text-[#F596A8]">
              Stack
            </p>
          </div>
          <div className="overflow-hidden">
            <h2 className="stack-line h2-exact font-d font-bold">
              in the toolbox
            </h2>
          </div>
        </div>
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#f9fcf4] text-[#141838] font-b pill-text px-6 py-4 hover:bg-[#F596A8] transition-colors"
        >
          GitHub Repos <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Staggered book-spine highlight cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mb-14">
        {SPINES.map((b, i) => (
          <article
            key={b.title}
            className={`stack-book group relative rounded-[1.25rem] border border-[#615e83] overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-500 ${
              i % 2 ? "lg:mt-10" : ""
            }`}
            style={{ background: b.color }}
          >
            <div
              className={`p-6 md:p-7 min-h-[260px] flex flex-col justify-between ${
                b.darkText ? "text-[#141838]" : "text-[#f9fcf4]"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="grid place-items-center w-12 h-12 rounded-full bg-[#f9fcf4] text-[#141838] border-2 border-[#141838] font-d font-bold text-xl">
                  {b.spine}
                </span>
                <span className="grid place-items-center w-10 h-10 rounded-full bg-[#f9fcf4] text-[#141838] border-2 border-[#141838] group-hover:rotate-45 transition-transform duration-500">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
              <div>
                <h3 className="font-d font-bold tracking-tight text-2xl leading-[1.04]">
                  {b.title}
                </h3>
                <p
                  className={`mt-2 text-sm font-medium ${
                    b.darkText ? "text-[#141838]/75" : "text-[#f9fcf4]/80"
                  }`}
                >
                  {b.sub}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Full categorized skill pills */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillCategories.map((cat) => (
          <div
            key={cat.key}
            className="rounded-[1.25rem] border border-[#615e83] bg-[#101230] p-5 md:p-6 hover:border-[#F596A8] transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-d font-bold text-lg text-[#f9fcf4]">
                {cat.label}
              </h3>
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: cat.color }}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {(skills[cat.key] ?? []).map((s) => (
                <span
                  key={s.name}
                  className="rounded-full border border-[#615e83] bg-[#46517b]/40 px-3 py-1.5 pill-text font-b text-[#f9fcf4] hover:bg-[#F596A8] hover:text-[#141838] hover:border-[#F596A8] transition-colors"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
