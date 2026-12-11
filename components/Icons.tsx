import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const PhoneIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 4h3.5l1.6 4.2-2.2 1.4a11 11 0 0 0 6.5 6.5l1.4-2.2L20 15.5V19a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);
export const ArrowIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const CheckIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
export const StarIcon = (p: P) => (
  <svg {...base} fill="currentColor" stroke="none" {...p}>
    <path d="m12 2.8 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.6 6.4 19.8l1.3-6.2L3 9.3l6.3-.7L12 2.8Z" />
  </svg>
);
export const ShieldIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3 5 6v5.5c0 4.4 2.8 7.7 7 9.5 4.2-1.8 7-5.1 7-9.5V6l-7-3Z" />
    <path d="m9 12 2.2 2.2L15.5 10" />
  </svg>
);
export const ClockIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const PinIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.800 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const PlusIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/* Service icons */
export const ServiceIcon = ({ name, ...p }: { name: string } & P) => {
  switch (name) {
    case "unblock":
      return (
        <svg {...base} {...p}>
          <path d="M4 7h16v4a8 8 0 0 1-16 0V7Z" />
          <path d="M12 19v2M8 4v3M12 3v4M16 4v3" />
        </svg>
      );
    case "jet":
      return (
        <svg {...base} {...p}>
          <path d="M3 12h9" />
          <path d="M12 8l4 4-4 4" />
          <path d="M18 7l2-2M19 12h3M18 17l2 2" />
        </svg>
      );
    case "cctv":
      return (
        <svg {...base} {...p}>
          <rect x="3" y="6" width="13" height="9" rx="2" />
          <path d="m16 9 5-2.500v8.500L16 12.500" />
          <path d="M7 20h5M9.500 15v5" />
        </svg>
      );
    case "repair":
      return (
        <svg {...base} {...p}>
          <path d="M14.500 6.500a4 4 0 0 0 4.800 4.800l-9.300 9.300a2.100 2.100 0 0 1-3-3l9.300-9.300a4 4 0 0 0-1.800-1.800Z" />
          <path d="M14 3.500a4 4 0 0 1 6.500 4.500" />
        </svg>
      );
    case "lining":
      return (
        <svg {...base} {...p}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5.500" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    default:
      return (
        <svg {...base} {...p}>
          <path d="M6 18V11a6 6 0 0 1 12 0v7" />
          <path d="M4 18h16M12 3V2M4.500 6.500 3.800 5.800M19.500 6.500l.7-.7" />
        </svg>
      );
  }
};

export const Logo = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <rect x="1" y="1" width="34" height="34" rx="10" fill="#0a1428" stroke="#19e3ff" strokeOpacity=".5" />
    <path d="M7 24h8a4 4 0 0 0 4-4v-4a4 4 0 0 1 4-4h6" stroke="#19e3ff" strokeWidth="3" strokeLinecap="round" />
    <circle cx="29" cy="12" r="2.600" fill="#19e3ff" />
  </svg>
);
