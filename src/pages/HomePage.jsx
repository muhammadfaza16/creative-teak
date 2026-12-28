import { useState } from 'react'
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
  const [hoveredCatSlug, setHoveredCatSlug] = useState(categories[0]?.slug || 'bedroom')

  const activeCategory =
    categories.find((c) => c.slug === hoveredCatSlug) || categories[0]
  const activeFinishObj =
    FINISH_SWATCHES.find((s) => s.id === activeSwatch) || FINISH_SWATCHES[4]

  const rawTitle = hero.title?.[lang] || hero.title?.en || ''
  const [heroLine1, ...heroRest] = rawTitle.split('\n')
  const heroLine2 = heroRest.join('\n')

  return (
    <>
      {/* 1. Architectural Open-Canvas Split Hero (Zero Boxed SaaS Container) */}
      <section id="top" className="hero-section">
        <div className="page-wrap hero-grid">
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
              <h1 className="hero-title">
                <span>{heroLine1}</span>
                {heroLine2 && <em className="hero-title-italic">{heroLine2}</em>}
              </h1>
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

            <div className="hero-spec-strip">
              {(hero.facts?.[lang] || hero.facts?.en || []).map((fact) => (
                <span key={fact} className="hero-spec-item">
                  <span className="hero-spec-dot" />
                  {fact}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Gallery-Grade Compact Product Showcase (Frameless, Let Photos Talk) */}
      <section id="lookbook" className="catalog-section">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">01 / COLLECTION</span>
              <h2 className="section-title-display">
                {t.indexLabel}
                <span className="section-count-inline">
                  ({String(publishedProducts.length).padStart(2, '0')})
                </span>
              </h2>
            </div>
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

      {/* 3. Bespoke Interactive Room Index (Replaces Duplicate 4-Photo Template Grid) */}
      {activeCategory && (
        <section className="room-index-section" aria-label="Browse by room">
          <div className="page-wrap">
            <div className="section-head">
              <div className="section-title-group">
                <span className="section-kicker">02 / SPACES</span>
                <h2 className="section-title-display">{t.roomsHeading}</h2>
              </div>
              <span className="section-hint">{t.roomsHint}</span>
            </div>

            <div className="room-index-split">
              <div className="room-index-list">
                {categories.map((cat, idx) => {
                  const count = publishedProducts.filter((p) => p.room === cat.slug).length
                  const isActive = cat.slug === activeCategory.slug
                  return (
                    <Link
                      key={cat.slug}
                      to={`/category/${cat.slug}`}
                      className={`room-index-row ${isActive ? 'is-active' : ''}`}
                      onMouseEnter={() => setHoveredCatSlug(cat.slug)}
                      onFocus={() => setHoveredCatSlug(cat.slug)}
                    >
                      <span className="room-index-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="room-index-thumb">
                        <SmartImage
                          src={cat.cover}
                          alt={cat.name[lang] || cat.name.en}
                        />
                      </span>
                      <div className="room-index-main">
                        <span className="room-index-name">{cat.name[lang] || cat.name.en}</span>
                        <span className="room-index-sub">{cat.desc[lang] || cat.desc.en}</span>
                      </div>
                      <span className="room-index-meta">
                        <span>
                          {String(count).padStart(2, '0')}{' '}
                          {count === 1 ? t.pieceSingle : t.piecesUnit}
                        </span>
                        <ArrowRight size={15} className="room-index-arrow" />
                      </span>
                    </Link>
                  )
                })}
              </div>

              <Link
                to={`/category/${activeCategory.slug}`}
                className="room-index-preview"
                aria-label={activeCategory.name[lang] || activeCategory.name.en}
              >
                <div className="room-preview-img">
                  <SmartImage
                    src={activeCategory.cover}
                    alt={activeCategory.name[lang] || activeCategory.name.en}
                  />
                </div>
                <div className="room-preview-bar">
                  <span>{activeCategory.name[lang] || activeCategory.name.en}</span>
                  <span className="room-preview-cta">
                    {t.openCategory} <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 4. Material & Workshop Standards (Interior Pigment Palette: Olive, Chalk, Aegean) */}
      <section className="craft-section" aria-label="Material and process">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">03 / WORKSHOP</span>
              <h2 className="section-title-display">{t.craftHeading}</h2>
            </div>
            <span className="section-hint">{t.craftSub}</span>
          </div>

          <div className="craft-card-grid">
            {t.craftBand.map((block, index) => {
              const tone = index === 0 ? 'tone-sage' : index === 1 ? 'tone-cream' : 'tone-olive'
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
                    <div>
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
                              style={{ background: swatch.grain || swatch.hex }}
                            />
                            <span>{swatch.name}</span>
                          </button>
                        ))}
                      </div>
                      <p className="craft-swatch-caption">{activeFinishObj.note[lang]}</p>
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
