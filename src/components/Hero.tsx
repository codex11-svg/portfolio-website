import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Heart, Star, Sparkle, Cloud, Asterisk } from "./Stickers";
import { personal } from "../data/personal";
import { projects } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

const LETTERS = ["N", "I", "H", "A", "L"];

export default function Hero({ ready = true }: { ready?: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const latestProject = projects.find((p) => p.isLatest) ?? projects[0];

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-letter",
        { yPercent: 115, rotate: 6 },
        { yPercent: 0, rotate: 0, duration: 1.05, ease: "power4.out", stagger: 0.065, delay: 0.1 }
      );
      gsap.fromTo(
        ".hero-collage",
        { y: 110, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.15, ease: "power3.out", delay: 0.42 }
      );
      gsap.fromTo(
        ".hero-line",
        { yPercent: 110 },
        { yPercent: 0, duration: 0.95, ease: "power4.out", stagger: 0.12, delay: 0.85 }
      );
      gsap.fromTo(
        ".hero-fade",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.08, delay: 1.05 }
      );
      gsap.fromTo(
        ".hero-sticker",
        { scale: 0, rotate: -30, opacity: 0 },
        { scale: 1, rotate: 0, opacity: 1, duration: 0.85, ease: "back.out(2.2)", stagger: 0.08, delay: 0.9 }
      );
      gsap.to(".hero-collage", {
        y: -40,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(".hero-letter", {
        yPercent: -14,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [ready]);

  const bounce = (e: React.MouseEvent<HTMLSpanElement>) => {
    gsap.fromTo(
      e.currentTarget,
      { y: 0, scaleY: 1 },
      { y: -26, scaleY: 1.12, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1, transformOrigin: "bottom center" }
    );
  };

  const onMove = (e: React.MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    gsap.to(".hero-sticker", { x: x * 16, duration: 0.6, ease: "power2.out", overwrite: "auto" });
  };

  return (
    <section
      id="top"
      ref={rootRef}
      onMouseMove={onMove}
      className="relative overflow-hidden bg-[#141838] pt-24 md:pt-28"
    >
      {/* Edge chevrons */}
      <a
        href="#experience"
        aria-label="Latest milestones"
        className="hero-fade absolute left-3 md:left-6 top-[38%] z-30 grid place-items-center w-11 h-11 md:w-14 md:h-14 rounded-full border border-[#615e83] bg-[#141838]/60 backdrop-blur text-[#f9fcf4] hover:bg-[#F596A8] hover:text-[#141838] transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </a>
      <a
        href="#projects"
        aria-label="Selected projects"
        className="hero-fade absolute right-3 md:right-6 top-[38%] z-30 grid place-items-center w-11 h-11 md:w-14 md:h-14 rounded-full border border-[#615e83] bg-[#141838]/60 backdrop-blur text-[#f9fcf4] hover:bg-[#F596A8] hover:text-[#141838] transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </a>

      {/* Monumental pink display wordmark */}
      <div className="relative z-20 text-center select-none px-2">
        <div className="hero-fade inline-flex items-center gap-2 rounded-full bg-[#46517b] border border-[#615e83] px-4 py-2 pill-text font-b mb-3 md:mb-4">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F596A8] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F596A8]" />
          </span>
          Available for work — 2026
        </div>

        <h1
          className="font-d font-bold leading-[0.85] tracking-[-0.02em] text-[#F596A8] flex justify-center whitespace-nowrap"
          style={{ fontSize: "clamp(5rem, 19vw, 22rem)" }}
          aria-label="NIHAL"
        >
          {LETTERS.map((l, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span
                onMouseEnter={bounce}
                className="hero-letter inline-block cursor-default hover:text-[#f9fcf4] transition-colors duration-200"
              >
                {l}
              </span>
            </span>
          ))}
          <span className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <span className="hero-letter inline-block text-[#f9fcf4] text-[0.28em] align-top mt-[0.18em]">
              ®
            </span>
          </span>
        </h1>
      </div>

      {/* Torn-paper 3D collage image */}
      <div className="hero-collage relative z-10 -mt-[4vw] md:-mt-[3vw]">
        <img
          src="/images/hero-collage.png"
          alt="Editorial 3D collage — torn-paper portrait with creative icons bursting out"
          className="w-full h-auto block"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)",
          }}
        />
        {/* Floating hand-drawn stickers over collage */}
        <Heart className="hero-sticker absolute top-[8%] left-[5%] w-10 md:w-16 rotate-[-12deg]" />
        <Star className="hero-sticker absolute top-[4%] right-[7%] w-9 md:w-14 rotate-[14deg]" />
        <Cloud className="hero-sticker absolute bottom-[22%] right-[4%] w-20 md:w-32 hidden md:block" />
        <Asterisk className="hero-sticker absolute bottom-[30%] left-[6%] w-9 md:w-12 animate-spin-slow hidden sm:block" />
        <Sparkle className="hero-sticker absolute top-[30%] left-[12%] w-8 md:w-12 hidden sm:block" />
      </div>

      {/* Tagline + Latest Polaroid badge + scroll cue */}
      <div className="relative z-20 px-4 md:px-8 pb-10 md:pb-14 -mt-2">
        <div className="font-d font-medium tracking-tight text-[7vw] md:text-[3.2vw] leading-[1.06] text-[#f9fcf4] text-center">
          <div className="overflow-hidden">
            <div className="hero-line">
              Finding the <span className="text-[#F596A8]">extraordinary</span>
            </div>
          </div>
          <div className="overflow-hidden">
            <div className="hero-line">
              in the ordinary — often curious, always building
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-6">
          {/* Latest project spotlight pill card */}
          <a
            href={latestProject.live ?? latestProject.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-fade group relative inline-flex items-center gap-3 rounded-2xl bg-[#f9fcf4] text-[#141838] px-4 py-3 border-2 border-[#141838] shadow-2xl -rotate-2 hover:rotate-0 transition-transform duration-300"
          >
            <span className="rounded-full bg-[#F596A8] text-[#141838] font-b text-[11px] uppercase tracking-wider px-2.5 py-1">
              Latest
            </span>
            <span className="font-d font-bold text-sm md:text-base">
              {latestProject.title}
            </span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <div className="hero-fade text-sm text-[#f9fcf4]/70 font-b">
            {personal.shortLocation} — building worldwide
          </div>

          <a
            href="#projects"
            className="hero-fade inline-flex items-center gap-2 rounded-full border border-[#615e83] bg-[#46517b]/40 px-4 py-2.5 pill-text font-b text-[#f9fcf4] hover:bg-[#F596A8] hover:text-[#141838] hover:border-[#F596A8] transition-colors"
          >
            Scroll <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Pink kinetic marquee ribbon */}
      <div className="relative z-20 border-y border-[#141838] bg-[#F596A8] text-[#141838] py-3 overflow-hidden">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...personal.ticker, ...personal.ticker, ...personal.ticker, ...personal.ticker].map(
            (item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-6 px-6 font-d font-bold text-lg md:text-2xl tracking-tight"
              >
                <span>{item}</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#141838]" />
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
