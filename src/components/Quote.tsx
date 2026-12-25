import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, Star } from "./Stickers";
import { personal } from "../data/personal";

gsap.registerPlugin(ScrollTrigger);

export default function Quote() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".quote-line").forEach((el, i) => {
        gsap.fromTo(
          el,
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 1.05,
            ease: "power4.out",
            delay: i * 0.1,
            scrollTrigger: { trigger: el, start: "top 85%" },
          }
        );
      });
      gsap.fromTo(
        ".quote-sticker",
        { scale: 0, rotate: -40 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.9,
          ease: "back.out(2)",
          stagger: 0.12,
          scrollTrigger: { trigger: rootRef.current, start: "top 75%" },
        }
      );
      gsap.to(".quote-sticker", {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative px-4 md:px-8 py-24 md:py-40 bg-[#101230] border-y border-[#615e83] overflow-hidden"
    >
      <div className="absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[#F596A8]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#46517b]/40 blur-3xl pointer-events-none" />

      <Heart className="quote-sticker absolute top-[18%] left-[6%] w-14 md:w-20 pointer-events-none" />
      <Star className="quote-sticker absolute bottom-[20%] right-[7%] w-12 md:w-16 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto text-center">
        <span className="inline-block font-b uppercase tracking-[0.3em] text-xs text-[#F596A8] border border-[#615e83] rounded-full px-4 py-2 mb-8">
          A little philosophy
        </span>
        <blockquote className="font-d font-bold tracking-tight leading-[1.05] text-[9vw] md:text-[4.6vw]">
          <span className="block overflow-hidden">
            <span className="quote-line block">In life only three things</span>
          </span>
          <span className="block overflow-hidden">
            <span className="quote-line block">
              are certain: <em className="not-italic text-[#F596A8]">bugs,</em>
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="quote-line block">
              npm updates &amp; shipping at 2am
            </span>
          </span>
        </blockquote>
        <p className="mt-8 text-sm md:text-base text-[#f9fcf4]/60 max-w-md mx-auto">
          — {personal.name}, {personal.quote.context}
        </p>
      </div>
    </section>
  );
}
