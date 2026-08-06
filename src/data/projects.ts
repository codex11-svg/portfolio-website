export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: "Full Stack" | "Backend" | "Frontend" | "Systems";
  tags: string[];
  github: string;
  live?: string;
  emoji: string;
  featured?: boolean;
  highlights?: string[];
}

export const projects: Project[] = [
  {
    id: "chiplun-connect",
    title: "Chiplun Connect / Hub",
    description:
      "Hyperlocal ecosystem — digital booking hub linking regional transport and local commerce.",
    longDescription:
      "A hyperlocal platform that unifies regional transport booking with local commerce. Built with Firestore synchronization for sub-second data propagation, and a fully responsive layout optimized for low-bandwidth mobile environments.",
    category: "Full Stack",
    tags: ["React", "Tailwind", "Firebase", "Firestore"],
    github: "https://github.com/codex11-svg",
    emoji: "📍",
    featured: true,
    highlights: [
      "Hyperlocal Ecosystem",
      "Real-Time Architecture",
      "UI Engineering",
    ],
  },
  {
    id: "cabconnect",
    title: "CabConnect",
    description:
      "Async backend for cab booking — FastAPI REST services managing route coordination and real-time state.",
    longDescription:
      "A scalable cab-booking backend built with FastAPI, MongoDB and React. Features aggregation logic for location-based spatial queries and an end-to-end testing suite for continuous integration and stability.",
    category: "Backend",
    tags: ["FastAPI", "MongoDB", "React", "REST API"],
    github: "https://github.com/codex11-svg",
    emoji: "🚕",
    featured: true,
    highlights: [
      "Async Backend",
      "Optimized Data Pipeline",
      "API Assurance",
    ],
  },
  {
    id: "ecs-management",
    title: "ECS Management",
    description:
      "Education & class management system with students, teachers, tasks and department maps.",
    longDescription:
      "A Python-based education management system handling class coordinators, department maps, students, teachers, and tasks. Deployed on Vercel with a clean API interface for institutional use.",
    category: "Backend",
    tags: ["Python", "Flask", "Vercel", "JSON API"],
    github: "https://github.com/codex11-svg/ECS-MANAGEMENT",
    live: "https://ecs-management.vercel.app",
    emoji: "🎓",
    featured: true,
  },
  {
    id: "aiktc-feedback",
    title: "AIKTC Feedback Streamlit",
    description:
      "Streamlit web app for collecting and visualizing feedback at AIKTC institution.",
    longDescription:
      "A Python Streamlit application built for AIKTC to gather, analyze and visualize student feedback in real-time with interactive charts and exportable reports.",
    category: "Full Stack",
    tags: ["Python", "Streamlit", "Data Viz"],
    github: "https://github.com/codex11-svg/aiktc-feedback-streamlit",
    emoji: "📊",
  },
  {
    id: "elite-club-website",
    title: "Elite Club Website",
    description:
      "Responsive landing website for the Elite Club community.",
    longDescription:
      "A clean, responsive website built for the Elite Club community, showcasing events, members, and announcements with a modern UI.",
    category: "Frontend",
    tags: ["React", "Tailwind", "Vite"],
    github: "https://github.com/codex11-svg/elite-club-website",
    emoji: "⭐",
  },
  {
    id: "beast-nihal",
    title: "Beast Nihal",
    description:
      "Personal automation & scripting toolkit — utilities for everyday dev workflows.",
    longDescription:
      "A collection of Python automation scripts and dev utilities curated to speed up everyday engineering tasks — from file management to API testing.",
    category: "Systems",
    tags: ["Python", "Automation", "Scripts"],
    github: "https://github.com/codex11-svg/Beast-nihal",
    emoji: "🦾",
  },
];

export const projectCategories = [
  "All",
  "Full Stack",
  "Backend",
  "Frontend",
  "Systems",
];
