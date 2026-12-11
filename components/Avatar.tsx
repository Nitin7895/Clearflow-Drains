const INK = "#15130f";

/** Flat SVG engineer portraits. Three different people. */
export default function Avatar({ variant, className = "" }: { variant: number; className?: string }) {
  const skin = ["#e6b48a", "#a86f49", "#f0cdac"][variant];
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Illustrated portrait" strokeLinejoin="round" strokeLinecap="round">
      <rect width="120" height="120" fill="#e8e0cb" />
      <path d="M0 120v-4c0-18 22-26 60-26s60 8 60 26v4Z" fill="#ffd400" stroke={INK} strokeWidth="3.4" />
      <path d="M26 118V98M94 118V98" stroke="#faf6ea" strokeWidth="8" />
      <path d="M60 90v28" stroke={INK} strokeWidth="3" />
      <rect x="49" y="74" width="22" height="20" fill={skin} stroke={INK} strokeWidth="3.4" />
      <ellipse cx="60" cy="52" rx="25" ry="29" fill={skin} stroke={INK} strokeWidth="3.4" />
      <circle cx="51" cy="52" r="2.6" fill={INK} />
      <circle cx="69" cy="52" r="2.6" fill={INK} />
      {variant === 0 && (
        <g>
          <path d="M33 44c-2-22 14-32 28-32s30 10 27 32c-8-4-14-10-14-10-10 6-30 6-41 10Z" fill="#ffd400" stroke={INK} strokeWidth="3.4" />
          <path d="M30 44h60" stroke={INK} strokeWidth="5" />
          <path d="M44 66c4 8 28 8 32 0-4 12-28 12-32 0Z" fill="#6b655a" stroke={INK} strokeWidth="2.4" />
          <path d="M50 64c6 3 14 3 20 0" fill="none" stroke={INK} strokeWidth="3.4" />
          <path d="M38 62c2 12 8 18 22 18s20-6 22-18c-4 6-10 8-22 8s-18-2-22-8Z" fill="#8a847a" fillOpacity=".55" />
        </g>
      )}
      {variant === 1 && (
        <g>
          <path d="M34 50c-4-26 12-36 26-36s30 10 26 36c-2-12-10-20-26-20S36 38 34 50Z" fill="#1d1712" stroke={INK} strokeWidth="3.4" />
          <circle cx="60" cy="14" r="9" fill="#1d1712" stroke={INK} strokeWidth="3.4" />
          <rect x="40" y="46" width="17" height="13" rx="4" fill="#faf6ea" fillOpacity=".5" stroke={INK} strokeWidth="2.6" />
          <rect x="63" y="46" width="17" height="13" rx="4" fill="#faf6ea" fillOpacity=".5" stroke={INK} strokeWidth="2.6" />
          <path d="M57 51h6" stroke={INK} strokeWidth="2.6" />
          <path d="M52 68c5 5 11 5 16 0" fill="none" stroke={INK} strokeWidth="3.2" />
        </g>
      )}
      {variant === 2 && (
        <g>
          <path d="M33 46c-2-24 12-34 27-34s29 10 27 34c-6-10-16-12-27-12s-21 2-27 12Z" fill="#2c2a26" stroke={INK} strokeWidth="3.4" />
          <rect x="31" y="40" width="58" height="12" rx="4" fill="#2c2a26" stroke={INK} strokeWidth="3.4" />
          <path d="M37 60c0 18 10 26 23 26s23-8 23-26c-4 8-12 12-23 12S41 68 37 60Z" fill="#7a5a3a" stroke={INK} strokeWidth="3" />
          <path d="M52 69c5 3 11 3 16 0" fill="none" stroke={INK} strokeWidth="3" />
          <circle cx="85" cy="62" r="3" fill="#ffd400" stroke={INK} strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}
