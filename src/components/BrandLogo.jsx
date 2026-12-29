/**
 * Original visual brand mark for rindurumah.
 * Warm Indonesian heritage spirit: tropical pitched roofline + arched welcoming doorway
 * in Deep Heritage Pine (#1E342A) with a sunlit honey-teak glow (#C88E3C),
 * paired with a soft organic lowercase serif wordmark (Fraunces).
 */
export default function BrandLogo({
  size = 'md',
  variant = 'inline',
  showTagline = false,
  tagline = '',
}) {
  const isLg = size === 'lg'
  const isStacked = variant === 'stacked'
  const markSize = isStacked ? 36 : isLg ? 32 : 28

  return (
    <span
      className={`rr-logo ${isLg ? 'rr-logo--lg' : ''} ${
        isStacked ? 'rr-logo--stacked' : ''
      }`}
    >
      <svg
        className="rr-logo-mark"
        width={markSize}
        height={markSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Pitched Indonesian tropical roofline */}
        <path
          d="M4.5 17.5L18 7L31.5 17.5"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Open house walls grounded on a soft horizon baseline */}
        <path
          d="M9 14.5V27H27V14.5"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Welcoming arched doorway ("pulang ke rumah") */}
        <path
          d="M14.5 27V21.4C14.5 19.522 16.067 18 18 18C19.933 18 21.5 19.522 21.5 21.4V27"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        {/* Warm sunlit honey-teak gable light */}
        <circle cx="18" cy="13" r="1.75" fill="#C88E3C" />
        {/* Gentle extended floor line */}
        <path
          d="M6.5 27H29.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>

      {isStacked && <span className="rr-logo-arc" aria-hidden="true" />}

      <span className="rr-logo-text">
        <span className="rr-logo-name">
          <span className="rr-word-rindu">rindu</span>
          <span className="rr-word-rumah">rumah</span>
        </span>
        {showTagline && tagline && <span className="rr-logo-sub">{tagline}</span>}
      </span>
    </span>
  )
}
