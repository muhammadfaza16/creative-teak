import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Link2,
  Maximize2,
  MessageCircle,
  Play,
  X,
} from 'lucide-react'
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
  const related = publishedProducts.filter((p) => p.id !== item.id).slice(0, 3)

  const [selectedFinishId, setSelectedFinishId] = useState(item.defaultFinishId || 'natural')
  const [slideIdx, setSlideIdx] = useState(0)
  const [zoomOpen, setZoomOpen] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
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
          <Link to="/" className="breadcrumb-back">
            <ArrowLeft size={14} />
            <span>{t.home}</span>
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

              <div className="card-top-overlay">
                <span className="piece-code">{item.code}</span>
                {(item.badge?.[lang] || item.badge?.en) && (
                  <span className={`piece-badge tone-${item.badgeTone || 'chartreuse'}`}>
                    {item.badge[lang] || item.badge.en}
                  </span>
                )}
              </div>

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
              <span className="pdp-meta-code">{item.code}</span>
              <span className="pdp-meta-dot">·</span>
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

            {/* Numbered Construction Callouts (No Generic Browser Bullets) */}
            {highlights.length > 0 && (
              <div className="pdp-block">
                <div className="pdp-block-label">{t.highlightsLabel}</div>
                <ol className="pdp-numbered-list">
                  {highlights.map((line, idx) => (
                    <li key={line}>
                      <span className="pdp-num-idx">0{idx + 1}</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Architectural 2-Column Technical Specification Grid */}
            <div className="pdp-block">
              <div className="pdp-block-label">{t.specsHeading}</div>
              <div className="pdp-spec-grid">
                <div className="pdp-spec-cell">
                  <span className="pdp-spec-k">{t.specLabels.dimensions}</span>
                  <span className="pdp-spec-v">{item.dimensions}</span>
                </div>
                <div className="pdp-spec-cell">
                  <span className="pdp-spec-k">{t.specLabels.material}</span>
                  <span className="pdp-spec-v">{item.material?.[lang] || item.material?.en}</span>
                </div>
                <div className="pdp-spec-cell">
                  <span className="pdp-spec-k">{t.specLabels.finish}</span>
                  <span className="pdp-spec-v">{item.finish?.[lang] || item.finish?.en}</span>
                </div>
                <div className="pdp-spec-cell">
                  <span className="pdp-spec-k">{t.specLabels.hardware}</span>
                  <span className="pdp-spec-v">{item.hardware?.[lang] || item.hardware?.en}</span>
                </div>
                {(item.customSizing?.[lang] || item.customSizing?.en) && (
                  <div className="pdp-spec-cell">
                    <span className="pdp-spec-k">{t.specLabels.customSizing}</span>
                    <span className="pdp-spec-v">
                      {item.customSizing?.[lang] || item.customSizing?.en}
                    </span>
                  </div>
                )}
                {(item.care?.[lang] || item.care?.en) && (
                  <div className="pdp-spec-cell">
                    <span className="pdp-spec-k">{t.specLabels.care}</span>
                    <span className="pdp-spec-v">{item.care?.[lang] || item.care?.en}</span>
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

            <div className="related-grid">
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
