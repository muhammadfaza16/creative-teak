import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import SmartImage from '../components/SmartImage'
import { useStore } from '../context/StoreContext'
import { FINISH_SWATCHES, buildWaLink } from '../data/catalog'
import { Link } from '../utils/router'

export default function HomePage({
  lang,
  t,
  savedIds,
  angleMap,
  activeSwatch,
  setActiveSwatch,
  onSetAngle,
  onToggleSave,
  onQuickView,
}) {
  const { publishedProducts, categories, hero, studio } = useStore()

  return (
    <>
      {/* 1. Controlled Editorial Split Hero */}
      <section id="top" className="hero-grid">
        <div className="hero-visual">
          <SmartImage
            src={hero.image || '/images/hero-credenza.jpg'}
            alt={hero.caption?.[lang] || hero.caption?.en || 'Creative Teak Hero'}
            priority
          />
          <div className="hero-caption-bar">
            <span>
              <span className="hero-caption-dot" />
              {hero.caption?.[lang] || hero.caption?.en}
            </span>
            <span className="hero-caption-loc">{studio.location}</span>
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-content">
            <span className="hero-stamp">{hero.stamp}</span>
            <h1 className="hero-title">{hero.title?.[lang] || hero.title?.en}</h1>
            <p className="hero-sub">{hero.sub?.[lang] || hero.sub?.en}</p>

            <div className="hero-ctas">
              <a href="#lookbook" className="btn-primary">
                <span>{t.heroCta}</span>
                <ArrowDownRight size={15} />
              </a>
              <a
                href={buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                <span>{t.heroSecondary}</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="hero-cobalt-strip">
            {(hero.facts?.[lang] || hero.facts?.en || []).map((fact) => (
              <span key={fact} className="cobalt-item">
                <span className="cobalt-bullet" />
                {fact}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Compact Card-Style Catalog Section */}
      <section id="lookbook" className="catalog-section">
        <div className="page-wrap">
          <div className="section-head">
            <span className="section-title-mono">
              <span>{t.indexLabel}</span>
              <span className="section-count-tag">
                {String(publishedProducts.length).padStart(2, '0')} {t.piecesUnit}
              </span>
            </span>
            <span className="section-hint">{t.indexHint}</span>
          </div>

          <div className="card-grid">
            {publishedProducts.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                lang={lang}
                t={t}
                isSaved={savedIds.includes(item.id)}
                angleIdx={angleMap[item.id] ?? 0}
                onSetAngle={onSetAngle}
                onToggleSave={onToggleSave}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Browse by Dedicated Category Pages (Compact 4-Card Row) */}
      <section className="categories-section" aria-label="Browse by category">
        <div className="page-wrap">
          <div className="section-head">
            <span className="section-title-mono">{t.roomsHeading}</span>
            <span className="section-hint">{t.roomsHint}</span>
          </div>

          <div className="category-card-grid">
            {categories.map((cat) => {
              const count = publishedProducts.filter((p) => p.room === cat.slug).length
              return (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className="category-card"
                >
                  <div className="category-thumb">
                    <SmartImage src={cat.cover} alt={cat.name[lang] || cat.name.en} />
                    <span className={`category-pill tone-${cat.tone}`}>{cat.code}</span>
                  </div>
                  <div className="category-card-body">
                    <div className="category-card-top">
                      <h3 className="category-card-title">{cat.name[lang] || cat.name.en}</h3>
                      <span className="category-count">
                        {String(count).padStart(2, '0')}{' '}
                        {count === 1 ? t.pieceSingle : t.piecesUnit}
                      </span>
                    </div>
                    <p className="category-card-desc">{cat.desc[lang] || cat.desc.en}</p>
                    <span className="category-card-link">
                      <span>{t.openCategory}</span>
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Compact Card-Style Material & Process Section */}
      <section className="craft-section" aria-label="Material and process">
        <div className="page-wrap">
          <div className="section-head">
            <span className="section-title-mono">{t.craftHeading}</span>
            <span className="section-hint">{t.craftSub}</span>
          </div>

          <div className="craft-card-grid">
            {t.craftBand.map((block, index) => {
              const tone = index === 0 ? 'tone-sage' : index === 1 ? 'tone-cream' : 'tone-cobalt'
              return (
                <div key={block.num} className={`craft-card ${tone}`}>
                  <div className="craft-top">
                    <span>{block.num}</span>
                    <span>{block.tag}</span>
                  </div>
                  <div>
                    <h3 className="craft-title">{block.title}</h3>
                    <p className="craft-body">{block.body}</p>
                  </div>
                  {index === 0 ? (
                    <div className="swatch-row">
                      {FINISH_SWATCHES.map((swatch) => (
                        <button
                          key={swatch.id}
                          type="button"
                          className={`swatch-chip ${activeSwatch === swatch.id ? 'is-active' : ''}`}
                          onClick={() => setActiveSwatch(swatch.id)}
                        >
                          <span
                            className="swatch-dot"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span>{swatch.name}</span>
                        </button>
                      ))}
                    </div>
                  ) : index === 2 ? (
                    <div>
                      <a
                        href={buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary"
                      >
                        <span>{t.waDirect}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  ) : (
                    <div className="craft-mono-foot">W / D / H · CUSTOM TO YOUR ROOM</div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
