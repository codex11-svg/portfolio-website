export interface Skill {
  name: string;
  level: number;
}

export const skills: Record<string, Skill[]> = {
  languages: [
    { name: "TypeScript", level: 88 },
    { name: "Python", level: 88 },
    { name: "JavaScript", level: 86 },
    { name: "Java", level: 75 },
    { name: "C++", level: 72 },
  ],
  frontend: [
    { name: "Next.js", level: 88 },
    { name: "React", level: 88 },
    { name: "Tailwind CSS", level: 92 },
    { name: "Framer Motion", level: 82 },
    { name: "Shadcn / Radix UI", level: 84 },
    { name: "Lenis Smooth Scroll", level: 78 },
  ],
  backend: [
    { name: "FastAPI", level: 85 },
    { name: "Node.js", level: 78 },
    { name: "Express", level: 75 },
    { name: "Firebase", level: 84 },
    { name: "Docker", level: 65 },
  ],
  databases: [
    { name: "Firestore", level: 84 },
    { name: "MongoDB", level: 82 },
    { name: "PostgreSQL", level: 72 },
  ],
  hardware: [
    { name: "Arduino", level: 75 },
    { name: "8086 Assembly", level: 68 },
    { name: "Microprocessors", level: 70 },
  ],
  tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "Vercel", level: 88 },
    { name: "Postman", level: 85 },
    { name: "VS Code", level: 94 },
    { name: "Linux", level: 76 },
  ],
};

export const skillCategories = [
  { key: "languages", label: "Languages", color: "#FF9BB4" },
  { key: "frontend", label: "Frontend & Motion", color: "#FFE07D" },
  { key: "backend", label: "Backend & Cloud", color: "#8BE0B0" },
  { key: "databases", label: "Data Stores", color: "#C5D1FF" },
  { key: "hardware", label: "Hardware / Systems", color: "#FF9BB4" },
  { key: "tools", label: "Shipping Tools", color: "#FFE07D" },
];
