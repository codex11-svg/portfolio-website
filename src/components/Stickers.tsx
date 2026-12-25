export function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 90" className={className} fill="none">
      <path d="M50 82C20 60 6 40 6 24C6 11 16 2 29 2C38 2 46 7 50 15C54 7 62 2 71 2C84 2 94 11 94 24C94 40 80 60 50 82Z" fill="#c6313e" stroke="#f9fcf4" strokeWidth="4" strokeLinejoin="round"/>
      <circle cx="28" cy="22" r="5" fill="#fff" opacity=".5"/>
    </svg>
  );
}

export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <path d="M50 4L61 36L96 38L68 60L78 94L50 74L22 94L32 60L4 38L39 36L50 4Z" fill="#F596A8" stroke="#f9fcf4" strokeWidth="4" strokeLinejoin="round"/>
    </svg>
  );
}

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <path d="M50 2C54 30 62 44 98 50C62 56 54 70 50 98C46 70 38 56 2 50C38 44 46 30 50 2Z" fill="#f9fcf4" stroke="#141838" strokeWidth="4" strokeLinejoin="round"/>
    </svg>
  );
}

export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 40" className={className} fill="none">
      <path d="M4 20C24 4 44 36 64 20C84 4 104 36 124 20C144 4 164 36 184 20" stroke="#F596A8" strokeWidth="6" strokeLinecap="round"/>
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none">
      <path d="M4 10C40 60 70 66 108 58" stroke="#f9fcf4" strokeWidth="6" strokeLinecap="round"/>
      <path d="M92 44L110 58L94 72" stroke="#f9fcf4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function Cloud({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 80" className={className} fill="none">
      <path d="M35 66C18 66 6 54 6 40C6 27 16 17 29 15C34 6 44 1 56 1C70 1 82 8 87 19C102 20 113 30 113 43C113 56 102 66 88 66H35Z" fill="#f9fcf4" stroke="#141838" strokeWidth="4" strokeLinejoin="round"/>
      <circle cx="48" cy="36" r="4" fill="#141838"/>
      <circle cx="66" cy="36" r="4" fill="#141838"/>
      <path d="M50 48C56 53 64 53 70 48" stroke="#141838" strokeWidth="3.5" strokeLinecap="round"/>
    </svg>
  );
}

export function Asterisk({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <path d="M50 6V94M10 28L90 72M90 28L10 72" stroke="#F596A8" strokeWidth="9" strokeLinecap="round"/>
    </svg>
  );
}

export function Smiley({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <circle cx="50" cy="50" r="44" fill="#F596A8" stroke="#f9fcf4" strokeWidth="4"/>
      <circle cx="36" cy="40" r="5" fill="#141838"/>
      <circle cx="64" cy="40" r="5" fill="#141838"/>
      <path d="M32 60C40 70 60 70 68 60" stroke="#141838" strokeWidth="4.5" strokeLinecap="round"/>
    </svg>
  );
}
