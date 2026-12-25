import { personal } from "../data/personal";

const footerLinks = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Latest", href: "#experience" },
  { label: "Stack", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#151A30] border-t border-[#6F7BA9]/25 px-4 sm:px-8 pt-16 sm:pt-20 pb-10">
      <div className="max-w-[1440px] mx-auto">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#6F7BA9] mb-6">
          Explore More
        </p>

        <nav className="flex flex-wrap items-baseline gap-x-8 gap-y-3 mb-16">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="wordmark-display text-4xl sm:text-6xl md:text-7xl text-[#F9FCF4] hover:text-[#FF9BB4] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#6F7BA9]/25 text-xs sm:text-sm text-[#6F7BA9]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-semibold text-[#F9FCF4]">
              © {personal.name} 2026
            </span>
            <span>All Rights Reserved</span>
          </div>
          <div className="font-mono text-xs">
            Built with React, Tailwind &amp; Framer Motion · {personal.shortLocation}
          </div>
        </div>
      </div>
    </footer>
  );
}
