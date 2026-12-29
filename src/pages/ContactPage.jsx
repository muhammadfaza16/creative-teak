import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Instagram, MapPin, MessageCircle } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { CONTACT_PAGE_COPY } from '../data/pagesData'

export default function ContactPage({ lang, t }) {
  const { studio } = useStore()
  const copy = CONTACT_PAGE_COPY[lang]
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <main className="subpage-main">
      {/* Warm Visual 2-Column Hero */}
      <section className="page-header-band">
        <div className="page-wrap">
          <div className="visual-hero-split">
            <div>
              <span className="section-kicker">{copy.kicker}</span>
              <h1 className="page-title-serif">{copy.title}</h1>
              <p className="page-subtitle">{copy.subtitle}</p>
              <div style={{ marginTop: '24px' }}>
                <a
                  href={buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle size={15} />
                  <span>{lang === 'id' ? 'Chat langsung di WhatsApp' : 'Chat on WhatsApp'}</span>
                </a>
              </div>
            </div>

            <div className="visual-hero-photo">
              <SmartImage src="/images/dining-set.jpg" alt="rindurumah Jepara solid teak studio" priority />
              <div className="hero-photo-caption">
                <span>JEPARA WORKSHOP · JAKARTA BY APPOINTMENT</span>
                <span>{studio.instagram}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Channels — Crisp Warm Paper Cards */}
      <section className="editorial-section editorial-section--tinted">
        <div className="page-wrap">
          <div className="visual-cards-3">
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
              const Icon =
                ch.type === 'wa' ? MessageCircle : ch.type === 'ig' ? Instagram : MapPin

              return (
                <article key={ch.label} className="polished-surface-card">
                  <div className="polished-card-icon">
                    <Icon size={17} />
                  </div>
                  <span className="section-kicker" style={{ marginBottom: 0 }}>
                    {ch.label}
                  </span>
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

      {/* How Ordering Works — Cursive Numerals Matching Homepage */}
      <section className="editorial-section">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">{copy.howToKicker}</span>
              <h2 className="section-title-display">{copy.howToTitle}</h2>
            </div>
          </div>

          <div className="craft-princ-grid craft-princ-grid--4">
            {copy.howToSteps.map((step, i) => (
              <div key={step.title} className="craft-princ-item">
                <span className="craft-princ-num" aria-hidden="true">
                  {i + 1}.
                </span>
                <div className="craft-princ-copy">
                  <h3 className="craft-princ-title">{step.title}</h3>
                  <p className="craft-princ-body">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="editorial-section editorial-section--tinted">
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
