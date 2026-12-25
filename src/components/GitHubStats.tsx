import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";
import { personal } from "../data/personal";

interface GhData {
  public_repos: number;
  followers: number;
  following: number;
}

export default function GitHubStats() {
  const [gh, setGh] = useState<GhData>({
    public_repos: personal.stats.repos,
    followers: personal.stats.followers,
    following: 0,
  });

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${personal.username}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setGh({
          public_repos: data.public_repos ?? personal.stats.repos,
          followers: data.followers ?? personal.stats.followers,
          following: data.following ?? 0,
        });
      })
      .catch(() => {
        // Keep static fallback silently when offline
      });
    return () => {
      active = false;
    };
  }, []);

  const cards = [
    { label: "Public Repos", value: gh.public_repos, color: "#FF9BB4" },
    { label: "Since", value: personal.stats.joined, color: "#FFE07D" },
    { label: "Focus", value: "Full-Stack + PWA", color: "#8BE0B0" },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="polaroid-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-[#1D2440] text-[#FF9BB4] flex items-center justify-center shrink-0">
              <GithubIcon className="w-7 h-7" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#1D2440]/65">
                Shipping publicly on GitHub
              </p>
              <p className="wordmark-display text-2xl sm:text-3xl text-[#1D2440]">
                @{personal.username}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-8">
            {cards.map((c) => (
              <div key={c.label}>
                <span
                  className="inline-block h-2 w-8 rounded-full mb-2"
                  style={{ backgroundColor: c.color }}
                />
                <p className="font-bold text-xl sm:text-2xl text-[#1D2440] leading-none">
                  {c.value}
                </p>
                <p className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#1D2440]/65 mt-1.5">
                  {c.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1D2440] text-[#F9FCF4] px-6 py-3 text-sm font-bold hover:bg-[#FF9BB4] hover:text-[#1D2440] transition-colors shrink-0"
          >
            View Profile <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
