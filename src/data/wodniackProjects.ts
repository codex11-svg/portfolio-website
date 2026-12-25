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
  isReal: boolean;
}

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

export function makeCode(idx: number, total: number): string {
  const prefix = CODE_PREFIXES[idx % CODE_PREFIXES.length];
  const num = String(idx + 1).padStart(2, "0");
  return `#${prefix}-${num}/${String(total).padStart(2, "0")}`;
}

// Verified real work from Nihal Mujawar (@codex11-svg)
export const wodniackProjects: WorkItem[] = realProjects.map((p, i) => {
  const pal = REAL_PALETTES[i % REAL_PALETTES.length];
  const isOmni = p.id === "omnishelf";
  return {
    id: p.id,
    index: i + 1,
    client: p.title,
    code: makeCode(i, realProjects.length),
    category: p.eyebrow || p.category,
    year: p.year,
    description: isOmni
      ? "Multi-portal Next.js SaaS featuring Firebase identity & RBAC, store onboarding, clearance marketplace, consumer cart, barcode scanner with label OCR parsing, PostgreSQL data layer, Supabase Storage uploads, and admin alerts."
      : p.longDescription || p.description,
    tags: isOmni
      ? ["Next.js", "PostgreSQL", "Firebase", "OCR", "Supabase"]
      : p.tags,
    accentA: pal.accentA,
    accentB: pal.accentB,
    bg: pal.bg,
    live: p.live,
    github: p.github,
    isReal: true,
  };
});

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  pushed_at: string;
  fork: boolean;
}

/**
 * Merges live public repos from github.com/codex11-svg with our verified base list
 * without duplicating repos already showcased.
 */
export function mergeGitHubRepos(repos: GitHubRepoSummary[]): WorkItem[] {
  const seen = new Set<string>();
  for (const item of wodniackProjects) {
    seen.add(item.client.toLowerCase().replace(/[^a-z0-9]/g, ""));
    if (item.github) {
      const slug = item.github.split("/").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (slug && slug !== "codex11svg") seen.add(slug);
    }
  }

  const extras: WorkItem[] = [];
  for (const repo of repos) {
    if (repo.fork) continue;
    const norm = repo.name.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (seen.has(norm)) continue;
    seen.add(norm);

    const idx = wodniackProjects.length + extras.length;
    const pal = REAL_PALETTES[idx % REAL_PALETTES.length];
    extras.push({
      id: `gh-${repo.id}`,
      index: idx + 1,
      client: repo.name.replace(/[-_]+/g, " "),
      code: "",
      category: repo.language || "GitHub Repo",
      year: repo.pushed_at ? repo.pushed_at.slice(0, 4) : "2026",
      description:
        repo.description || `Public repository by @codex11-svg built with ${repo.language || "open-source tools"}.`,
      tags: [repo.language || "Code", "GitHub"],
      accentA: pal.accentA,
      accentB: pal.accentB,
      bg: pal.bg,
      live: repo.homepage || undefined,
      github: repo.html_url,
      isReal: true,
    });
  }

  const all = [...wodniackProjects, ...extras];
  return all.map((item, i) => ({
    ...item,
    index: i + 1,
    code: makeCode(i, all.length),
  }));
}

const imageCache = new Map<string, string>();

/**
 * Generates a crisp, minimalist, CORS-safe 4:3 poster card for WebGL preview.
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

  // Clean midnight gradient
  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, item.bg);
  baseGrad.addColorStop(1, "#0E1226");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle ambient glow
  const glow = ctx.createRadialGradient(w * 0.72, h * 0.3, 10, w * 0.72, h * 0.3, 260);
  glow.addColorStop(0, `${item.accentA}55`);
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Subtle crisp grid lines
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

  // Minimal geometric accent ring
  ctx.strokeStyle = `${item.accentA}66`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(w * 0.72, h * 0.36, 92, 0, Math.PI * 2);
  ctx.stroke();

  // Top code & category
  ctx.fillStyle = "rgba(249,252,244,0.75)";
  ctx.font = "600 15px monospace";
  ctx.fillText(item.code, 36, 48);

  ctx.fillStyle = item.accentA;
  ctx.font = "700 13px sans-serif";
  ctx.fillText(item.category.toUpperCase(), 36, 74);

  // Subtle oversized index
  ctx.fillStyle = "rgba(249,252,244,0.09)";
  ctx.font = "700 160px sans-serif";
  ctx.fillText(String(item.index).padStart(2, "0"), w - 210, h - 46);

  // Clean project title
  ctx.fillStyle = "#F9FCF4";
  ctx.font = "700 44px sans-serif";
  const words = item.client.split(" ");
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
  if (line2) {
    ctx.fillText(line2, 36, h - 54);
  }

  // Bottom accent rule
  ctx.fillStyle = item.accentA;
  ctx.fillRect(36, h - 30, 56, 4);

  const url = canvas.toDataURL("image/jpeg", 0.92);
  imageCache.set(item.id, url);
  return url;
}
