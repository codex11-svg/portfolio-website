import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Experience from "./components/Experience";
import Quote from "./components/Quote";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import { Heart, Star } from "./components/Stickers";

gsap.registerPlugin(ScrollTrigger);

function Preloader({ done }: { done: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      done();
      return;
    }

    const obj = { v: 0 };
    const tl = gsap.timeline({ onComplete: done });
    tl.fromTo(
      ".pre-letter",
      { yPercent: 110 },
      { yPercent: 0, duration: 0.6, ease: "power4.out", stagger: 0.05 }
    )
      .to(
        obj,
        {
          v: 100,
          duration: 0.85,
          ease: "power2.inOut",
          onUpdate: () => {
            if (numRef.current) {
              numRef.current.textContent = String(Math.round(obj.v)).padStart(3, "0");
            }
            const bar = ref.current?.querySelector(".pre-bar") as HTMLElement | null;
            if (bar) bar.style.width = `${obj.v}%`;
          },
        },
        "<"
      )
      .to(
        ".pre-letter",
        { yPercent: -110, duration: 0.45, ease: "power3.in", stagger: 0.03 },
        "+=0.05"
      )
      .to(ref.current, { yPercent: -100, duration: 0.7, ease: "power4.inOut" }, "-=0.15");

    // Safety fallback so preloader can never trap the page
    const safety = setTimeout(done, 3200);
    return () => {
      clearTimeout(safety);
      tl.kill();
    };
  }, [done]);

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[100] bg-[#141838] text-[#f9fcf4] flex flex-col items-center justify-center"
    >
      <Heart className="absolute top-[18%] left-[12%] w-12 animate-floaty pointer-events-none" />
      <Star className="absolute bottom-[22%] right-[14%] w-10 animate-floaty pointer-events-none" />
      <div className="flex font-d font-bold tracking-tight text-[18vw] md:text-[10vw] leading-none text-[#F596A8]">
        {"NIHAL".split("").map((l, i) => (
          <span key={i} className="inline-block overflow-hidden">
            <span className="pre-letter inline-block">{l}</span>
          </span>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-4">
        <div className="h-[3px] w-40 md:w-64 bg-white/15 rounded-full overflow-hidden">
          <div className="pre-bar h-full bg-[#F596A8] w-0" />
        </div>
        <span ref={numRef} className="font-b text-lg tabular-nums">
          000
        </span>
      </div>
      <p className="mt-4 text-[#f9fcf4]/60 text-sm">loading the extraordinary…</p>
    </div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  // Lenis smooth scroll synced with GSAP ticker
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Custom cursor dot (12px -> 64px with "VIEW" over project rows)
  useEffect(() => {
    const dot = cursorRef.current;
    if (!dot || window.matchMedia("(pointer: coarse)").matches) return;
    const xTo = gsap.quickTo(dot, "x", { duration: 0.22, ease: "power3" });
    const yTo = gsap.quickTo(dot, "y", { duration: 0.22, ease: "power3" });
    const move = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const workRow = t.closest("[data-work-row='true'], article");
      const interactive = t.closest("a, button");
      dot.classList.toggle("is-hover", !!(workRow || interactive));
      const label = dot.querySelector(".cursor-label");
      if (label) label.textContent = workRow ? "VIEW" : "";
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  // Always refresh ScrollTrigger cleanly after preloader exits & fonts load
  useEffect(() => {
    document.body.style.overflow = loaded ? "" : "hidden";
    if (loaded) {
      const r1 = setTimeout(() => ScrollTrigger.refresh(), 100);
      const r2 = setTimeout(() => ScrollTrigger.refresh(), 600);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => {
        clearTimeout(r1);
        clearTimeout(r2);
      };
    }
  }, [loaded]);

  return (
    <div className="grain relative min-h-screen bg-[#141838] text-[#f9fcf4] overflow-x-hidden">
      {!loaded && <Preloader done={() => setLoaded(true)} />}
      <div
        ref={cursorRef}
        className="cursor-dot hidden md:block"
        style={{ width: 12, height: 12 }}
      >
        <span className="cursor-label" />
      </div>
      <Navbar ready={loaded} />
      <main>
        <Hero ready={loaded} />
        <Projects />
        <About />
        <Experience />
        <Quote />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}
