// Small inline SVG icon set — no icon library needed.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const MenuIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);

export const CloseIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
);

export const ChevronDownIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M6 9l6 6 6-6" /></svg>
);

export const ArrowRightIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export const HeartIcon = (p: IconProps) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12 20.5s-7.5-4.6-9.4-9.3C1.3 8 3.2 4.5 6.6 4.5c2 0 3.5 1.1 5.4 3.2 1.9-2.1 3.4-3.2 5.4-3.2 3.4 0 5.3 3.5 4 6.7-1.9 4.7-9.4 9.3-9.4 9.3z" />
  </svg>
);

export const ShieldIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>
);

// --- Icons from the Figma design (1.65 stroke) ---
const thin = { ...base, strokeWidth: 1.65 };

export const SproutIcon = (p: IconProps) => (
  <svg {...thin} {...p}><path d="M12 22v-9M12 15C5 15 3 11 3 6c5 0 9 2 9 7m0 1c0-7 4-11 9-11 0 6-3 10-9 10" /></svg>
);
export const LeafIcon = (p: IconProps) => (
  <svg {...thin} {...p}><path d="M20 4c-7 0-14 3-14 10a5 5 0 0 0 5 5c7 0 10-7 9-15ZM3 21c3-4 6-7 11-10" /></svg>
);
export const PeopleIcon = (p: IconProps) => (
  <svg {...thin} {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8" /></svg>
);
export const PinIcon = (p: IconProps) => (
  <svg {...thin} {...p}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
);
export const SunIcon = (p: IconProps) => (
  <svg {...thin} {...p}><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2m12-5a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z" /></svg>
);
export const HeartLineIcon = (p: IconProps) => (
  <svg {...thin} {...p}><path d="M12 21 3.5 12.5a5 5 0 0 1 7-7L12 7l1.5-1.5a5 5 0 0 1 7 7L12 21Z" /></svg>
);
export const ArrowUpRightIcon = (p: IconProps) => (
  <svg {...thin} {...p}><path d="M6 18 18 6M8 6h10v10" /></svg>
);
export const ArrowDownIcon = (p: IconProps) => (
  <svg {...thin} {...p}><path d="M12 4v15m-6-6 6 6 6-6" /></svg>
);
export const SearchIcon = (p: IconProps) => (
  <svg {...thin} {...p}><path d="m21 21-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></svg>
);
export const DownloadIcon = (p: IconProps) => (
  <svg {...thin} {...p}><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></svg>
);
export const FileIcon = (p: IconProps) => (
  <svg {...thin} {...p}><path d="M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6m-6 4h6" /></svg>
);

export const BanknoteIcon =(p: IconProps) => (
  <svg {...base} {...p}><rect x="2.5" y="6" width="19" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 9.5v5M18 9.5v5" /></svg>
);

export const MessageIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M4 5h16v11H9l-5 4V5z" /><path d="M8 9.5h8M8 12.5h5" /></svg>
);

export const ChartIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M4 20V4M4 20h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></svg>
);

export const LockIcon = (p: IconProps) => (
  <svg {...base} {...p}><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V7.5a4 4 0 018 0v3" /></svg>
);

export const DocumentIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M6 3h8l4 4v14H6V3z" /><path d="M14 3v4h4M9 12h6M9 15.5h6" /></svg>
);

export const UsersIcon = (p: IconProps) => (
  <svg {...base} {...p}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /><path d="M16 4.6a3.5 3.5 0 010 6.8M18.5 14.4c1.8.8 3 2.8 3 5.6" /></svg>
);

export const CheckIcon =(p: IconProps) => (
  <svg {...base} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

export const QuoteIcon = (p: IconProps) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M9.5 6C6.5 7.2 4.5 10 4.5 13.4V18h6v-6h-3c0-2 1.2-3.7 3-4.5L9.5 6zm10 0c-3 1.2-5 4-5 7.4V18h6v-6h-3c0-2 1.2-3.7 3-4.5L19.5 6z" />
  </svg>
);

export const MailIcon =(p: IconProps) => (
  <svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
);

export const PhoneIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg>
);

export const MapPinIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
);

// Brand icons use fill rather than stroke.
const brand = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true };

export const FacebookIcon = (p: IconProps) => (
  <svg {...brand} {...p}><path d="M13.5 21v-7.5h2.5l.4-3H13.5V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4A21 21 0 0014.3 4C12 4 10.5 5.4 10.5 8v2.5H8v3h2.5V21h3z" /></svg>
);

export const LinkedinIcon = (p: IconProps) => (
  <svg {...brand} {...p}><path d="M6.9 8.8H3.8V20h3.1V8.8zM5.3 3.9a1.8 1.8 0 100 3.6 1.8 1.8 0 000-3.6zM20.2 13.6c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.8-2.8 1.5V8.8h-3V20h3.1v-5.9c0-1.5.6-2.6 2-2.6s1.8 1.1 1.8 2.7V20h3.1v-6.4z" /></svg>
);

export const InstagramIcon = (p: IconProps) => (
  <svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
);
