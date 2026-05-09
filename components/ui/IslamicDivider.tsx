/**
 * IslamicDivider — Reusable SVG geometric divider
 * Tiled 8-pointed Islamic star motif in --color-gold-700 at 40% opacity
 * Place between every major page section
 */
export default function IslamicDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        width:    "100%",
        overflow: "hidden",
        lineHeight: 0,
        padding:  "var(--space-4) 0",
        display:  "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-4)",
      }}
    >
      {/* Left rule */}
      <div
        style={{
          flex:        1,
          height:      "1px",
          background:  `linear-gradient(to right, transparent, var(--color-gold-700))`,
          opacity:     0.4,
          maxWidth:    "200px",
        }}
      />

      {/* Central 8-pointed star — Islamic geometric motif */}
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.5, flexShrink: 0 }}
      >
        <g fill="var(--color-gold-700)">
          {/* Outer 8-pointed star */}
          <path d="M24 2L26.9 14.1L38.5 8.2L32.6 19.8L44.7 22.7L32.6 25.6L38.5 37.2L26.9 31.3L24 43.4L21.1 31.3L9.5 37.2L15.4 25.6L3.3 22.7L15.4 19.8L9.5 8.2L21.1 14.1Z" />
          {/* Inner square rotated 45° */}
          <rect
            x="18"
            y="18"
            width="12"
            height="12"
            transform="rotate(45 24 24)"
            fill="var(--color-bg-base)"
          />
          {/* Center dot */}
          <circle cx="24" cy="24" r="3" fill="var(--color-gold-500)" opacity="0.8" />
        </g>
      </svg>

      {/* Small flanking diamonds */}
      <svg width="8" height="8" viewBox="0 0 8 8" fill="none" style={{ opacity: 0.35, flexShrink: 0 }}>
        <rect x="4" y="0.5" width="5" height="5" transform="rotate(45 4 4)" fill="var(--color-gold-700)" />
      </svg>

      {/* Right rule */}
      <div
        style={{
          flex:       1,
          height:     "1px",
          background: `linear-gradient(to left, transparent, var(--color-gold-700))`,
          opacity:    0.4,
          maxWidth:   "200px",
        }}
      />
    </div>
  );
}
