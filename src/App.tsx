import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import GitHubStats from "./components/GitHubStats";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    console.log(
      "%cNihal Mujawar · @codex11-svg · Built with React, Tailwind & Framer Motion",
      "color: #FF9BB4; font-family: monospace; font-size: 12px; font-weight: bold;"
    );
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#1D2440] text-[#F9FCF4] overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <About />
          <Experience />
          <Skills />
          <GitHubStats />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
