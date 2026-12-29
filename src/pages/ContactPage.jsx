import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { CONTACT_PAGE_COPY } from '../data/pagesData'

export default function ContactPage({ lang, t }) {
  const { studio } = useStore()
  const copy = CONTACT_PAGE_COPY[lang]
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <main className="subpage-main">
      <section className="page-header-band">
        <div className="page-wrap">
          <span className="section-kicker">{copy.kicker}</span>
          <h1 className="page-title-serif">{copy.title}</h1>
          <p className="page-subtitle">{copy.subtitle}</p>
        </div>
      </section>

      {/* Direct Channels */}
      <section className="editorial-section">
        <div className="page-wrap">
          <div className="three-col-grid">
            {copy.channels.map((ch) => {
              const displayValue =
                ch.type === 'ig'
                  ? studio.instagram || ch.value
                  : ch.type === 'location'
                  ? studio.location || ch.value
                  : ch.value
              const href =
                ch.type === 'wa'
                  ? buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)
                  : ch.type === 'ig'
                  ? `https://instagram.com/${String(studio.instagram || 'rindurumah.id').replace(/^@/, '')}`
                  : null

              return (
                <article key={ch.label} className="contact-channel-card">
                  <span className="section-kicker">{ch.label}</span>
                  <h2 className="contact-channel-value">{displayValue}</h2>
                  <p className="minimal-step-body">{ch.note}</p>
                  {href && ch.action && (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="craft-text-link"
                    >
                      <span>{ch.action}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* How Ordering Works */}
      <section className="editorial-section editorial-section--tinted">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">{copy.howToKicker}</span>
              <h2 className="section-title-display">{copy.howToTitle}</h2>
            </div>
          </div>

          <div className="four-col-grid">
            {copy.howToSteps.map((step) => (
              <div key={step.title} className="minimal-step-card">
                <h3 className="minimal-step-title">{step.title}</h3>
                <p className="minimal-step-body">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="editorial-section">
        <div className="page-wrap">
          <div className="faq-split">
            <div>
              <span className="section-kicker">{copy.faqKicker}</span>
              <h2 className="section-title-display">{copy.faqTitle}</h2>
            </div>

            <div className="faq-list">
              {copy.faqs.map((item, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={16} className="faq-chevron" />
                    </button>
                    {isOpen && <p className="faq-answer">{item.a}</p>}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
