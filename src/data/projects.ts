export interface Project {
  id: string;
  index: number;
  title: string;
  eyebrow: string;
  code: string;
  description: string;
  longDescription: string;
  category: "Full Stack" | "Backend" | "Frontend" | "Systems";
  tags: string[];
  github: string;
  live?: string;
  featured?: boolean;
  isLatest?: boolean;
  accent: string;
  accentB: string;
  bg: string;
  year: string;
  highlights?: string[];
}

const CODE_PREFIXES = ["3vva", "9kqx", "4nmd", "7rpl", "2wst", "8hyz", "5bck", "6fgt"];

function makeCode(idx: number, total: number): string {
  const prefix = CODE_PREFIXES[idx % CODE_PREFIXES.length];
  return `#${prefix}-${String(idx + 1).padStart(2, "0")}/${String(total).padStart(2, "0")}`;
}

const RAW_PROJECTS: Array<Omit<Project, "index" | "code">> = [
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
    accentB: "#F596A8",
    bg: "#181C3A",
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
    accent: "#F596A8",
    accentB: "#C6313E",
    bg: "#20162E",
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
      "Multi-portal Next.js SaaS with Firebase RBAC, store onboarding, clearance marketplace, barcode/OCR scanning, PostgreSQL, and Supabase Storage.",
    longDescription:
      "Multi-portal Next.js SaaS featuring Firebase identity & RBAC, store onboarding, clearance marketplace, consumer cart, barcode scanner with label OCR parsing, PostgreSQL data layer, Supabase Storage uploads, and admin alerts.",
    category: "Full Stack",
    tags: ["Next.js", "PostgreSQL", "Firebase", "OCR", "Supabase"],
    github: "https://github.com/codex11-svg",
    featured: true,
    accent: "#8BE0B0",
    accentB: "#C5D1FF",
    bg: "#10202C",
    year: "2026",
    highlights: [
      "Admin, Vendor & Consumer portals",
      "Barcode scanner + label OCR parser",
      "PostgreSQL & Supabase Storage",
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
    accentB: "#F596A8",
    bg: "#141838",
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
    accent: "#F596A8",
    accentB: "#FFE07D",
    bg: "#1F1730",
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
    accentB: "#8BE0B0",
    bg: "#141E2B",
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
    accentB: "#F596A8",
    bg: "#131C30",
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
    accentB: "#F9FCF4",
    bg: "#161B34",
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
    accent: "#F596A8",
    accentB: "#6F7BA9",
    bg: "#1A1832",
    year: "2025",
  },
];

export const projects: Project[] = RAW_PROJECTS.map((p, i) => ({
  ...p,
  index: i + 1,
  code: makeCode(i, RAW_PROJECTS.length),
}));

export const projectCategories = [
  "All",
  "Full Stack",
  "Backend",
  "Frontend",
  "Systems",
] as const;

const posterCache = new Map<string, string>();

/**
 * Generates a crisp, minimalist, offline-safe 4:3 poster card data URL for each project.
 */
export function getProjectPoster(item: Project): string {
  const cached = posterCache.get(item.id);
  if (cached) return cached;

  const w = 640;
  const h = 480;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, item.bg);
  baseGrad.addColorStop(1, "#0E1226");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(w * 0.72, h * 0.3, 10, w * 0.72, h * 0.3, 260);
  glow.addColorStop(0, `${item.accent}55`);
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(249,252,244,0.05)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 80) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  ctx.strokeStyle = `${item.accent}66`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(w * 0.72, h * 0.36, 92, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(249,252,244,0.75)";
  ctx.font = "600 15px monospace";
  ctx.fillText(item.code, 36, 48);

  ctx.fillStyle = item.accent;
  ctx.font = "700 13px sans-serif";
  ctx.fillText(item.eyebrow.toUpperCase(), 36, 74);

  ctx.fillStyle = "rgba(249,252,244,0.09)";
  ctx.font = "700 160px sans-serif";
  ctx.fillText(String(item.index).padStart(2, "0"), w - 210, h - 46);

  ctx.fillStyle = "#F9FCF4";
  ctx.font = "700 44px sans-serif";
  const words = item.title.split(" ");
  let line1 = "";
  let line2 = "";
  for (const word of words) {
    if ((line1 + " " + word).trim().length <= 15) {
      line1 = (line1 + " " + word).trim();
    } else {
      line2 = (line2 + " " + word).trim();
    }
  }
  ctx.fillText(line1, 36, h - (line2 ? 104 : 60));
  if (line2) ctx.fillText(line2, 36, h - 54);

  ctx.fillStyle = item.accent;
  ctx.fillRect(36, h - 30, 56, 4);

  const url = canvas.toDataURL("image/jpeg", 0.92);
  posterCache.set(item.id, url);
  return url;
}
