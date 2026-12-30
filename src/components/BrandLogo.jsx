/**
 * Bespoke rindurumah brand lockup:
 * Sculpted modern solid-teak lounge chair emblem (Botanical Pine frame + Warm Terracotta
 * cushion + sunlit honey highlight) paired with an expressive flowing brush-script wordmark
 * ("rindu" + "rumah") and a subtle organic swash flourish.
 */
export default function BrandLogo({
  size = 'md',
  variant = 'inline',
  showTagline = false,
  tagline = '',
}) {
  const isLg = size === 'lg'
  const isStacked = variant === 'stacked'
  const markW = isStacked ? 54 : isLg ? 38 : 30
  const markH = isStacked ? 44 : isLg ? 30 : 23

  return (
    <span
      className={`rr-logo ${isLg ? 'rr-logo--lg' : ''} ${
        isStacked ? 'rr-logo--stacked' : ''
      }`}
    >
      <span className="rr-chair-stage">
        <svg
          className="rr-logo-mark"
          width={markW}
          height={markH}
          viewBox="0 0 56 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Warm sunlit accent halo behind backrest */}
          <circle className="rr-mark-sun" cx="37" cy="11" r="4.5" fill="var(--rr-mark-sun, #E8A946)" opacity="0.92" />

          {/* Reclined sculpted bouclé backrest cushion (Warm Terracotta) */}
          <path
            d="M11.5 7.5C11.2 6.3 12.1 5.2 13.3 5.2H26.4C27.4 5.2 28.2 5.9 28.4 6.9L31.4 20.4H14.5L11.5 7.5Z"
            fill="var(--rr-mark-cushion, #C85A32)"
          />

          {/* Plump seat cushion */}
          <rect
            x="16.2"
            y="20.2"
            width="23.8"
            height="5.6"
            rx="2.6"
            fill="var(--rr-mark-cushion, #C85A32)"
          />

          {/* Solid teak sculpted frame: tapered back & front legs, under-rail, and angled armrest */}
          <path
            d="M10.5 18.8L22.2 15.2M14.2 17.8L11 39.5M19.2 25.8L21.8 39.5M35.2 25.8L37.4 39.5M38.8 18.5L44.5 16.5M39.5 18.3L36.8 25.8M13.2 26.8H39.8"
            stroke="var(--rr-mark-pine, #1E4D3B)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Subtle tapered horizon ground line */}
          <line
            x1="4"
            y1="40.5"
            x2="52"
            y2="40.5"
            stroke="var(--rr-mark-line, rgba(30, 77, 59, 0.32))"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
        <span className="rr-logo-horizon" aria-hidden="true" />
      </span>

      <span className="rr-logo-text">
        <span className="rr-logo-name">
          <span className="rr-word-rindu">rindu</span>
          <span className="rr-word-rumah">rumah</span>
        </span>

        {/* Delicate expressive brush swash under wordmark */}
        <svg
          className="rr-word-swash"
          viewBox="0 0 140 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M2 7.5C38 2.2 92 1.8 138 5.2"
            stroke="var(--rr-mark-sun, #E8A946)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>

        {showTagline && tagline && <span className="rr-logo-sub">{tagline}</span>}
      </span>
    </span>
  )
}
