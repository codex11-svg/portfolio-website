import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { personal } from "../data/personal";
import Magnetic from "./Magnetic";

const LINKS = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Latest", href: "#experience" },
  { label: "Stack", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ ready = true }: { ready?: boolean }) {
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    gsap.fromTo(
      barRef.current,
      { y: -70, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.1 }
    );
  }, [ready]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    if (overlayRef.current) {
      gsap.fromTo(
        overlayRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.65, ease: "power4.inOut" }
      );
      gsap.fromTo(
        ".menu-link",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: "power3.out", stagger: 0.06, delay: 0.22 }
      );
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }), 260);
  };

  return (
    <>
      <div
        ref={barRef}
        className="safe-top fixed top-0 left-0 right-0 z-50 px-4 md:px-8 pb-4 flex items-start justify-between pointer-events-none"
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="pointer-events-auto flex items-center gap-2 rounded-full bg-[#f9fcf4] text-[#141838] pl-2 pr-4 py-1.5 border border-[#141838] group cursor-pointer"
        >
          <span className="grid place-items-center w-8 h-8 rounded-full bg-[#F596A8] border-2 border-[#141838] font-d font-bold leading-none group-hover:rotate-[360deg] transition-transform duration-700">
            N
          </span>
          <span className="font-d font-bold tracking-tight text-base">
            {personal.firstName}
          </span>
        </button>

        <div className="pointer-events-auto flex items-center gap-2">
          <Magnetic className="hidden sm:inline-block">
            <button
              type="button"
              onClick={() => go("#contact")}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f9fcf4] text-[#141838] pill-text font-b px-5 py-3 border border-[#141838] hover:bg-[#F596A8] transition-colors cursor-pointer"
            >
              Hire Me <ArrowUpRight className="w-4 h-4" />
            </button>
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid place-items-center w-11 h-11 rounded-full bg-[#f9fcf4] text-[#141838] border border-[#141838] hover:bg-[#F596A8] transition-colors cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-40 bg-[#101230] flex flex-col justify-center px-6 md:px-16"
        >
          <nav className="flex flex-col gap-1">
            {LINKS.map((l, i) => (
              <button
                key={l.label}
                type="button"
                onClick={() => go(l.href)}
                className="menu-link group flex items-baseline gap-4 text-left py-2 cursor-pointer"
              >
                <span className="font-b text-sm text-[#F596A8]">0{i + 1}</span>
                <span className="font-d font-bold tracking-tight leading-none text-[13vw] md:text-[6vw] text-[#f9fcf4] group-hover:text-[#F596A8] group-hover:translate-x-3 transition-all duration-300">
                  {l.label}
                </span>
              </button>
            ))}
          </nav>
          <p className="menu-link mt-10 text-[#f9fcf4]/55 text-sm font-b">
            {personal.email} — {personal.location}
          </p>
        </div>
      )}
    </>
  );
}
