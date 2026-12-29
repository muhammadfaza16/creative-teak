import { ArrowUpRight } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { FINISH_SWATCHES, buildWaLink } from '../data/catalog'
import { MATERIALS_PAGE_COPY } from '../data/pagesData'

export default function MaterialsPage({ lang }) {
  const { studio } = useStore()
  const copy = MATERIALS_PAGE_COPY[lang]

  return (
    <main className="subpage-main">
      <section className="page-header-band">
        <div className="page-wrap">
          <span className="section-kicker">{copy.kicker}</span>
          <h1 className="page-title-serif">{copy.title}</h1>
          <p className="page-subtitle">{copy.subtitle}</p>
        </div>
      </section>

      {/* 01 / Seven Matte Teak Finishes */}
      <section className="editorial-section">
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
              <article key={swatch.id} className="material-swatch-card">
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

      {/* 02 / Upholstery Fabrics Guide */}
      <section className="editorial-section editorial-section--tinted">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">{copy.fabricsKicker}</span>
              <h2 className="section-title-display">{copy.fabricsTitle}</h2>
            </div>
            <p className="section-head-note">{copy.fabricsSub}</p>
          </div>

          <div className="fabrics-grid">
            {copy.fabrics.map((fab) => (
              <article key={fab.name} className="fabric-card">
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

      {/* 03 / Simple Care Standards */}
      <section className="editorial-section">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">{copy.careKicker}</span>
              <h2 className="section-title-display">{copy.careTitle}</h2>
            </div>
          </div>

          <div className="four-col-grid">
            {copy.careTips.map((tip) => (
              <div key={tip.title} className="minimal-step-card">
                <h3 className="minimal-step-title">{tip.title}</h3>
                <p className="minimal-step-body">{tip.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
