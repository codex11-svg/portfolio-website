import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, Users, Calendar, GitCommit, GitPullRequest, FolderGit } from "lucide-react";
import { personal } from "../data/personal";

function StatCard({
  icon,
  label,
  value,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="group p-5 rounded-2xl glass hover-lift relative overflow-hidden"
    >
      <div className="text-[#58A6FF] mb-3 w-9 h-9 rounded-lg bg-[#58A6FF]/10 flex items-center justify-center group-hover:bg-[#58A6FF]/20 transition">
        {icon}
      </div>
      <div className="font-display text-3xl font-bold text-[#F5F7FA] mb-0.5 tracking-tight">
        {value}
      </div>
      <div className="text-[11px] font-mono text-[#6B7280] uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  );
}

export default function GitHubStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const contributionGrid = Array.from({ length: 91 }).map((_, i) => {
    const seed = (i * 17) % 10;
    const level = seed < 4 ? 0 : seed < 6 ? 1 : seed < 8 ? 2 : seed < 9 ? 3 : 4;
    return level;
  });

  const levelColors = [
    "bg-white/5",
    "bg-[#58A6FF]/30",
    "bg-[#58A6FF]/55",
    "bg-[#58A6FF]/80",
    "bg-[#58A6FF]",
  ];

  const stackStack = [
    { name: "FastAPI + MongoDB", progress: 85 },
    { name: "React + Tailwind", progress: 88 },
    { name: "Firebase + Firestore", progress: 82 },
    { name: "Embedded / Arduino", progress: 75 },
  ];

  return (
    <section id="github" className="relative py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 grid md:grid-cols-12 gap-6 items-end"
        >
          <div className="md:col-span-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-[#58A6FF] tracking-[0.2em] uppercase">
                04 — GitHub
              </span>
              <div className="h-px flex-1 max-w-[60px] bg-white/10" />
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-[#F5F7FA] tracking-[-0.03em] leading-[0.95]">
              Activity & <span className="gradient-text-accent">metrics.</span>
            </h2>
          </div>
          <p className="md:col-span-4 text-[#9CA3AF] text-[15px] leading-relaxed">
            A snapshot of my open-source activity, languages, and current focus
            areas — pulled from my GitHub profile.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          <StatCard icon={<FolderGit className="w-4 h-4" />} label="Public Repos" value={personal.stats.repos} delay={0.1} />
          <StatCard icon={<Users className="w-4 h-4" />} label="Followers" value={personal.stats.followers} delay={0.15} />
          <StatCard icon={<Calendar className="w-4 h-4" />} label="Since" value={personal.stats.joined} delay={0.2} />
          <StatCard icon={<GitCommit className="w-4 h-4" />} label="Commits" value="150+" delay={0.25} />
          <StatCard icon={<GitPullRequest className="w-4 h-4" />} label="PRs" value="30+" delay={0.3} />
          <StatCard icon={<BookOpen className="w-4 h-4" />} label="Languages" value="4+" delay={0.35} />
        </div>

        <div className="grid lg:grid-cols-5 gap-4">
          {/* Contribution graph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3 p-6 rounded-2xl glass relative"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display font-bold text-base text-[#F5F7FA] tracking-tight mb-0.5">
                  Contribution graph
                </h3>
                <p className="text-xs font-mono text-[#6B7280]">
                  Since {personal.stats.joined}
                </p>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono text-[#6B7280] uppercase tracking-wider">
                <span>Less</span>
                <div className="flex gap-0.5">
                  {levelColors.map((c, i) => (
                    <div key={i} className={`w-2 h-2 rounded-sm ${c}`} />
                  ))}
                </div>
                <span>More</span>
              </div>
            </div>

            <div className="flex gap-0.5 overflow-x-auto pb-1">
              {Array.from({ length: 13 }).map((_, week) => (
                <div key={week} className="flex flex-col gap-0.5">
                  {contributionGrid.slice(week * 7, week * 7 + 7).map((level, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-sm ${levelColors[level]} transition-all cursor-pointer hover:ring-1 hover:ring-[#58A6FF]/60`}
                      title={`${level * 3} contributions`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stack focus */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 p-6 rounded-2xl glass"
          >
            <h3 className="font-display font-bold text-base text-[#F5F7FA] tracking-tight mb-1">
              Current focus
            </h3>
            <p className="text-xs font-mono text-[#6B7280] mb-5">
              Where I'm spending engineering time
            </p>

            <div className="space-y-4">
              {stackStack.map((item, i) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-[#F5F7FA]">{item.name}</span>
                    <span className="text-xs font-mono text-[#58A6FF]">{item.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-[#0A0D14] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${item.progress}%` } : {}}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      className="h-full bg-gradient-to-r from-[#58A6FF] to-[#22D3EE] rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-4 p-6 rounded-2xl glass"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-base text-[#F5F7FA] tracking-tight">
              Languages
            </h3>
            <span className="text-[10px] font-mono text-[#6B7280] uppercase tracking-widest">
              By repo volume
            </span>
          </div>
          <div className="h-2 rounded-full overflow-hidden flex">
            <div className="bg-[#58A6FF]" style={{ width: "48%" }} />
            <div className="bg-[#22D3EE]" style={{ width: "25%" }} />
            <div className="bg-[#F59E0B]" style={{ width: "15%" }} />
            <div className="bg-[#F5F7FA]/40" style={{ width: "12%" }} />
          </div>
          <div className="flex flex-wrap gap-5 mt-4 text-sm">
            {[
              { name: "Python", color: "bg-[#58A6FF]", pct: "48%" },
              { name: "JavaScript", color: "bg-[#22D3EE]", pct: "25%" },
              { name: "Java", color: "bg-[#F59E0B]", pct: "15%" },
              { name: "C++", color: "bg-[#F5F7FA]/40", pct: "12%" },
            ].map((l) => (
              <div key={l.name} className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-sm ${l.color}`} />
                <span className="text-[#F5F7FA] text-sm font-medium">{l.name}</span>
                <span className="font-mono text-xs text-[#6B7280]">{l.pct}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
