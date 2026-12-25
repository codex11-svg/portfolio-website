import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Heart, Cloud, Smiley, Squiggle } from "./Stickers";
import { personal } from "../data/personal";
import Magnetic from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { n: "3rd Yr", label: "ECS Student" },
  { n: "13+", label: "GitHub Repos" },
  { n: "09", label: "Shipped Projects" },
  { n: "∞", label: "Curiosity" },
];

export default function About() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".about-line").forEach((el, i) => {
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
      gsap.fromTo(
        ".about-photo",
        { y: 70, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-photo", start: "top 85%" },
        }
      );
      gsap.utils.toArray<HTMLElement>(".about-stat").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            delay: i * 0.07,
            scrollTrigger: { trigger: el, start: "top 92%" },
          }
        );
      });
      gsap.to(".about-sticker", {
        y: -70,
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
      id="about"
      ref={rootRef}
      className="relative px-4 md:px-8 py-20 md:py-32 bg-[#101230] border-y border-[#615e83] overflow-hidden"
    >
      <Heart className="about-sticker absolute top-12 left-[4%] w-14 animate-floaty pointer-events-none" />
      <Cloud className="about-sticker absolute top-16 right-[5%] w-32 hidden md:block pointer-events-none" />
      <Smiley className="about-sticker absolute bottom-16 left-[6%] w-14 hidden md:block pointer-events-none" />
      <Squiggle className="about-sticker absolute bottom-10 right-[10%] w-44 opacity-50 hidden md:block pointer-events-none" />

      <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
        <div className="lg:col-span-5">
          <div className="about-photo relative max-w-md mx-auto lg:mx-0">
            <div className="absolute -inset-2 rounded-[1.25rem] bg-[#F596A8] rotate-2" />
            <img
              src={personal.avatar}
              alt={personal.name}
              className="relative w-full aspect-[4/4.6] object-cover rounded-[1.25rem] border border-[#615e83] bg-[#141838]"
            />
            <div className="absolute -bottom-5 -right-3 md:-right-6 rotate-2 rounded-2xl bg-[#f9fcf4] text-[#141838] px-4 py-3 flex items-center gap-3 border border-[#141838] shadow-xl">
              <span className="grid place-items-center w-10 h-10 rounded-full bg-[#F596A8] border-2 border-[#141838] font-d font-bold">
                N
              </span>
              <div className="leading-tight">
                <p className="font-d font-bold">{personal.firstName}</p>
                <p className="text-xs font-medium text-[#141838]/65">
                  Builder · Thinker · Doer
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden">
            <p className="about-line font-b uppercase tracking-[0.25em] text-sm text-[#F596A8]">
              About
            </p>
          </div>
          <div className="overflow-hidden">
            <h2 className="about-line h2-exact font-d font-bold">This Guy</h2>
          </div>

          <p className="mt-6 big-text font-d font-medium max-w-xl">
            A curious human <span className="text-[#F596A8]">intrigued</span>{" "}
            by the systems around him
          </p>

          <div className="mt-6 max-w-xl space-y-4 tag-body text-[#f9fcf4]/80">
            <p>
              <span className="font-d font-bold text-[#f9fcf4]">
                {personal.name}
              </span>{" "}
              — a 3rd-year Electronics &amp; Computer Science student and
              full-stack developer from {personal.shortLocation}. I build
              resilient, offline-first B2B tools, Next.js apps, FastAPI
              backends, and hardware-software interfaces.
            </p>
            <p>
              From local retail POS &amp; ledger PWAs to event QR platforms, I
              like keeping architectures focused and fast from every angle:
              shopkeeper, customer, and admin.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="about-stat rounded-2xl border border-[#615e83] bg-[#141838] p-4"
              >
                <p className="font-d font-bold text-2xl md:text-3xl text-[#F596A8]">
                  {s.n}
                </p>
                <p className="mt-1 text-xs font-b text-[#f9fcf4]/65">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <Magnetic className="mt-8">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#f9fcf4] text-[#141838] font-b pill-text px-6 py-4 hover:bg-[#F596A8] transition-colors"
            >
              Explore GitHub <ArrowUpRight className="w-4 h-4" />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
