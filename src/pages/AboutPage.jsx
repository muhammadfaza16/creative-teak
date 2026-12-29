import { ArrowRight, CheckCircle2 } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import { ABOUT_PAGE_COPY } from '../data/pagesData'
import { Link } from '../utils/router'

export default function AboutPage({ lang }) {
  const copy = ABOUT_PAGE_COPY[lang]

  return (
    <main className="subpage-main">
      <section className="page-header-band">
        <div className="page-wrap">
          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <span className="section-kicker">{copy.kicker}</span>
              <h1 className="page-title-serif" style={{ whiteSpace: 'pre-line' }}>
                {copy.title}
              </h1>
              <p className="about-lead">{copy.lead}</p>
              <div className="about-paragraphs">
                {copy.storyParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="about-hero-media">
              <SmartImage src="/images/lounge-chair.jpg" alt="rindurumah Jepara Craftsmanship" priority />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Name Origin Story Band + Visual Craft Diptych */}
      {copy.nameOriginBody && (
        <section className="name-origin-band" aria-label={copy.nameOriginTitle}>
          <div className="page-wrap">
            <div className="name-origin-grid">
              <div className="name-origin-left">
                <span className="section-kicker">{copy.nameOriginKicker}</span>
                <span className="name-origin-word">{copy.nameOriginWord}</span>
              </div>
              <div className="name-origin-right">
                <h2 className="section-title-display">{copy.nameOriginTitle}</h2>
                <p className="name-origin-body">{copy.nameOriginBody}</p>
              </div>
            </div>

            <div className="about-craft-diptych">
              <figure className="material-photo-tile">
                <div className="material-photo-frame material-photo-frame--tall">
                  <SmartImage
                    src="/images/curated/krepyak-wardrobe-2.jpg"
                    alt="Solid teak interior joinery"
                  />
                </div>
                <figcaption>
                  {lang === 'id'
                    ? 'Kayu solid utuh hingga ke bagian dalam — bukan MDF atau tempelan'
                    : 'Real solid teak inside and out — never hidden MDF'}
                </figcaption>
              </figure>
              <figure className="material-photo-tile">
                <div className="material-photo-frame material-photo-frame--tall">
                  <SmartImage
                    src="/images/curated/tama-ladder-2.jpg"
                    alt="Hand-sanded matte oil teak grain"
                  />
                </div>
                <figcaption>
                  {lang === 'id'
                    ? 'Finishing doff pori terbuka, diamplas halus secara manual'
                    : 'Hand-sanded open-pore matte finish that lets grain breathe'}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      )}

      {/* Clean 4-Metric Workshop Strip */}
      <section className="stats-strip-band">
        <div className="page-wrap">
          <div className="stats-strip-grid">
            {copy.stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objection-Driven Workshop Promise — Crisp White Surface Cards */}
      <section className="editorial-section editorial-section--tinted">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">{copy.promiseKicker}</span>
              <h2 className="section-title-display" style={{ maxWidth: '28ch' }}>
                {copy.promiseTitle}
              </h2>
            </div>
          </div>

          <div className="two-col-grid">
            {copy.promises.map((item) => (
              <article key={item.promise} className="polished-surface-card">
                <div className="promise-question-row">
                  <CheckCircle2 size={15} />
                  <span className="promise-question">{item.q}</span>
                </div>
                <h3 className="minimal-step-title">{item.promise}</h3>
                <p className="minimal-step-body">{item.body}</p>
              </article>
            ))}
          </div>

          <div className="bespoke-strip" style={{ marginTop: '52px' }}>
            <div className="bespoke-strip-copy">
              <h2 className="bespoke-strip-title">{copy.ctaTitle}</h2>
              <p className="bespoke-strip-body">{copy.ctaSub}</p>
            </div>
            <div className="bespoke-strip-actions">
              <Link to="/catalog" className="btn-primary">
                <span>{copy.ctaCatalog}</span>
                <ArrowRight size={14} />
              </Link>
              <Link to="/custom" className="btn-outline">
                <span>{copy.ctaCustom}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
