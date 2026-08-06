export interface TimelineItem {
  type: "education" | "work" | "project" | "achievement";
  title: string;
  organization: string;
  period: string;
  description: string;
  tags?: string[];
  emoji: string;
}

export const timeline: TimelineItem[] = [
  {
    type: "project",
    title: "Chiplun Connect — Hyperlocal Platform",
    organization: "Flagship Engineering Project",
    period: "2025",
    description:
      "Engineered a hyperlocal ecosystem linking regional transport and local commerce. Built with Firestore real-time sync and mobile-first responsive UI optimized for low-bandwidth environments.",
    tags: ["React", "Firebase", "Tailwind"],
    emoji: "🚀",
  },
  {
    type: "project",
    title: "CabConnect — Real-Time Backend",
    organization: "Backend Systems Project",
    period: "2025",
    description:
      "Built an async FastAPI backend with MongoDB aggregation pipelines for location-based spatial queries. Shipped end-to-end testing suite for CI stability.",
    tags: ["FastAPI", "MongoDB", "REST API"],
    emoji: "🚕",
  },
  {
    type: "project",
    title: "ECS Management System",
    organization: "Institutional Tool",
    period: "2025",
    description:
      "Shipped a Python-based education management system deployed on Vercel, managing students, teachers, tasks and class coordinators for institutional workflows.",
    tags: ["Python", "Vercel", "Deployment"],
    emoji: "🎓",
  },
  {
    type: "education",
    title: "B.E. in Electronics & Computer Science",
    organization: "Engineering College",
    period: "2023 — Present",
    description:
      "Pursuing Bachelor's in Electronics & Computer Science Engineering. Core focus on distributed backend design, embedded systems, and microprocessor architecture (including 8086 Assembly).",
    tags: ["ECS", "Embedded Systems", "Microprocessors"],
    emoji: "📚",
  },
  {
    type: "achievement",
    title: "Started Open-Source Journey",
    organization: "GitHub — @codex11-svg",
    period: "Aug 2025",
    description:
      "Joined GitHub and began shipping full-stack projects, REST APIs, and hardware-software interfaces. 13 public repositories shipped in the first year.",
    tags: ["Open Source", "GitHub", "Shipping"],
    emoji: "🌱",
  },
];
