import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Link2,
  Maximize2,
  MessageCircle,
  Play,
  X,
} from 'lucide-react'
import NewsletterStrip from '../components/NewsletterStrip'
import ProductCard from '../components/ProductCard'
import ProductComments from '../components/ProductComments'
import SmartImage from '../components/SmartImage'
import { useStore } from '../context/StoreContext'
import { FINISH_SWATCHES, buildWaLink, getProductUrl } from '../data/catalog'
import { Link } from '../utils/router'

export default function ProductDetailPage({
  productId,
  lang,
  t,
  savedIds,
  angleMap,
  onSetAngle,
  onToggleSave,
  onQuickView,
  onNotify,
  onOpenAuth,
}) {
  const { products, publishedProducts, categories, studio } = useStore()
  const item = products.find((p) => p.id === productId) || publishedProducts[0] || products[0]
  const category = categories.find((c) => c.slug === item.room)
  const related = publishedProducts.filter((p) => p.id !== item.id).slice(0, 4)

  const [selectedFinishId, setSelectedFinishId] = useState(item.defaultFinishId || 'natural')
  const [slideIdx, setSlideIdx] = useState(0)
  const [zoomOpen, setZoomOpen] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [openAcc, setOpenAcc] = useState('details')
  const touchStartX = useRef(null)

  const handleCopyLink = async () => {
    const url = getProductUrl(item.id)
    try {
      await navigator.clipboard.writeText(url)
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 2000)
      if (onNotify) {
        onNotify(lang === 'id' ? 'Link produk tersalin' : 'Product link copied')
      }
    } catch {
      if (onNotify) onNotify(url)
    }
  }

  const slides = useMemo(() => {
    const imgs = (item.images && item.images.length > 0
      ? item.images
      : [{ src: '/images/nightstand.jpg', customLabel: 'Front' }]
    ).map((img, idx) => ({
      type: 'image',
      src: img.src,
      label:
        img.label && t[img.label]
          ? t[img.label]
          : img.customLabel || `View ${idx + 1}`,
    }))

    if (item.videoUrl) {
      imgs.push({
        type: 'video',
        src: item.videoUrl,
        label: t.videoLabel,
      })
    }
    return imgs
  }, [item.images, item.videoUrl, t])

  const totalSlides = slides.length
  const safeIdx = Math.min(slideIdx, Math.max(0, totalSlides - 1))
  const currentSlide = slides[safeIdx] || slides[0]

  useEffect(() => {
    setSelectedFinishId(item.defaultFinishId || 'natural')
    setSlideIdx(0)
    setZoomOpen(false)
  }, [item.id, item.defaultFinishId])

  const goToSlide = useCallback(
    (next) => {
      if (totalSlides <= 1) return
      const wrapped = ((next % totalSlides) + totalSlides) % totalSlides
      setSlideIdx(wrapped)
    },
    [totalSlides]
  )

  const prevSlide = useCallback(() => goToSlide(safeIdx - 1), [goToSlide, safeIdx])
  const nextSlide = useCallback(() => goToSlide(safeIdx + 1), [goToSlide, safeIdx])

  // Keyboard arrow navigation & Escape for lightbox
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return
      if (e.key === 'ArrowLeft') {
        prevSlide()
      } else if (e.key === 'ArrowRight') {
        nextSlide()
      } else if (e.key === 'Escape' && zoomOpen) {
        setZoomOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [prevSlide, nextSlide, zoomOpen])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = touchStartX.current - endX
    touchStartX.current = null
    if (Math.abs(delta) > 40) {
      if (delta > 0) nextSlide()
      else prevSlide()
    }
  }

  const isSaved = savedIds.includes(item.id)
  const selectedFinish =
    FINISH_SWATCHES.find((s) => s.id === selectedFinishId) || FINISH_SWATCHES[4]
  const highlights = item.highlights?.[lang] || item.highlights?.en || []

  return (
    <main className="subpage-main">
      {/* Breadcrumb Bar */}
      <div className="pdp-breadcrumb-bar">
        <div className="page-wrap breadcrumb-row">
          <Link to="/catalog" className="breadcrumb-back">
            <ArrowLeft size={14} />
            <span>{lang === 'id' ? 'Katalog' : 'Catalog'}</span>
          </Link>
          <span className="breadcrumb-sep">/</span>
          {category && (
            <>
              <Link to={`/category/${category.slug}`} className="breadcrumb-link">
                {category.name[lang] || category.name.en}
              </Link>
              <span className="breadcrumb-sep">/</span>
            </>
          )}
          <span className="breadcrumb-current">{item.name}</span>
          {item.status === 'draft' && <span className="draft-preview-pill">DRAFT PREVIEW</span>}
        </div>
      </div>

      {/* Main 2-Column Editorial Product Detail Layout */}
      <section className="pdp-section">
        <div className="page-wrap pdp-grid">
          {/* Left: Multi-Image Carousel Stage + Arrows + Swipe + Thumbnails + Lightbox */}
          <div className="pdp-gallery">
            <div
              className="pdp-stage"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onClick={() => {
                if (currentSlide?.type === 'image') setZoomOpen(true)
              }}
            >
              <div
                className="pdp-carousel-track"
                style={{ transform: `translateX(-${safeIdx * 100}%)` }}
              >
                {slides.map((slide, idx) => (
                  <div key={`${slide.src}-${idx}`} className="pdp-carousel-slide">
                    {slide.type === 'video' ? (
                      <video
                        src={slide.src}
                        controls
                        loop
                        muted
                        playsInline
                        className="pdp-video-el"
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <SmartImage
                        src={slide.src}
                        alt={`${item.name} — ${slide.label}`}
                        priority={idx === 0}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Clean gallery stage — metadata stays cleanly in right column */}

              {/* Carousel Prev / Next Arrows */}
              {totalSlides > 1 && (
                <>
                  <button
                    type="button"
                    className="pdp-nav-btn pdp-nav-prev"
                    onClick={(e) => {
                      e.stopPropagation()
                      prevSlide()
                    }}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="pdp-nav-btn pdp-nav-next"
                    onClick={(e) => {
                      e.stopPropagation()
                      nextSlide()
                    }}
                    aria-label="Next image"
                  >
                    <ChevronRight size={18} />
                  </button>

                  {/* Slide Counter & Dots */}
                  <div
                    className="pdp-slide-indicator"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="pdp-slide-count">
                      {String(safeIdx + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
                    </span>
                    <div className="pdp-slide-dots" role="tablist" aria-label="Slide selector">
                      {slides.map((slide, idx) => (
                        <button
                          key={`dot-${idx}`}
                          type="button"
                          role="tab"
                          aria-selected={safeIdx === idx}
                          aria-label={`View ${slide.label}`}
                          className={`pdp-dot ${safeIdx === idx ? 'is-active' : ''}`}
                          onClick={() => goToSlide(idx)}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}

              {currentSlide?.type === 'image' && (
                <button
                  type="button"
                  className="pdp-zoom-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    setZoomOpen(true)
                  }}
                >
                  <Maximize2 size={13} />
                  <span>{t.zoomBtn}</span>
                </button>
              )}
            </div>

            {totalSlides > 1 && (
              <div className="pdp-thumbs">
                {slides.map((slide, idx) => (
                  <button
                    key={`thumb-${slide.src}-${idx}`}
                    type="button"
                    className={`pdp-thumb-btn ${safeIdx === idx ? 'is-active' : ''}`}
                    onClick={() => goToSlide(idx)}
                  >
                    {slide.type === 'video' ? (
                      <div className="pdp-video-thumb-box">
                        <Play size={20} />
                      </div>
                    ) : (
                      <SmartImage
                        src={slide.src}
                        alt={`${item.name} — ${slide.label}`}
                        priority={idx === 0}
                      />
                    )}
                    <span className="pdp-thumb-label">{slide.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Editorial Monograph Info Panel (Unslopped, Architectural) */}
          <div className="pdp-info">
            <div className="pdp-editorial-meta">
              {category && (
                <>
                  <Link to={`/category/${category.slug}`} className="pdp-meta-cat">
                    {category.name[lang] || category.name.en}
                  </Link>
                  <span className="pdp-meta-dot">·</span>
                </>
              )}
              <span className="pdp-meta-dim">{item.dimensions}</span>
            </div>

            <div className="pdp-heading-block">
              <h1 className="pdp-title">{item.name}</h1>
              <div className="pdp-price-line">
                <span className="pdp-price">{item.price}</span>
                <span className="pdp-lead-inline">
                  {item.leadTime?.[lang] || item.leadTime?.en}
                </span>
              </div>
            </div>

            <p className="pdp-desc">{item.note?.[lang] || item.note?.en}</p>

            {/* Tactile Timber Finish Sample Picker */}
            <div className="pdp-block">
              <div className="pdp-block-head">
                <span className="pdp-block-label">{t.selectFinish}</span>
                <span className="pdp-block-val">{selectedFinish.name}</span>
              </div>
              <div className="pdp-swatch-grid">
                {FINISH_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.id}
                    type="button"
                    className={`pdp-swatch-tile ${selectedFinishId === swatch.id ? 'is-active' : ''}`}
                    onClick={() => setSelectedFinishId(swatch.id)}
                  >
                    <span
                      className="pdp-swatch-block"
                      style={{ background: swatch.grain || swatch.hex }}
                    />
                    <span className="pdp-swatch-name">{swatch.name}</span>
                  </button>
                ))}
              </div>
              <p className="pdp-finish-note">{selectedFinish.note[lang]}</p>
            </div>

            {/* Clean Primary Action Row */}
            <div className="pdp-cta-row">
              <a
                href={buildWaLink(
                  t.waSingleIntro(
                    item,
                    selectedFinish.name,
                    getProductUrl(item.id),
                    studio.brand
                  ),
                  studio.whatsappNumber
                )}
                target="_blank"
                rel="noreferrer"
                className="btn-primary pdp-wa-btn"
              >
                <MessageCircle size={15} />
                <span>{t.inquireBtn}</span>
              </a>

              <button
                type="button"
                className={`btn-outline pdp-save-btn ${isSaved ? 'is-saved-outline' : ''}`}
                onClick={() => onToggleSave(item.id)}
              >
                {isSaved ? <Check size={14} /> : <Bookmark size={14} />}
                <span>{isSaved ? t.savedBtn : t.saveBtn}</span>
              </button>

              <button
                type="button"
                className="btn-outline pdp-copy-btn"
                onClick={handleCopyLink}
                title={lang === 'id' ? 'Salin link produk' : 'Copy product link'}
                aria-label={lang === 'id' ? 'Salin link produk' : 'Copy product link'}
              >
                {copiedLink ? <Check size={14} /> : <Link2 size={14} />}
              </button>
            </div>

            {/* Quiet Single-Line Reassurance Below WA CTA */}
            <p className="pdp-wa-reassurance">
              {lang === 'id'
                ? 'Tanya ukuran & ongkir dulu gratis · Biasa dibalas < 15 menit (Senin–Sabtu)'
                : 'Free sizing & shipping quotes, zero obligation · Replies typically within 15 min'}
            </p>

            {/* Quiet 4-Point Trust Line (Objection-First Reassurance) */}
            <ul className="pdp-trust-list">
              {(t.pdpTrustBadges || []).map((badge) => (
                <li key={badge}>
                  <Check size={12} />
                  <span>{badge}</span>
                </li>
              ))}
            </ul>

            {/* Transparent 4-Step Order Timeline */}
            <div className="pdp-timeline-block">
              <span className="pdp-block-label">{t.pdpTimelineTitle}</span>
              <ol className="pdp-timeline-grid">
                {(t.pdpTimelineSteps || []).map((step) => (
                  <li key={step.title} className="pdp-timeline-step">
                    <strong>{step.title}</strong>
                    <span>{step.sub}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Numbered Everyday Highlights */}
            {highlights.length > 0 && (
              <div className="pdp-block">
                <div className="pdp-block-label">{t.highlightsLabel}</div>
                <ul className="pdp-numbered-list">
                  {highlights.map((line) => (
                    <li key={line}>
                      <span className="pdp-bullet-dot" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 4 Standardized Transparency Accordions (Nichi-Nichi-Inspired Clarity) */}
            <div className="pdp-accordions">
              {/* 1. Product Details & Dimensions */}
              <div className={`pdp-acc-item ${openAcc === 'details' ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="pdp-acc-trigger"
                  onClick={() => setOpenAcc(openAcc === 'details' ? '' : 'details')}
                  aria-expanded={openAcc === 'details'}
                >
                  <span>{t.pdpAccordions.details}</span>
                  <ChevronDown size={15} className="pdp-acc-chevron" />
                </button>
                {openAcc === 'details' && (
                  <div className="pdp-acc-body">
                    <div className="pdp-spec-grid">
                      <div className="pdp-spec-cell">
                        <span className="pdp-spec-k">{t.specLabels.dimensions}</span>
                        <span className="pdp-spec-v">{item.dimensions}</span>
                      </div>
                      <div className="pdp-spec-cell">
                        <span className="pdp-spec-k">{t.specLabels.material}</span>
                        <span className="pdp-spec-v">
                          {item.material?.[lang] || item.material?.en}
                        </span>
                      </div>
                      <div className="pdp-spec-cell">
                        <span className="pdp-spec-k">{t.specLabels.finish}</span>
                        <span className="pdp-spec-v">
                          {item.finish?.[lang] || item.finish?.en}
                        </span>
                      </div>
                      <div className="pdp-spec-cell">
                        <span className="pdp-spec-k">{t.specLabels.hardware}</span>
                        <span className="pdp-spec-v">
                          {item.hardware?.[lang] || item.hardware?.en}
                        </span>
                      </div>
                      {(item.customSizing?.[lang] || item.customSizing?.en) && (
                        <div className="pdp-spec-cell pdp-spec-cell--wide">
                          <span className="pdp-spec-k">{t.specLabels.customSizing}</span>
                          <span className="pdp-spec-v">
                            {item.customSizing?.[lang] || item.customSizing?.en}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Production & Crated Delivery */}
              <div className={`pdp-acc-item ${openAcc === 'shipping' ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="pdp-acc-trigger"
                  onClick={() => setOpenAcc(openAcc === 'shipping' ? '' : 'shipping')}
                  aria-expanded={openAcc === 'shipping'}
                >
                  <span>{t.pdpAccordions.shipping}</span>
                  <ChevronDown size={15} className="pdp-acc-chevron" />
                </button>
                {openAcc === 'shipping' && (
                  <div className="pdp-acc-body">
                    <p className="pdp-acc-text">
                      {t.pdpShippingNote(item.leadTime?.[lang] || item.leadTime?.en || '3–6 weeks')}
                    </p>
                  </div>
                )}
              </div>

              {/* 3. Good to Know Before Ordering (Solid Wood Patina & Natural Variation) */}
              <div className={`pdp-acc-item ${openAcc === 'goodToKnow' ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="pdp-acc-trigger"
                  onClick={() => setOpenAcc(openAcc === 'goodToKnow' ? '' : 'goodToKnow')}
                  aria-expanded={openAcc === 'goodToKnow'}
                >
                  <span>{t.pdpAccordions.goodToKnow}</span>
                  <ChevronDown size={15} className="pdp-acc-chevron" />
                </button>
                {openAcc === 'goodToKnow' && (
                  <div className="pdp-acc-body">
                    <p className="pdp-acc-text">{t.pdpGoodToKnowIntro}</p>
                    <div className="pdp-patina-mini">
                      <span className="pdp-spec-k">{t.pdpPatinaLabel}</span>
                      <div className="pdp-patina-bar">
                        {['#D2B081', '#BC8348', '#9C5C2E'].map((hex, i) => (
                          <div key={hex} className="pdp-patina-stop">
                            <span className="pdp-patina-swatch" style={{ background: hex }} />
                            <span className="pdp-patina-stage">{t.pdpPatinaStages[i]}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 4. Care & 1-Year Warranty */}
              <div className={`pdp-acc-item ${openAcc === 'care' ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="pdp-acc-trigger"
                  onClick={() => setOpenAcc(openAcc === 'care' ? '' : 'care')}
                  aria-expanded={openAcc === 'care'}
                >
                  <span>{t.pdpAccordions.care}</span>
                  <ChevronDown size={15} className="pdp-acc-chevron" />
                </button>
                {openAcc === 'care' && (
                  <div className="pdp-acc-body">
                    <ul className="pdp-care-list">
                      {(t.pdpCareBullets || []).map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                    <p className="pdp-acc-note">{t.pdpWarrantyNote}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Discussion & Questions Section */}
      <ProductComments
        productId={item.id}
        productName={item.name}
        lang={lang}
        onNotify={onNotify}
        onOpenAuth={onOpenAuth}
      />

      {/* Related Pieces */}
      {related.length > 0 && (
        <section className="catalog-section">
          <div className="page-wrap">
            <div className="section-head">
              <span className="section-title-mono">{t.relatedHeading}</span>
              <span className="section-hint">{t.relatedHint}</span>
            </div>

            <div className="nn-product-grid">
              {related.map((rel) => (
                <ProductCard
                  key={rel.id}
                  item={rel}
                  lang={lang}
                  t={t}
                  isSaved={savedIds.includes(rel.id)}
                  angleIdx={angleMap[rel.id] ?? 0}
                  onSetAngle={onSetAngle}
                  onToggleSave={onToggleSave}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterStrip lang={lang} variant="centered" onNotify={onNotify} />

      {/* Fullscreen Carousel Lightbox */}
      {zoomOpen && currentSlide?.type === 'image' && (
        <div
          className="lightbox-backdrop"
          onClick={() => setZoomOpen(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setZoomOpen(false)}
            aria-label="Close fullscreen photo"
          >
            <X size={20} />
          </button>

          {totalSlides > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                onClick={(e) => {
                  e.stopPropagation()
                  prevSlide()
                }}
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                onClick={(e) => {
                  e.stopPropagation()
                  nextSlide()
                }}
                aria-label="Next photo"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <img
            src={currentSlide.src}
            alt={`${item.name} — ${currentSlide.label}`}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />

          {totalSlides > 1 && (
            <div className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
              <span>
                {String(safeIdx + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
              <span>·</span>
              <span>{currentSlide.label}</span>
            </div>
          )}
        </div>
      )}

      {/* Mobile Sticky Bottom Action Bar (<= 640px) */}
      <div className="pdp-mobile-sticky-bar" aria-label="Quick product actions">
        <div className="pdp-sticky-meta">
          <strong className="pdp-sticky-price">{item.price}</strong>
          <span className="pdp-sticky-finish">{selectedFinish.name}</span>
        </div>
        <div className="pdp-sticky-actions">
          <button
            type="button"
            className={`btn-card-save ${isSaved ? 'is-saved' : ''}`}
            onClick={() => onToggleSave(item.id)}
            aria-label={isSaved ? t.savedBtn : t.saveBtn}
          >
            {isSaved ? <Check size={15} /> : <Bookmark size={15} />}
          </button>
          <a
            href={buildWaLink(
              t.waSingleIntro(
                item,
                selectedFinish.name,
                getProductUrl(item.id),
                studio.brand
              ),
              studio.whatsappNumber
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-primary pdp-sticky-wa"
          >
            <MessageCircle size={15} />
            <span>{t.inquireBtn}</span>
          </a>
        </div>
      </div>
    </main>
  )
}
