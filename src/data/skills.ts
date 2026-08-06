export interface Skill {
  name: string;
  icon: string;
  level: number;
  learning?: boolean;
}

export const skills: Record<string, Skill[]> = {
  languages: [
    { name: "Python", icon: "🐍", level: 88 },
    { name: "JavaScript", icon: "⚡", level: 82 },
    { name: "Java", icon: "☕", level: 75 },
    { name: "C++", icon: "⚙️", level: 72 },
  ],
  frontend: [
    { name: "React", icon: "⚛️", level: 85 },
    { name: "Tailwind CSS", icon: "💨", level: 88 },
    { name: "Vite", icon: "⚡", level: 80 },
    { name: "HTML5", icon: "🌐", level: 92 },
    { name: "CSS3", icon: "🎨", level: 88 },
  ],
  backend: [
    { name: "FastAPI", icon: "⚡", level: 85 },
    { name: "Node.js", icon: "🟢", level: 78 },
    { name: "Express", icon: "🚂", level: 75 },
    { name: "Firebase", icon: "🔥", level: 82 },
    { name: "Docker", icon: "🐳", level: 65 },
  ],
  databases: [
    { name: "MongoDB", icon: "🍃", level: 82 },
    { name: "PostgreSQL", icon: "🐘", level: 72 },
    { name: "Firestore", icon: "🔥", level: 80 },
  ],
  hardware: [
    { name: "Arduino", icon: "🔌", level: 75 },
    { name: "8086 Assembly", icon: "🧮", level: 68 },
    { name: "Microprocessors", icon: "💾", level: 70 },
  ],
  tools: [
    { name: "Git", icon: "🌿", level: 88 },
    { name: "GitHub", icon: "🐙", level: 90 },
    { name: "Postman", icon: "📮", level: 85 },
    { name: "VS Code", icon: "💻", level: 92 },
    { name: "Linux", icon: "🐧", level: 75 },
  ],
};

export const skillCategories = [
  { key: "languages", label: "Languages", emoji: "💻" },
  { key: "frontend", label: "Frontend", emoji: "🎨" },
  { key: "backend", label: "Backend & Cloud", emoji: "⚙️" },
  { key: "databases", label: "Data Stores", emoji: "🗄️" },
  { key: "hardware", label: "Hardware / Systems", emoji: "🔌" },
  { key: "tools", label: "Engineering Tools", emoji: "🛠️" },
];
