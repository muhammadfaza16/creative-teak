/**
 * Bespoke architectural joinery monogram + wordmark for Creative Teak.
 * Geometry references interlocking mortise-and-tenon teak joinery (C + T)
 * with a vermilion dowel key — zero generic leaf/house tropes.
 */
export default function BrandLogo({ size = 'md', showTagline = false, tagline = '' }) {
  const isLg = size === 'lg'

  return (
    <span className={`ct-logo ${isLg ? 'ct-logo--lg' : ''}`}>
      <svg
        className="ct-logo-mark"
        width={isLg ? 44 : 32}
        height={isLg ? 44 : 32}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Crisp warm paper backing inside hairline frame */}
        <rect x="0.75" y="0.75" width="34.5" height="34.5" fill="#FBF8F2" stroke="#1B1815" strokeWidth="1.5" />

        {/* Architectural C beam (left + top/bottom mortise arms) */}
        <path
          d="M6.5 7.5H19V11.8H11V24.2H19V28.5H6.5V7.5Z"
          fill="#1B1815"
        />

        {/* Interlocking T teak timber post + crossbar */}
        <path
          d="M16 14.2H29.5V18.4H24.9V28.5H20.6V18.4H16V14.2Z"
          fill="#1B1815"
        />

        {/* Vermilion joinery tenon key (signature vibrant mark) */}
        <rect x="21.5" y="7.5" width="8" height="4.3" fill="#F2542D" />

        {/* Subtle fluted vertical grain groove inside left beam */}
        <line x1="8.8" y1="10" x2="8.8" y2="26" stroke="#F5EFE4" strokeWidth="0.9" />
      </svg>

      <span className="ct-logo-text">
        <span className="ct-logo-name">
          <span className="ct-word-creative">Creative</span>
          <span className="ct-word-teak">Teak</span>
        </span>
        {showTagline && tagline && <span className="ct-logo-sub">{tagline}</span>}
      </span>
    </span>
  )
}
