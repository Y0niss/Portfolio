import { useId } from "react";

/** Y mark: a gradient Y inside a design-tool selection box. */
export default function Logo({ className = "h-9 w-9", title = "Younis" }: { className?: string; title?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label={title}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#0047FF" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#05070D" />
      <rect x="14" y="14" width="36" height="36" fill="none" stroke="#6D28D9" strokeWidth="1.6" />
      <g fill="#05070D" stroke="#6D28D9" strokeWidth="1.4">
        <rect x="11.5" y="11.5" width="5" height="5" />
        <rect x="47.5" y="11.5" width="5" height="5" />
        <rect x="11.5" y="47.5" width="5" height="5" />
        <rect x="47.5" y="47.5" width="5" height="5" />
      </g>
      <path d="M20.67 20H28.33L32 27.33L35.67 20H43.33L35.67 33.67V44.67H28.33V33.67Z" fill={`url(#${id}g)`} />
    </svg>
  );
}
