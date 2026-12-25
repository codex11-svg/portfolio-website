import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WaveCanvas from "./components/WaveCanvas";
import Projects from "./components/Projects";
import About from "./components/About";
import Experience from "./components/Experience";
import Ticker from "./components/Ticker";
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
      { yPercent: 0, duration: 0.55, ease: "power4.out", stagger: 0.05 }
    )
      .to(
        obj,
        {
          v: 100,
          duration: 0.75,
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
        { yPercent: -110, duration: 0.4, ease: "power3.in", stagger: 0.03 },
        "+=0.05"
      )
      .to(ref.current, { yPercent: -100, duration: 0.65, ease: "power4.inOut" }, "-=0.12");

    const safety = setTimeout(done, 2800);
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

  // Refresh ScrollTrigger cleanly after preloader exits & fonts load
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
    <div className="grain relative min-h-screen bg-[#141838] text-[#f9fcf4]">
      {!loaded && <Preloader done={() => setLoaded(true)} />}
      <Navbar ready={loaded} />
      <main>
        <Hero ready={loaded} />
        <WaveCanvas />
        <Projects />
        <About />
        <Experience />
        <Ticker />
        <Quote />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}
