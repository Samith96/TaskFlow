// Decorative background for the login/register brand panel.
// It is an inline SVG (no image file needed), so it stays sharp at any screen size.
// Sits behind the panel content: the parent needs "isolate" and this uses -z-10.
export default function LoginBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 1000"
      preserveAspectRatio="xMidYMid slice" /* fill the panel and crop the edges, never stretch */
      className="absolute inset-0 -z-10 h-full w-full"
    >
      <defs>
        {/* Base colour: deep indigo fading to a darker navy-purple */}
        <linearGradient id="lb-base" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#3b30b0" />
          <stop offset="1" stopColor="#17134a" />
        </linearGradient>
        {/* Soft glows (a colour that fades to transparent) */}
        <radialGradient id="lb-glow-a">
          <stop offset="0" stopColor="#8b85ff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#8b85ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lb-glow-b">
          <stop offset="0" stopColor="#4fa3ff" stopOpacity="0.4" />
          <stop offset="1" stopColor="#4fa3ff" stopOpacity="0" />
        </radialGradient>
        {/* Repeating dot grid */}
        <pattern id="lb-dots" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill="#ffffff" />
        </pattern>
        {/* Mask: dots are visible at the top and fade out towards the bottom */}
        <linearGradient id="lb-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.65" stopColor="#000" />
        </linearGradient>
        <mask id="lb-mask">
          <rect width="800" height="1000" fill="url(#lb-fade)" />
        </mask>
      </defs>

      <rect width="800" height="1000" fill="url(#lb-base)" />
      <circle cx="700" cy="140" r="400" fill="url(#lb-glow-a)" />
      <circle cx="80" cy="920" r="440" fill="url(#lb-glow-b)" />
      <rect width="800" height="1000" fill="url(#lb-dots)" opacity="0.18" mask="url(#lb-mask)" />

      {/* Concentric rings in the lower right */}
      <g fill="none" stroke="#ffffff" strokeWidth="1.5">
        <circle cx="660" cy="830" r="130" opacity="0.14" />
        <circle cx="660" cy="830" r="220" opacity="0.1" />
        <circle cx="660" cy="830" r="310" opacity="0.07" />
        <circle cx="660" cy="830" r="400" opacity="0.05" />
      </g>

      {/* A few tilted rounded squares for depth */}
      <g fill="#ffffff">
        <rect x="560" y="260" width="110" height="110" rx="28" transform="rotate(18 615 315)" opacity="0.06" />
        <rect x="70" y="560" width="80" height="80" rx="22" transform="rotate(-14 110 600)" opacity="0.07" />
        <rect x="330" y="120" width="56" height="56" rx="16" transform="rotate(24 358 148)" opacity="0.08" />
      </g>
    </svg>
  );
}