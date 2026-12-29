import { useMemo, useState } from 'react'
import { ArrowRight, CheckCircle2, Star } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import SmartImage from '../components/SmartImage'
import { useStore } from '../context/StoreContext'
import { FINISH_SWATCHES } from '../data/catalog'
import { DAY_AT_HOME_COPY, NAV_COPY, REVIEWS_DATA, REVIEWS_PAGE_COPY } from '../data/pagesData'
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
  const { publishedProducts, categories, hero } = useStore()
  const [hoveredCatSlug, setHoveredCatSlug] = useState(categories[0]?.slug || 'bedroom')
  const [activeMomentIdx, setActiveMomentIdx] = useState(0)
  const nav = NAV_COPY[lang]
  const revCopy = REVIEWS_PAGE_COPY[lang]
  const dayCopy = DAY_AT_HOME_COPY[lang]
  const activeMoment = dayCopy.moments[activeMomentIdx] || dayCopy.moments[0]

  const activeCategory =
    categories.find((c) => c.slug === hoveredCatSlug) || categories[0]
  const activeFinishObj =
    FINISH_SWATCHES.find((s) => s.id === activeSwatch) || FINISH_SWATCHES[4]

  // Curated balanced 8-piece highlight on Home; full 14 live in /catalog
  const featuredProducts = useMemo(() => {
    if (publishedProducts.length <= 8) return publishedProducts
    const byRoom = {}
    for (const p of publishedProducts) {
      byRoom[p.room] = byRoom[p.room] || []
      byRoom[p.room].push(p)
    }
    const picked = []
    const seen = new Set()
    const order = ['living', 'bedroom', 'dining', 'bath']
    for (let round = 0; round < 3 && picked.length < 8; round++) {
      for (const room of order) {
        const candidate = byRoom[room]?.[round]
        if (candidate && !seen.has(candidate.id) && picked.length < 8) {
          seen.add(candidate.id)
          picked.push(candidate)
        }
      }
    }
    for (const p of publishedProducts) {
      if (picked.length >= 8) break
      if (!seen.has(p.id)) {
        seen.add(p.id)
        picked.push(p)
      }
    }
    return picked
  }, [publishedProducts])

  const heroStamp =
    typeof hero.stamp === 'string'
      ? hero.stamp
      : hero.stamp?.[lang] || hero.stamp?.en || ''

  return (
    <>
      {/* 1. Nichi-Nichi-Inspired Warm Editorial Split Hero (Text Left, Square 1:1 Photo Right) */}
      <section id="top" className="hero-section">
        <div className="page-wrap hero-grid hero-grid--editorial">
          <div className="hero-panel">
            <div className="hero-content">
              {heroStamp && <span className="hero-stamp">{heroStamp}</span>}

              <h1 className="hero-title">
                {lang === 'id' ? (
                  <>
                    Jati solid untuk ruang yang{' '}
                    <span className="hero-script">bikin rindu pulang,</span> awet{' '}
                    <span className="hero-nowrap">bertahun-tahun.</span>
                  </>
                ) : (
                  <>
                    Solid teak for a home you{' '}
                    <span className="hero-script">always miss,</span> built to stay for years.
                  </>
                )}
              </h1>

              <p className="hero-sub">{hero.sub?.[lang] || hero.sub?.en}</p>

              <div className="hero-ctas">
                <Link to="/catalog" className="btn-primary">
                  <span>{t.heroCta}</span>
                </Link>
                <Link to="/about" className="btn-outline">
                  <span>{t.heroSecondary}</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="hero-visual-wrap">
            <Link to="/custom" className="hero-visual hero-visual--square">
              <SmartImage
                src={hero.image || '/images/hero-credenza.jpg'}
                alt={hero.caption?.[lang] || hero.caption?.en || 'rindurumah Hero'}
                priority
              />
              {/* Frosted Glass Hotspot Pill (Nichi Nichi signature touch) */}
              <span className="photo-hotspot-pin">
                <span className="photo-hotspot-dot" aria-hidden="true" />
                <span className="photo-hotspot-tag">
                  <span>Sora Fluted Credenza</span>
                  <span className="photo-hotspot-cta">
                    {lang === 'id' ? 'Custom' : 'Custom'} →
                  </span>
                </span>
              </span>
            </Link>
            <div className="hero-photo-caption">
              <span>{lang === 'id' ? 'RINDURUMAH WORKSHOP · JEPARA' : 'RINDURUMAH WORKSHOP · JEPARA'}</span>
              <span>@rindurumah.id</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Selected Pieces — Soft Warm Paper Band */}
      <section id="lookbook" className="catalog-section catalog-section--paper">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">
                {lang === 'id' ? 'Koleksi rindurumah' : 'rindurumah collection'}
              </span>
              <h2 className="section-title-display">
                {t.indexLabel}
                <span className="section-count-inline">({publishedProducts.length})</span>
              </h2>
            </div>
            <Link to="/catalog" className="section-link-cta">
              <span>{nav.viewAllCatalog}</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="card-grid">
            {featuredProducts.map((item) => (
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

          {publishedProducts.length > featuredProducts.length && (
            <div className="section-center-cta">
              <Link to="/catalog" className="btn-outline">
                <span>
                  {nav.viewAllCatalog} ({publishedProducts.length})
                </span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 3. Why Solid Teak — Luminous Cream Strip with Handcrafted Cursive Numerals */}
      <section className="craft-section craft-section--cream" aria-label={t.craftHeading}>
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <Link to="/materials" className="section-kicker section-kicker--link">
                {t.craftHeading} →
              </Link>
            </div>
            <Link to="/materials" className="section-link-cta">
              <span>{lang === 'id' ? 'Panduan kayu & perawatan' : 'Wood finishes & care'}</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="craft-princ-grid">
            {t.craftBand.map((block, index) => (
              <div key={block.title} className="craft-princ-item">
                <span className="craft-princ-num" aria-hidden="true">
                  {index + 1}.
                </span>
                <div className="craft-princ-copy">
                  <h3 className="craft-princ-title">{block.title}</h3>
                  <p className="craft-princ-body">{block.body}</p>
                  {index === 0 ? (
                    <div className="craft-swatch-box">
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
                  ) : index === 1 ? (
                    <Link to="/materials" className="craft-text-link">
                      <span>{lang === 'id' ? 'Kayu solid vs MDF' : 'Solid teak vs. MDF'}</span>
                      <ArrowRight size={14} />
                    </Link>
                  ) : (
                    <Link to="/custom" className="craft-text-link">
                      <span>{lang === 'id' ? 'Minta estimasi custom' : 'Request a custom quote'}</span>
                      <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Lookbook: A Day at Home — Warm Morning Honey-Cream Band (#F3E3C3) */}
      <section className="day-home-section day-home-section--morning" aria-label={dayCopy.title}>
        <div className="page-wrap">
          <div className="day-home-grid">
            <div className="day-home-copy">
              <span className="section-kicker">{dayCopy.kicker}</span>
              <h2 className="section-title-display day-home-title">{dayCopy.title}</h2>
              <p className="day-home-sub">{dayCopy.subtitle}</p>

              {/* Sharp Rectangular Interactive Moment Chips (Nichi Nichi .day a style) */}
              <div className="day-chip-row" role="tablist" aria-label="Time of day">
                {dayCopy.moments.map((moment, idx) => {
                  const isActive = idx === activeMomentIdx
                  return (
                    <button
                      key={moment.time}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`day-chip-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveMomentIdx(idx)}
                      onMouseEnter={() => setActiveMomentIdx(idx)}
                    >
                      {moment.time}
                    </button>
                  )
                })}
              </div>

              <div className="day-active-story">
                <h3 className="day-active-headline">{activeMoment.headline}</h3>
                <p className="day-active-body">{activeMoment.body}</p>
                <Link to={`/product/${activeMoment.productId}`} className="btn-primary">
                  <span>{dayCopy.shopPiece}</span>
                </Link>
              </div>
            </div>

            <div className="hero-visual-wrap">
              <Link
                to={`/product/${activeMoment.productId}`}
                className="day-home-stage day-home-stage--square"
                aria-label={activeMoment.productName}
              >
                <div className="day-home-photo">
                  <SmartImage src={activeMoment.image} alt={activeMoment.productName} />
                </div>
                <span className="photo-hotspot-pin">
                  <span className="photo-hotspot-dot" aria-hidden="true" />
                  <span className="photo-hotspot-tag">
                    <span>{activeMoment.productName}</span>
                    <span className="photo-hotspot-cta">{dayCopy.shopPiece} →</span>
                  </span>
                </span>
              </Link>
              <div className="hero-photo-caption">
                <span>{activeMoment.time}</span>
                <span>@rindurumah.id</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Browse by Room — Warm Paper Band */}
      {activeCategory && (
        <section className="room-index-section room-index-section--paper" aria-label={t.roomsHeading}>
          <div className="page-wrap">
            <div className="section-head">
              <div className="section-title-group">
                <span className="section-kicker">{lang === 'id' ? 'Ruangan' : 'Rooms'}</span>
                <h2 className="section-title-display">{t.roomsHeading}</h2>
              </div>
            </div>

            <div className="room-index-split">
              <div className="room-index-list">
                {categories.map((cat) => {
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
                          {count} {count === 1 ? t.pieceSingle : t.piecesUnit}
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
                    {t.openCategory} <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 6. Real Homes Reviews — Luminous Cream Band with Crisp White Review Cards */}
      <section className="home-reviews-section home-reviews-section--cream" aria-label={revCopy.title}>
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">{revCopy.kicker}</span>
              <h2 className="section-title-display">
                {revCopy.title}
                <span className="home-rating-inline">
                  <Star size={14} fill="currentColor" /> {revCopy.ratingScore}
                </span>
              </h2>
            </div>
            <Link to="/reviews" className="section-link-cta">
              <span>{lang === 'id' ? 'Lihat semua testimoni' : 'Read all reviews'}</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="reviews-preview-grid">
            {REVIEWS_DATA.slice(0, 3).map((rev) => (
              <article
                key={rev.id}
                className={`testi-card ${rev.photo ? 'testi-card--with-photo' : 'testi-card--text-only'}`}
              >
                {rev.photo && (
                  <Link
                    to={`/product/${rev.productId}`}
                    className="testi-photo-btn testi-photo--home"
                    aria-label={rev.productName}
                  >
                    <SmartImage
                      src={rev.photo}
                      alt={`${rev.productName} in ${rev.author}'s home`}
                    />
                  </Link>
                )}
                <div className="testi-card-body">
                  <div className="testi-author-row">
                    <div className="testi-author-id">
                      <strong className="testi-author-name">{rev.author}</strong>
                      <span className="testi-verified">
                        <CheckCircle2 size={12} />
                        <span>{lang === 'id' ? 'Terverifikasi' : 'Verified'}</span>
                      </span>
                    </div>
                  </div>
                  <div className="review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                  <p className="testi-quote">“{rev.quote[lang] || rev.quote.en}”</p>
                  <div className="testi-card-foot">
                    <span className="testi-location">{rev.city}</span>
                    <Link to={`/product/${rev.productId}`} className="testi-piece-link">
                      <span>{rev.productName}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
