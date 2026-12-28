import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Bookmark,
  Check,
  Maximize2,
  MessageCircle,
  Play,
  X,
} from 'lucide-react'
import ProductCard from '../components/ProductCard'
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
}) {
  const { products, publishedProducts, categories, studio } = useStore()
  // Allow previewing even a draft product if navigated directly from Admin
  const item = products.find((p) => p.id === productId) || publishedProducts[0] || products[0]
  const category = categories.find((c) => c.slug === item.room)
  const related = publishedProducts.filter((p) => p.id !== item.id).slice(0, 3)

  const [selectedFinishId, setSelectedFinishId] = useState(item.defaultFinishId || 'honey')
  const [zoomOpen, setZoomOpen] = useState(false)
  const [showVideo, setShowVideo] = useState(false)

  useEffect(() => {
    setSelectedFinishId(item.defaultFinishId || 'honey')
    setZoomOpen(false)
    setShowVideo(false)
  }, [item.id, item.defaultFinishId])

  const angleIdx = angleMap[item.id] ?? 0
  const currentImg = item.images[angleIdx] || item.images[0] || { src: '/images/nightstand.jpg' }
  const isSaved = savedIds.includes(item.id)
  const selectedFinish =
    FINISH_SWATCHES.find((s) => s.id === selectedFinishId) || FINISH_SWATCHES[1]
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
          {/* Left: Visual Stage + Thumbnails + Optional Ambient Video + Fullscreen Zoom */}
          <div className="pdp-gallery">
            <div
              className="pdp-stage"
              onClick={() => {
                if (!showVideo) setZoomOpen(true)
              }}
            >
              {showVideo && item.videoUrl ? (
                <video
                  src={item.videoUrl}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="pdp-video-el"
                />
              ) : (
                <img src={currentImg.src} alt={item.name} />
              )}

              <div className="card-top-overlay">
                <span className="piece-code">{item.code}</span>
                {(item.badge?.[lang] || item.badge?.en) && (
                  <span className={`piece-badge tone-${item.badgeTone || 'chartreuse'}`}>
                    {item.badge[lang] || item.badge.en}
                  </span>
                )}
              </div>

              {!showVideo && (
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

            {(item.images.length > 1 || item.videoUrl) && (
              <div className="pdp-thumbs">
                {item.images.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    className={`pdp-thumb-btn ${!showVideo && angleIdx === idx ? 'is-active' : ''}`}
                    onClick={() => {
                      setShowVideo(false)
                      onSetAngle(item.id, idx)
                    }}
                  >
                    <img src={img.src} alt={`${item.name} — view ${idx + 1}`} />
                    <span className="pdp-thumb-label">
                      {img.label && t[img.label]
                        ? t[img.label]
                        : img.customLabel || `View ${idx + 1}`}
                    </span>
                  </button>
                ))}

                {item.videoUrl && (
                  <button
                    type="button"
                    className={`pdp-thumb-btn pdp-thumb-video ${showVideo ? 'is-active' : ''}`}
                    onClick={() => setShowVideo(true)}
                  >
                    <div className="pdp-video-thumb-box">
                      <Play size={20} />
                    </div>
                    <span className="pdp-thumb-label">{t.videoLabel}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right: Honest Specs, Interactive Finish Picker, Direct WA */}
          <div className="pdp-info">
            <div className="pdp-meta-top">
              {category && (
                <Link to={`/category/${category.slug}`} className="pdp-cat-chip">
                  {category.name[lang] || category.name.en}
                </Link>
              )}
              <span className="pdp-dim-pill">{item.dimensions}</span>
            </div>

            <h1 className="pdp-title">{item.name}</h1>
            <div className="pdp-price">{item.price}</div>
            <p className="pdp-desc">{item.note?.[lang] || item.note?.en}</p>

            {highlights.length > 0 && (
              <div className="pdp-block">
                <div className="pdp-block-label">{t.highlightsLabel}</div>
                <ul className="pdp-highlights">
                  {highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Interactive Timber Finish Selector (flows straight into WA message) */}
            <div className="pdp-block">
              <div className="pdp-block-label">
                {t.selectFinish} — <strong>{selectedFinish.name}</strong>
              </div>
              <div className="swatch-row">
                {FINISH_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.id}
                    type="button"
                    className={`swatch-chip ${selectedFinishId === swatch.id ? 'is-active' : ''}`}
                    onClick={() => setSelectedFinishId(swatch.id)}
                  >
                    <span
                      className="swatch-dot"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span>{swatch.name}</span>
                  </button>
                ))}
              </div>
              <p className="pdp-finish-note">{selectedFinish.note[lang]}</p>
            </div>

            {/* Direct WA Tunneling + Save Actions */}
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
                <MessageCircle size={16} />
                <span>{t.inquireBtn}</span>
              </a>

              <button
                type="button"
                className={`btn-outline pdp-save-btn ${isSaved ? 'is-saved-outline' : ''}`}
                onClick={() => onToggleSave(item.id)}
              >
                {isSaved ? <Check size={15} /> : <Bookmark size={15} />}
                <span>{isSaved ? t.savedBtn : t.saveBtn}</span>
              </button>
            </div>

            {/* Full Technical Spec Sheet */}
            <div className="pdp-block">
              <div className="pdp-block-label">{t.specsHeading}</div>
              <div className="sheet-specs" style={{ marginTop: 10 }}>
                <div className="spec-row-mini">
                  <span>{t.specLabels.dimensions}</span>
                  <span>{item.dimensions}</span>
                </div>
                <div className="spec-row-mini">
                  <span>{t.specLabels.material}</span>
                  <span>{item.material?.[lang] || item.material?.en}</span>
                </div>
                <div className="spec-row-mini">
                  <span>{t.specLabels.finish}</span>
                  <span>{item.finish?.[lang] || item.finish?.en}</span>
                </div>
                <div className="spec-row-mini">
                  <span>{t.specLabels.hardware}</span>
                  <span>{item.hardware?.[lang] || item.hardware?.en}</span>
                </div>
                <div className="spec-row-mini">
                  <span>{t.specLabels.leadTime}</span>
                  <span>{item.leadTime?.[lang] || item.leadTime?.en}</span>
                </div>
                {(item.customSizing?.[lang] || item.customSizing?.en) && (
                  <div className="spec-row-mini">
                    <span>{t.specLabels.customSizing}</span>
                    <span>{item.customSizing?.[lang] || item.customSizing?.en}</span>
                  </div>
                )}
                {(item.care?.[lang] || item.care?.en) && (
                  <div className="spec-row-mini">
                    <span>{t.specLabels.care}</span>
                    <span>{item.care?.[lang] || item.care?.en}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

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

      {/* Fullscreen Image Lightbox */}
      {zoomOpen && (
        <div className="lightbox-backdrop" onClick={() => setZoomOpen(false)}>
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setZoomOpen(false)}
            aria-label="Close fullscreen photo"
          >
            <X size={20} />
          </button>
          <img
            src={currentImg.src}
            alt={item.name}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  )
}
