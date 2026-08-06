import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import GitHubStats from "./components/GitHubStats";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    // Console easter egg for fellow developers
    console.log(
      `%c
  ╔═══════════════════════════════════╗
  ║   Hey there, fellow developer!   ║
  ║                                   ║
  ║   I'm Nihal Mujawar               ║
  ║   codex11-svg @ GitHub            ║
  ║                                   ║
  ║   Built with:                     ║
  ║   ⚛️  React + Vite + TypeScript   ║
  ║   💨 Tailwind CSS                 ║
  ║   🎭 Framer Motion                ║
  ║                                   ║
  ║   Want to collaborate? 🤝         ║
  ║   github.com/codex11-svg          ║
  ╚═══════════════════════════════════╝
`,
      "color: #58A6FF; font-family: monospace; font-size: 12px;"
    );
    console.log(
      "%cLooking for a dev? Let's chat: contact@nihalmujawar.dev",
      "color: #3FB950; font-family: monospace; font-weight: bold;"
    );
  }, []);

  return (
    <div className="min-h-screen bg-[#0D1117] text-[#E6EDF3] overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GitHubStats />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
