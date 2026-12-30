import { ArrowRight, ArrowUpRight, Camera, PackageCheck, ShieldCheck, Trees } from 'lucide-react'
import NewsletterStrip from '../components/NewsletterStrip'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { SERVICE_PROMISE_COPY } from '../data/pagesData'
import { Link } from '../utils/router'

const PILLAR_ICONS = [Camera, Trees, PackageCheck, ShieldCheck]

export default function ServicePromisePage({ lang, t, onNotify }) {
  const { studio } = useStore()
  const copy = SERVICE_PROMISE_COPY[lang]

  return (
    <main className="subpage-main">
      <section className="nn-collection-banner">
        <div className="page-wrap">
          <span className="nn-eyebrow">{copy.kicker}</span>
          <h1 className="nn-collection-title">
            {copy.titleStart}
            <span className="nn-script-accent">{copy.titleScript}</span>
          </h1>
          <p className="nn-collection-desc">{copy.subtitle}</p>
        </div>
      </section>

      {/* 4 Workshop Promise Pillars */}
      <section className="nn-promise-section">
        <div className="page-wrap">
          <div className="nn-promise-grid">
            {copy.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] || ShieldCheck
              return (
                <article key={pillar.num} className="nn-promise-card">
                  <div className="nn-promise-card-top">
                    <span className="nn-promise-icon">
                      <Icon size={18} strokeWidth={1.7} />
                    </span>
                    <span className="nn-eyebrow">{pillar.badge}</span>
                  </div>
                  <h2 className="nn-promise-title">{pillar.title}</h2>
                  <p className="nn-promise-body">{pillar.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Jepara-to-Home Timeline */}
      <section className="nn-promise-timeline">
        <div className="page-wrap">
          <div className="nn-heading-stack" style={{ marginBottom: '32px' }}>
            <span className="nn-eyebrow">{copy.timelineKicker}</span>
            <h2 className="nn-section-heading">{copy.timelineTitle}</h2>
          </div>

          <ol className="nn-timeline-grid">
            {copy.timeline.map((item) => (
              <li key={item.step} className="nn-timeline-card">
                <div className="nn-timeline-top">
                  <span className="nn-eyebrow">{item.step}</span>
                  <span className="nn-timeline-time">{item.time}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </li>
            ))}
          </ol>

          <div className="bespoke-strip" style={{ marginTop: '48px' }}>
            <div className="bespoke-strip-copy">
              <h2 className="bespoke-strip-title">{copy.ctaTitle}</h2>
              <p className="bespoke-strip-body">{copy.ctaSub}</p>
            </div>
            <div className="bespoke-strip-actions">
              <Link to="/faq" className="nn-btn-outline">
                <span>{copy.ctaFaq}</span>
                <ArrowRight size={14} />
              </Link>
              <a
                href={buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="nn-btn-solid"
              >
                <span>{copy.ctaWa}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <NewsletterStrip lang={lang} variant="centered" onNotify={onNotify} />
    </main>
  )
}
