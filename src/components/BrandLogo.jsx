/**
 * Bespoke architectural joinery monogram + wordmark for Creative Teak.
 * Interlocking mortise-and-tenon (C + T) with a terracotta dowel key.
 */
export default function BrandLogo({ size = 'md', showTagline = false, tagline = '' }) {
  const isLg = size === 'lg'

  return (
    <span className={`ct-logo ${isLg ? 'ct-logo--lg' : ''}`}>
      <svg
        className="ct-logo-mark"
        width={isLg ? 40 : 30}
        height={isLg ? 40 : 30}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="6"
          fill="#FAF8F4"
          stroke="#1D1916"
          strokeWidth="1.4"
        />
        <path d="M7 8H19V12H11.2V24H19V28H7V8Z" fill="#1D1916" />
        <path d="M16 14.4H29V18.4H24.6V28H20.4V18.4H16V14.4Z" fill="#1D1916" />
        <rect x="21.4" y="8" width="7.6" height="4" rx="1" fill="#C84B2A" />
        <line x1="9.1" y1="10.2" x2="9.1" y2="25.8" stroke="#F4F0E8" strokeWidth="0.9" />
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
