import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Heart, Star, Sparkle } from "./Stickers";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { personal } from "../data/personal";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-letter",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1,
          ease: "power4.out",
          stagger: 0.06,
          scrollTrigger: { trigger: rootRef.current, start: "top 80%" },
        }
      );
      gsap.fromTo(
        ".footer-fade",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: rootRef.current, start: "top 78%" },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const magnetic = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    gsap.to(e.currentTarget, {
      x: (e.clientX - r.left - r.width / 2) * 0.28,
      y: (e.clientY - r.top - r.height / 2) * 0.28,
      duration: 0.4,
      ease: "power2.out",
    });
  };
  const reset = (e: React.MouseEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1,0.4)",
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <footer
      id="contact"
      ref={rootRef}
      className="safe-bottom relative px-4 md:px-8 pt-20 md:pt-28 bg-[#101230] border-t border-[#615e83] overflow-hidden"
    >
      <Heart className="absolute top-16 left-[5%] w-12 animate-floaty pointer-events-none" />
      <Sparkle className="absolute top-24 right-[8%] w-10 animate-floaty pointer-events-none" />
      <Star className="absolute bottom-40 left-[10%] w-10 hidden md:block pointer-events-none" />

      <div className="text-center relative z-10">
        <p className="footer-fade font-b uppercase tracking-[0.25em] text-sm text-[#F596A8]">
          Got a project?
        </p>
        <h2 className="footer-fade mt-3 font-d font-bold tracking-tight leading-[0.95] text-[11vw] md:text-[6vw]">
          Let&apos;s make something
          <br />
          <span className="text-[#F596A8]">extraordinary.</span>
        </h2>

        <div className="footer-fade mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${personal.email}`}
            onMouseMove={magnetic}
            onMouseLeave={reset}
            className="inline-flex items-center gap-2 rounded-full bg-[#f9fcf4] text-[#141838] font-b pill-text px-7 py-4 hover:bg-[#F596A8] transition-colors"
          >
            <Mail className="w-5 h-5" /> {personal.email}{" "}
            <ArrowUpRight className="w-5 h-5" />
          </a>

          <button
            type="button"
            onClick={copyEmail}
            onMouseMove={magnetic}
            onMouseLeave={reset}
            className="inline-flex items-center gap-2 rounded-full bg-[#46517b] border border-[#615e83] text-[#f9fcf4] font-b pill-text px-6 py-4 hover:bg-[#F596A8] hover:text-[#141838] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" /> Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" /> Copy
              </>
            )}
          </button>
        </div>

        <div className="footer-fade mt-7 flex items-center justify-center gap-3">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            onMouseMove={magnetic}
            onMouseLeave={reset}
            className="grid place-items-center w-12 h-12 rounded-full bg-[#46517b] border border-[#615e83] text-[#f9fcf4] hover:bg-[#F596A8] hover:text-[#141838] transition-colors"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            onMouseMove={magnetic}
            onMouseLeave={reset}
            className="grid place-items-center w-12 h-12 rounded-full bg-[#46517b] border border-[#615e83] text-[#f9fcf4] hover:bg-[#F596A8] hover:text-[#141838] transition-colors"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>
        </div>
      </div>

      <div className="mt-16 md:mt-24 select-none overflow-hidden" aria-hidden>
        <div
          className="flex justify-center font-d font-bold leading-[0.85] tracking-[-0.02em] text-[#F596A8]"
          style={{ fontSize: "clamp(7rem, 4rem + 20vw, 24rem)" }}
        >
          {"NIHAL".split("").map((l, i) => (
            <span
              key={i}
              className="inline-block overflow-hidden pb-[0.06em] -mb-[0.06em]"
            >
              <span className="footer-letter inline-block hover:text-[#f9fcf4] transition-colors cursor-default">
                {l}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-3 border-t border-[#615e83] pt-6 text-xs md:text-sm text-[#f9fcf4]/60">
        <p>©{personal.name} 2026 — All Rights Reserved</p>
        <p>often curious, always building · {personal.shortLocation}</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-1 hover:text-[#F596A8] transition-colors font-b cursor-pointer"
        >
          Back to top <ArrowUpRight className="w-4 h-4 -rotate-45" />
        </button>
      </div>
    </footer>
  );
}
