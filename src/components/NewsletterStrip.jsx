import { useState } from 'react'
import { Check } from 'lucide-react'
import { NEWSLETTER_COPY } from '../data/pagesData'

export default function NewsletterStrip({ lang, variant = 'split', onNotify }) {
  const [contact, setContact] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const copy = NEWSLETTER_COPY[lang]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!contact.trim()) return
    setSubmitted(true)
    setContact('')
    if (onNotify) onNotify(copy.thanks)
  }

  return (
    <section
      className={`nn-newsletter nn-newsletter--${variant}`}
      aria-label={copy.titleStart}
    >
      <div className="page-wrap nn-newsletter-inner">
        <div className="nn-newsletter-copy">
          <h2 className="nn-section-heading nn-newsletter-heading">
            {copy.titleStart}
            <span className="nn-script-accent">{copy.titleScript}</span>
          </h2>
          <p className="nn-newsletter-sub">{copy.subtitle}</p>
        </div>

        {submitted ? (
          <div className="nn-newsletter-thanks" role="status">
            <Check size={16} />
            <span>{copy.thanks}</span>
          </div>
        ) : (
          <form className="nn-newsletter-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder={copy.placeholder}
              aria-label={copy.placeholder}
              required
              className="nn-newsletter-input"
            />
            <button type="submit" className="nn-btn-solid nn-newsletter-btn">
              {copy.cta}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
