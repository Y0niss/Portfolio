/** Y mark inside a design-tool selection box. Colours follow the palette in lib/scene.js. */
export default function Logo() {
  return (
    <svg viewBox="8 8 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="g" x2="0" y2="1">
          <stop stopColor="#a9c0ff" />
          <stop offset="1" stopColor="#3f71ff" />
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="36" height="36" fill="none" stroke="#cfe3ff" strokeWidth="1.6" />
      <path d="M11.5 11.5h5v5h-5zM47.5 11.5h5v5h-5zM11.5 47.5h5v5h-5zM47.5 47.5h5v5h-5z" fill="#000" stroke="#cfe3ff" strokeWidth="1.4" />
      <path d="M20.67 20H28.33L32 27.33L35.67 20H43.33L35.67 33.67V44.67H28.33V33.67Z" fill="url(#g)" />
    </svg>
  );
}
