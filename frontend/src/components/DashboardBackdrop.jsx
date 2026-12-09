// Decorative background for the task page.
// It uses the theme colours (var(--brand) etc.), so it changes automatically
// between light and dark mode. Kept faint so tasks stay easy to read.
export default function DashboardBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMin slice" /* anchor to the top, crop the rest */
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    >
      <defs>
        <radialGradient id="db-glow-a">
          <stop offset="0" style={{ stopColor: 'var(--brand)', stopOpacity: 0.28 }} />
          <stop offset="1" style={{ stopColor: 'var(--brand)', stopOpacity: 0 }} />
        </radialGradient>
        <radialGradient id="db-glow-b">
          <stop offset="0" style={{ stopColor: 'var(--low)', stopOpacity: 0.16 }} />
          <stop offset="1" style={{ stopColor: 'var(--low)', stopOpacity: 0 }} />
        </radialGradient>
        <pattern id="db-dots" width="30" height="30" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" style={{ fill: 'var(--muted)' }} />
        </pattern>
        {/* Dots fade out towards the bottom of the screen */}
        <linearGradient id="db-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.75" stopColor="#000" />
        </linearGradient>
        <mask id="db-mask">
          <rect width="1440" height="900" fill="url(#db-fade)" />
        </mask>
      </defs>

      <circle cx="1220" cy="60" r="560" fill="url(#db-glow-a)" />
      <circle cx="90" cy="560" r="460" fill="url(#db-glow-b)" />
      <rect width="1440" height="900" fill="url(#db-dots)" opacity="0.3" mask="url(#db-mask)" />

      {/* Thin rings behind the top-right corner */}
      <g fill="none" style={{ stroke: 'var(--brand)' }} strokeWidth="1.5">
        <circle cx="1260" cy="130" r="210" opacity="0.2" />
        <circle cx="1260" cy="130" r="320" opacity="0.13" />
        <circle cx="1260" cy="130" r="440" opacity="0.08" />
      </g>
    </svg>
  );
}