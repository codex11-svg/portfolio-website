export interface Project {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  longDescription: string;
  category: "Full Stack" | "Backend" | "Frontend" | "Systems";
  tags: string[];
  github: string;
  live?: string;
  featured?: boolean;
  isLatest?: boolean;
  accent: string;
  tilt: number;
  year: string;
  highlights?: string[];
}

export const projects: Project[] = [
  {
    id: "engineer-mode-2",
    title: "Engineer Mode 2.0",
    eyebrow: "Robotics Workshop",
    description:
      "Registration & live QR scanner web app for a 3-day Robotics & Electronics Workshop with Lenis smooth scroll and 3D motion.",
    longDescription:
      "A Next.js (App Router), TypeScript, and Tailwind CSS registration platform for Elite Club (ECS, AIKTC) / IITB e-Yantra Lab Initiative's 3-day workshop (Jan 10–12, 2027). Features QR code check-in scanning, Lenis smooth scroll, sequenced hero choreography, scroll-triggered stat counters, and reduced-motion accessibility.",
    category: "Full Stack",
    tags: ["Next.js", "TypeScript", "Tailwind", "Lenis", "QR Scanner"],
    github: "https://github.com/codex11-svg/robotics-signup",
    live: "https://robotics-signup.vercel.app/",
    featured: true,
    isLatest: true,
    accent: "#FFE07D",
    tilt: -2.2,
    year: "2026",
    highlights: [
      "Lenis smooth scroll + sequenced motion",
      "Built-in QR code check-in scanner",
      "Admin & scanner live dashboards",
    ],
  },
  {
    id: "offline-first-pos",
    title: "Offline-First POS",
    eyebrow: "Retail PWA · Chiplun",
    description:
      "Offline-first billing, POS, and ledger PWA tailored for local shopkeepers with hybrid EAN-13 barcode & label OCR scanning.",
    longDescription:
      "Designed, built, and tested for real-world retail reliability when internet connectivity drops. Features the Kokan demo store, instant local ledger sync, and a hybrid EAN-13 barcode + packaging label OCR pipeline parsing MRP, batch numbers, and expiry dates in Next.js and TypeScript.",
    category: "Full Stack",
    tags: ["Next.js", "PWA", "TypeScript", "OCR", "Barcode"],
    github: "https://github.com/codex11-svg",
    live: "https://offline-first-pos-architecture.vercel.app/",
    featured: true,
    accent: "#FF9BB4",
    tilt: 1.8,
    year: "2026",
    highlights: [
      "Resilient offline-first local billing",
      "EAN-13 barcode + OCR label parsing",
      "Shopkeeper, customer & admin flows",
    ],
  },
  {
    id: "omnishelf",
    title: "OmniShelf",
    eyebrow: "Multi-Portal SaaS",
    description:
      "Multi-portal Next.js SaaS with dedicated Admin, Vendor, and Consumer views, barcode scanning, and offline PWA support.",
    longDescription:
      "Architected and refactored a unified multi-portal retail platform linking inventory management, vendor replenishment, and consumer browsing with offline-ready PWA caching and barcode workflows.",
    category: "Full Stack",
    tags: ["Next.js", "TypeScript", "PWA", "Tailwind"],
    github: "https://github.com/codex11-svg",
    featured: true,
    accent: "#8BE0B0",
    tilt: -1.4,
    year: "2026",
    highlights: [
      "Admin, Vendor & Consumer portals",
      "Barcode inventory workflow",
      "Offline PWA architecture",
    ],
  },
  {
    id: "ecs-management",
    title: "ECS Management",
    eyebrow: "Institutional Tool",
    description:
      "Education & class management system coordinating students, teachers, tasks, and department maps on Vercel.",
    longDescription:
      "A Python-based institutional management system handling class coordinators, department maps, students, teachers, and tasks. Deployed on Vercel with a crisp JSON API interface.",
    category: "Backend",
    tags: ["Python", "Flask", "Vercel", "JSON API"],
    github: "https://github.com/codex11-svg/ECS-MANAGEMENT",
    live: "https://ecs-management.vercel.app",
    featured: true,
    accent: "#C5D1FF",
    tilt: 2.1,
    year: "2025",
    highlights: [
      "Department & coordinator mapping",
      "Fast Python JSON API",
      "Live Vercel deployment",
    ],
  },
  {
    id: "chiplun-connect",
    title: "Chiplun Connect",
    eyebrow: "Hyperlocal Hub",
    description:
      "Digital booking hub linking regional transport and local commerce with real-time Firestore sync.",
    longDescription:
      "A hyperlocal platform that unifies regional transport booking with local commerce. Built with Firestore synchronization for sub-second data updates and a mobile-first UI tuned for low-bandwidth networks.",
    category: "Full Stack",
    tags: ["React", "Tailwind", "Firebase", "Firestore"],
    github: "https://github.com/codex11-svg",
    accent: "#FF9BB4",
    tilt: -1.9,
    year: "2025",
    highlights: [
      "Real-time Firestore sync",
      "Low-bandwidth mobile optimization",
      "Hyperlocal commerce hub",
    ],
  },
  {
    id: "cabconnect",
    title: "CabConnect",
    eyebrow: "Async Backend",
    description:
      "Scalable FastAPI REST backend managing cab route coordination, MongoDB spatial queries, and live ride state.",
    longDescription:
      "An async cab-booking backend built with FastAPI, MongoDB, and React. Uses aggregation pipelines for location-based spatial queries and ships with an end-to-end testing suite for stability.",
    category: "Backend",
    tags: ["FastAPI", "MongoDB", "React", "REST API"],
    github: "https://github.com/codex11-svg",
    accent: "#FFE07D",
    tilt: 1.5,
    year: "2025",
    highlights: [
      "Async FastAPI REST services",
      "MongoDB spatial aggregation",
      "Automated API testing suite",
    ],
  },
  {
    id: "aiktc-feedback",
    title: "AIKTC Feedback",
    eyebrow: "Data Visualization",
    description:
      "Streamlit web app for collecting, analyzing, and visualizing student feedback with exportable charts.",
    longDescription:
      "A Python Streamlit application built for AIKTC to gather and analyze student feedback in real time using interactive visualizations and clean downloadable reports.",
    category: "Full Stack",
    tags: ["Python", "Streamlit", "Data Viz"],
    github: "https://github.com/codex11-svg/aiktc-feedback-streamlit",
    accent: "#8BE0B0",
    tilt: -1.2,
    year: "2025",
  },
  {
    id: "elite-club-website",
    title: "Elite Club Site",
    eyebrow: "Community Web",
    description:
      "Clean responsive landing site for the Elite Club community featuring events, members, and announcements.",
    longDescription:
      "A modern community website showcasing club initiatives, workshop updates, and member spotlights with crisp responsive typography.",
    category: "Frontend",
    tags: ["React", "Tailwind", "Vite"],
    github: "https://github.com/codex11-svg/elite-club-website",
    accent: "#C5D1FF",
    tilt: 1.7,
    year: "2025",
  },
  {
    id: "beast-nihal",
    title: "Beast Nihal",
    eyebrow: "CLI & Automation",
    description:
      "Personal Python automation & scripting toolkit built to speed up everyday engineering workflows.",
    longDescription:
      "A curated collection of Python automation scripts and developer utilities spanning file handling, quick API checks, and repetitive dev chores.",
    category: "Systems",
    tags: ["Python", "Automation", "Scripts"],
    github: "https://github.com/codex11-svg/Beast-nihal",
    accent: "#FF9BB4",
    tilt: -2.0,
    year: "2025",
  },
];

export const projectCategories = [
  "All",
  "Full Stack",
  "Backend",
  "Frontend",
  "Systems",
];
