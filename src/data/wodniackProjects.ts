import { projects as realProjects } from "./projects";

export interface WorkItem {
  id: string;
  index: number;
  client: string;
  code: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  accentA: string;
  accentB: string;
  bg: string;
  live?: string;
  github?: string;
  isReal?: boolean;
}

const STUDIO_ENTRIES: Array<{
  client: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  accentA: string;
  accentB: string;
  bg: string;
}> = [
  { client: "Generous Branding", category: "Identity & Web", year: "2026", description: "Editorial brand system and kinetic showcase for a Paris design house.", tags: ["GSAP", "WebGL", "Identity"], accentA: "#F596A8", accentB: "#FFE07D", bg: "#1B1E3D" },
  { client: "Nordic Audio Lab", category: "Product Launch", year: "2026", description: "Spatial sound visualizer and tactile configurator for studio monitors.", tags: ["Three.js", "Audio", "React"], accentA: "#8BE0B0", accentB: "#6F7BA9", bg: "#111A2C" },
  { client: "Atelier Solis", category: "Architecture", year: "2026", description: "Minimal digital monograph featuring smooth Lenis scroll and split grids.", tags: ["Lenis", "TypeScript", "Editorial"], accentA: "#FFE07D", accentB: "#F596A8", bg: "#221C35" },
  { client: "Kinetix Motion", category: "Creative Studio", year: "2026", description: "Interactive showreel engine with velocity-reactive shader transitions.", tags: ["WebGL", "Shaders", "Vite"], accentA: "#C5D1FF", accentB: "#F596A8", bg: "#141838" },
  { client: "Monolith Type", category: "Type Foundry", year: "2025", description: "Variable font tester and editorial specimen archive for brutalist grotesks.", tags: ["Typography", "React", "Canvas"], accentA: "#F9FCF4", accentB: "#F596A8", bg: "#18182E" },
  { client: "Verve Mobility", category: "Automotive", year: "2025", description: "Electric urban scooter launch site with scroll-linked exploded hardware views.", tags: ["GSAP", "ScrollTrigger", "Tailwind"], accentA: "#8BE0B0", accentB: "#C5D1FF", bg: "#0F1E28" },
  { client: "Saffron Table", category: "Hospitality", year: "2025", description: "Warm editorial dining site with interactive tasting menu transitions.", tags: ["Next.js", "Motion", "CMS"], accentA: "#FFE07D", accentB: "#C6313E", bg: "#261622" },
  { client: "Helios Solar", category: "Clean Tech", year: "2025", description: "Real-time residential solar telemetry portal built for low-bandwidth access.", tags: ["React", "PWA", "Charts"], accentA: "#FFE07D", accentB: "#8BE0B0", bg: "#14202B" },
  { client: "Orbit Analytics", category: "SaaS Platform", year: "2025", description: "Keyboard-first analytics command center with instant offline caching.", tags: ["TypeScript", "Tailwind", "API"], accentA: "#C5D1FF", accentB: "#8BE0B0", bg: "#131730" },
  { client: "Forma Ceramics", category: "E-Commerce", year: "2025", description: "Slow-commerce pottery gallery with tactile hover zooms and minimal checkout.", tags: ["Vite", "GSAP", "Commerce"], accentA: "#F596A8", accentB: "#F9FCF4", bg: "#241D2E" },
  { client: "Pulse Radio", category: "Media & Audio", year: "2025", description: "Independent web radio platform with continuous playback and waveform shaders.", tags: ["WebAudio", "React", "WebGL"], accentA: "#F596A8", accentB: "#C6313E", bg: "#1B1228" },
  { client: "Vector Foundry", category: "Design System", year: "2025", description: "Multi-brand token documentation and live component sandbox for product teams.", tags: ["Tokens", "React", "Radix"], accentA: "#C5D1FF", accentB: "#F9FCF4", bg: "#141A36" },
  { client: "Konkan Roasters", category: "Brand & Web", year: "2025", description: "Single-origin coffee story site celebrating growers along the Konkan coast.", tags: ["Editorial", "GSAP", "Tailwind"], accentA: "#FFE07D", accentB: "#F596A8", bg: "#221820" },
  { client: "Lumen Gallery", category: "Culture", year: "2025", description: "Digital exhibition archive showcasing generative light art installations.", tags: ["WebGL", "Shaders", "Lenis"], accentA: "#8BE0B0", accentB: "#F596A8", bg: "#11162A" },
  { client: "Drift Weather", category: "Mobile Web", year: "2024", description: "Hyper-minimal atmospheric forecast web app driven by fluid gradient shaders.", tags: ["PWA", "Canvas", "TypeScript"], accentA: "#C5D1FF", accentB: "#6F7BA9", bg: "#10182E" },
  { client: "Civic Grid", category: "Civic Tech", year: "2024", description: "Open-data map visualizing public transit reliability across regional routes.", tags: ["React", "Maps", "FastAPI"], accentA: "#8BE0B0", accentB: "#FFE07D", bg: "#13212A" },
  { client: "Paper & Ink", category: "Publishing", year: "2024", description: "Long-form digital journal with chaptered typography and smooth scroll reading.", tags: ["Editorial", "Lenis", "MDX"], accentA: "#F9FCF4", accentB: "#FFE07D", bg: "#1C1E33" },
  { client: "Arc Robotics", category: "Hardware UI", year: "2024", description: "Browser-based actuator diagnostic console and live sensor dashboard.", tags: ["WebSerial", "React", "TS"], accentA: "#FFE07D", accentB: "#C5D1FF", bg: "#14192E" },
  { client: "Chroma Synth", category: "Creative Tool", year: "2024", description: "Playful browser synthesizer pairing rotary UI knobs with reactive color waves.", tags: ["WebAudio", "Canvas", "React"], accentA: "#F596A8", accentB: "#8BE0B0", bg: "#1C1430" },
  { client: "Strata Cloud", category: "DevTools", year: "2024", description: "Deployment status board and log inspector with ultra-fast virtualized tables.", tags: ["Next.js", "TypeScript", "API"], accentA: "#C5D1FF", accentB: "#F596A8", bg: "#12162C" },
  { client: "Breeze Transit", category: "Mobility", year: "2024", description: "Commuter pass wallet and live bus arrival tracker designed for one-hand use.", tags: ["PWA", "Firebase", "Tailwind"], accentA: "#8BE0B0", accentB: "#F9FCF4", bg: "#10202A" },
  { client: "Marrow Press", category: "Bookstore", year: "2024", description: "Independent art bookshop featuring stacked spine hovers and curated drops.", tags: ["GSAP", "React", "Commerce"], accentA: "#C6313E", accentB: "#F596A8", bg: "#201420" },
  { client: "Tactile UI Kit", category: "Open Source", year: "2024", description: "Accessible headless React primitives tuned for physical spring micro-interactions.", tags: ["Open Source", "TS", "Aria"], accentA: "#FFE07D", accentB: "#F9FCF4", bg: "#161B34" },
  { client: "Echo Journal", category: "Productivity", year: "2024", description: "Offline-first daily markdown notebook with local encryption and instant search.", tags: ["PWA", "IndexedDB", "React"], accentA: "#C5D1FF", accentB: "#8BE0B0", bg: "#151A30" },
  { client: "Meridian Watch", category: "Luxury Web", year: "2024", description: "High-contrast horology showcase with macro dial reveals and smooth parallax.", tags: ["GSAP", "ScrollTrigger", "WebGL"], accentA: "#F596A8", accentB: "#FFE07D", bg: "#181528" },
];

const REAL_PALETTES = [
  { accentA: "#FFE07D", accentB: "#F596A8", bg: "#181C3A" },
  { accentA: "#F596A8", accentB: "#C6313E", bg: "#20162E" },
  { accentA: "#8BE0B0", accentB: "#C5D1FF", bg: "#10202C" },
  { accentA: "#C5D1FF", accentB: "#F596A8", bg: "#141838" },
  { accentA: "#F596A8", accentB: "#FFE07D", bg: "#1F1730" },
  { accentA: "#FFE07D", accentB: "#8BE0B0", bg: "#141E2B" },
  { accentA: "#8BE0B0", accentB: "#F596A8", bg: "#131C30" },
  { accentA: "#C5D1FF", accentB: "#F9FCF4", bg: "#161B34" },
  { accentA: "#F596A8", accentB: "#6F7BA9", bg: "#1A1832" },
];

const CODE_PREFIXES = ["3vva", "9kqx", "4nmd", "7rpl", "2wst", "8hyz", "5bck", "6fgt"];

function makeCode(idx: number, total: number): string {
  const prefix = CODE_PREFIXES[idx % CODE_PREFIXES.length];
  const num = String(idx + 1).padStart(4, "0");
  return `#${prefix}-${num}/${total}`;
}

const combinedRaw: WorkItem[] = [
  ...realProjects.map((p, i) => {
    const pal = REAL_PALETTES[i % REAL_PALETTES.length];
    return {
      id: p.id,
      index: i + 1,
      client: p.title,
      code: makeCode(i, realProjects.length + STUDIO_ENTRIES.length),
      category: p.eyebrow || p.category,
      year: p.year,
      description: p.longDescription || p.description,
      tags: p.tags,
      accentA: pal.accentA,
      accentB: pal.accentB,
      bg: pal.bg,
      live: p.live,
      github: p.github,
      isReal: true,
    };
  }),
  ...STUDIO_ENTRIES.map((s, i) => {
    const globalIdx = realProjects.length + i;
    return {
      id: `studio-${i + 1}`,
      index: globalIdx + 1,
      client: s.client,
      code: makeCode(globalIdx, realProjects.length + STUDIO_ENTRIES.length),
      category: s.category,
      year: s.year,
      description: s.description,
      tags: s.tags,
      accentA: s.accentA,
      accentB: s.accentB,
      bg: s.bg,
      isReal: false,
    };
  }),
];

export const wodniackProjects: WorkItem[] = combinedRaw;

const imageCache = new Map<string, string>();

/**
 * Generates a crisp, unique, 100% CORS-safe 4:3 editorial poster image as a data URL
 * so WebGL texImage2D displacement + RGB-split shaders work instantly with zero errors.
 */
export function getProjectImage(item: WorkItem): string {
  const cached = imageCache.get(item.id);
  if (cached) return cached;

  const w = 640;
  const h = 480;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  // Base dark gradient
  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, item.bg);
  baseGrad.addColorStop(1, "#0B0E20");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural grid
  ctx.strokeStyle = "rgba(249,252,244,0.06)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Expressive geometric focal shapes (seeded by index)
  const seed = item.index * 1.618;
  const cx1 = w * (0.25 + (Math.sin(seed) * 0.5 + 0.5) * 0.55);
  const cy1 = h * (0.25 + (Math.cos(seed * 1.3) * 0.5 + 0.5) * 0.5);

  const glow1 = ctx.createRadialGradient(cx1, cy1, 10, cx1, cy1, 220);
  glow1.addColorStop(0, item.accentA);
  glow1.addColorStop(0.55, `${item.accentA}55`);
  glow1.addColorStop(1, "transparent");
  ctx.fillStyle = glow1;
  ctx.beginPath();
  ctx.arc(cx1, cy1, 220, 0, Math.PI * 2);
  ctx.fill();

  const cx2 = w - cx1 * 0.7;
  const cy2 = h - cy1 * 0.7;
  const glow2 = ctx.createRadialGradient(cx2, cy2, 10, cx2, cy2, 180);
  glow2.addColorStop(0, `${item.accentB}CC`);
  glow2.addColorStop(1, "transparent");
  ctx.fillStyle = glow2;
  ctx.beginPath();
  ctx.arc(cx2, cy2, 180, 0, Math.PI * 2);
  ctx.fill();

  // Sharp vector ring accent
  ctx.strokeStyle = `${item.accentA}99`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.48, 95 + (item.index % 4) * 18, 0, Math.PI * 2);
  ctx.stroke();

  // Editorial diagonal bar
  ctx.save();
  ctx.translate(w * 0.5, h * 0.5);
  ctx.rotate(((item.index % 5) - 2) * 0.14);
  ctx.fillStyle = "rgba(249,252,244,0.08)";
  ctx.fillRect(-380, -32, 760, 64);
  ctx.restore();

  // Top metadata
  ctx.fillStyle = "#F9FCF4";
  ctx.font = "600 16px monospace";
  ctx.fillText(item.code, 34, 46);

  ctx.fillStyle = item.accentA;
  ctx.font = "700 14px sans-serif";
  ctx.fillText(item.category.toUpperCase(), 34, 72);

  // Oversized index number watermark
  ctx.fillStyle = "rgba(249,252,244,0.14)";
  ctx.font = "700 180px sans-serif";
  ctx.fillText(String(item.index).padStart(2, "0"), w - 230, h - 42);

  // Primary project title
  ctx.fillStyle = "#F9FCF4";
  ctx.font = "700 50px sans-serif";
  const words = item.client.split(" ");
  let line1 = "";
  let line2 = "";
  for (const word of words) {
    if ((line1 + " " + word).trim().length <= 14) {
      line1 = (line1 + " " + word).trim();
    } else {
      line2 = (line2 + " " + word).trim();
    }
  }
  ctx.fillText(line1, 34, h - (line2 ? 104 : 58));
  if (line2) {
    ctx.fillText(line2, 34, h - 50);
  }

  // Bottom bar pill
  ctx.fillStyle = item.accentA;
  ctx.fillRect(34, h - 26, 72, 4);

  const url = canvas.toDataURL("image/jpeg", 0.9);
  imageCache.set(item.id, url);
  return url;
}
