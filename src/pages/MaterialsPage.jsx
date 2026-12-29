import { ArrowUpRight } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import { useStore } from '../context/StoreContext'
import { FINISH_SWATCHES, buildWaLink } from '../data/catalog'
import { MATERIALS_PAGE_COPY } from '../data/pagesData'

const MATERIAL_IN_SITU = [
  {
    src: '/images/lounge-chair.jpg',
    caption: { en: 'Heavy Bouclé · Walnut B Teak', id: 'Heavy Bouclé · Jati Walnut B' },
  },
  {
    src: '/images/curated/golden-sofa-1.jpg',
    caption: { en: 'Performance Velvet · Natural Teak', id: 'Performance Velvet · Jati Natural' },
  },
  {
    src: '/images/curated/hiro-chair-1.jpg',
    caption: { en: 'Open-Pore Matte Black Teak', id: 'Jati Hitam Doff Pori Terbuka' },
  },
]

export default function MaterialsPage({ lang }) {
  const { studio } = useStore()
  const copy = MATERIALS_PAGE_COPY[lang]

  return (
    <main className="subpage-main">
      {/* Warm Visual Hero Split */}
      <section className="page-header-band">
        <div className="page-wrap">
          <div className="visual-hero-split">
            <div>
              <span className="section-kicker">{copy.kicker}</span>
              <h1 className="page-title-serif">{copy.title}</h1>
              <p className="page-subtitle">{copy.subtitle}</p>
            </div>
            <div className="visual-hero-photo">
              <SmartImage
                src="/images/curated/safa-marwa-3.jpg"
                alt="Natural solid teak wood grain"
                priority
              />
              <div className="hero-photo-caption">
                <span>{lang === 'id' ? 'SERAT JATI SOLID OVEN' : 'OVEN-DRIED SOLID TEAK GRAIN'}</span>
                <span>NC NATURAL MATTE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seven Matte Teak Finishes — Tactile Specimen Cards */}
      <section className="editorial-section editorial-section--tinted">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">{copy.finishesKicker}</span>
              <h2 className="section-title-display">{copy.finishesTitle}</h2>
            </div>
            <p className="section-head-note">{copy.finishesNote}</p>
          </div>

          <div className="materials-finish-grid">
            {FINISH_SWATCHES.map((swatch) => (
              <article key={swatch.id} className="material-swatch-card material-swatch-card--specimen">
                <div
                  className="material-swatch-plank"
                  style={{ background: swatch.grain || swatch.hex }}
                />
                <div className="material-swatch-info">
                  <h3>{swatch.name}</h3>
                  <p>{swatch.note[lang] || swatch.note.en}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Visual Teak Patina Progression + Clean Indoor Air Note */}
          <div className="patina-editorial-split">
            <div className="patina-editorial-col">
              <span className="section-kicker">{copy.patinaKicker}</span>
              <h3 className="minimal-step-title">{copy.patinaTitle}</h3>
              <p className="minimal-step-body">{copy.patinaBody}</p>
              <div className="patina-stage-row">
                {copy.patinaStages.map((stage) => (
                  <div key={stage.step} className="patina-stage-card">
                    <span className="patina-stage-bar" style={{ background: stage.tone }} />
                    <strong>{stage.step}</strong>
                    <span>{stage.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="patina-editorial-col">
              <span className="section-kicker">
                {lang === 'id' ? 'Udara ruangan lebih sehat' : 'Clean indoor air'}
              </span>
              <h3 className="minimal-step-title">{copy.healthTitle}</h3>
              <p className="minimal-step-body">{copy.healthBody}</p>
              <a
                href={buildWaLink(
                  lang === 'id'
                    ? `Halo ${studio.brand}, boleh minta foto atau video sampel warna kayu jati di cahaya alami?`
                    : `Hi ${studio.brand}, could you share daylight photos or a quick video of your teak finishes?`,
                  studio.whatsappNumber
                )}
                target="_blank"
                rel="noreferrer"
                className="craft-text-link"
                style={{ marginTop: '14px' }}
              >
                <span>{copy.ctaLabel}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Upholstery Fabrics Guide + Real-Furniture Visual Strip */}
      <section className="editorial-section">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">{copy.fabricsKicker}</span>
              <h2 className="section-title-display">{copy.fabricsTitle}</h2>
            </div>
            <p className="section-head-note">{copy.fabricsSub}</p>
          </div>

          <div className="material-photo-trio">
            {MATERIAL_IN_SITU.map((shot) => (
              <figure key={shot.src} className="material-photo-tile">
                <div className="material-photo-frame">
                  <SmartImage src={shot.src} alt={shot.caption[lang] || shot.caption.en} />
                </div>
                <figcaption>{shot.caption[lang] || shot.caption.en}</figcaption>
              </figure>
            ))}
          </div>

          <div className="fabrics-grid">
            {copy.fabrics.map((fab) => (
              <article key={fab.name} className="fabric-card fabric-card--specimen">
                <div className="fabric-card-top">
                  <span
                    className="fabric-dot-lg"
                    style={{ backgroundColor: fab.swatch }}
                  />
                  <h3>{fab.name}</h3>
                </div>
                <p className="fabric-desc">{fab.desc}</p>
                <dl className="fabric-specs">
                  <div>
                    <dt>{lang === 'id' ? 'Karakter' : 'Feel'}</dt>
                    <dd>{fab.feel}</dd>
                  </div>
                  <div>
                    <dt>{lang === 'id' ? 'Ramah Hewan' : 'Pet-Friendly'}</dt>
                    <dd>{fab.petFriendly}</dd>
                  </div>
                  <div>
                    <dt>{lang === 'id' ? 'Perawatan' : 'Care'}</dt>
                    <dd>{fab.care}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Simple Care Standards */}
      <section className="editorial-section editorial-section--tinted">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">{copy.careKicker}</span>
              <h2 className="section-title-display">{copy.careTitle}</h2>
            </div>
          </div>

          <div className="craft-princ-grid craft-princ-grid--4">
            {copy.careTips.map((tip, i) => (
              <div key={tip.title} className="craft-princ-item">
                <span className="craft-princ-num" aria-hidden="true">
                  {i + 1}.
                </span>
                <div className="craft-princ-copy">
                  <h3 className="craft-princ-title">{tip.title}</h3>
                  <p className="craft-princ-body">{tip.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
