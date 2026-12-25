export interface TimelineItem {
  type: "education" | "work" | "project" | "achievement";
  title: string;
  organization: string;
  period: string;
  description: string;
  tags?: string[];
  href?: string;
}

export const timeline: TimelineItem[] = [
  {
    type: "project",
    title: "Engineer Mode 2.0",
    organization: "Elite Club · ECS, AIKTC",
    period: "Dec 26",
    description:
      "Shipped a Next.js registration & QR-scanning site for the 3-day Robotics & Electronics Workshop (Jan 10–12, 2027) with Lenis smooth scroll and motion choreography.",
    tags: ["Next.js", "TypeScript", "QR Scanner"],
    href: "https://robotics-signup.vercel.app/",
  },
  {
    type: "project",
    title: "Offline-First POS & Ledger",
    organization: "Kokan Demo Store · Chiplun",
    period: "Nov 26",
    description:
      "Built and tested an offline-first retail billing & ledger PWA with hybrid EAN-13 barcode and label OCR scanning for local shopkeepers.",
    tags: ["PWA", "OCR", "Offline-First"],
    href: "https://offline-first-pos-architecture.vercel.app/",
  },
  {
    type: "project",
    title: "OmniShelf Multi-Portal SaaS",
    organization: "Team Build",
    period: "Oct 26",
    description:
      "Refactored a three-portal Next.js SaaS (Admin, Vendor, Consumer) supporting barcode scanning and offline-ready PWA flows.",
    tags: ["Next.js", "SaaS", "Barcode"],
  },
  {
    type: "project",
    title: "Chiplun Connect & CabConnect",
    organization: "Full-Stack & API Systems",
    period: "2025",
    description:
      "Engineered a hyperlocal Firestore-synced platform alongside an async FastAPI + MongoDB spatial query backend for real-time cab coordination.",
    tags: ["FastAPI", "MongoDB", "Firebase"],
  },
  {
    type: "education",
    title: "B.E. Electronics & Computer Science",
    organization: "AIKTC · 3rd Year",
    period: "2023 — Now",
    description:
      "Studying distributed backends, embedded hardware interfaces, microprocessor architecture (including 8086 Assembly), and practical software engineering.",
    tags: ["ECS", "Embedded", "8086"],
  },
  {
    type: "achievement",
    title: "Started Shipping on GitHub",
    organization: "@codex11-svg",
    period: "Aug 25",
    description:
      "Opened my public GitHub journey — shipping full-stack web apps, REST APIs, Streamlit tools, and automation scripts.",
    tags: ["Open Source", "Shipping"],
    href: "https://github.com/codex11-svg",
  },
];
