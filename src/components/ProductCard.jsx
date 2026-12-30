import { Bookmark, Check, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import SmartImage from './SmartImage'
import { useStore } from '../context/StoreContext'
import { FINISH_SWATCHES } from '../data/catalog'
import { REVIEWS_DATA } from '../data/pagesData'
import { Link, navigate } from '../utils/router'

export default function ProductCard({
  item,
  lang,
  t,
  isSaved,
  angleIdx,
  onSetAngle,
  onToggleSave,
}) {
  const { categories } = useStore()
  const currentImg = item.images[angleIdx] || item.images[0] || { src: '/images/nightstand.jpg' }
  const totalImages = item.images.length
  const hasMultipleAngles = totalImages > 1
  const cat = categories.find((c) => c.slug === item.room)
  const roomLabel = cat ? cat.name[lang] || cat.name.en : item.room
  const productReviews = REVIEWS_DATA.filter((r) => r.productId === item.id)

  const handleCardClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    navigate(`/product/${item.id}`)
  }

  const stepAngle = (e, dir) => {
    e.stopPropagation()
    const next = ((angleIdx + dir) % totalImages + totalImages) % totalImages
    onSetAngle(item.id, next)
  }

  return (
    <article className="product-card product-card--clickable nn-product-card" onClick={handleCardClick}>
      <div className="card-media nn-card-media">
        <SmartImage src={currentImg.src} alt={item.name} />

        {/* Single quiet hover bookmark */}
        <button
          type="button"
          className={`card-float-save card-hover-save ${isSaved ? 'is-saved' : ''}`}
          onClick={(e) => {
            e.stopPropagation()
            onToggleSave(item.id)
          }}
          aria-label={isSaved ? t.savedBtn : t.saveBtn}
          title={isSaved ? t.savedBtn : t.saveBtn}
        >
          {isSaved ? <Check size={13} /> : <Bookmark size={13} />}
        </button>

        {hasMultipleAngles && (
          <>
            <button
              type="button"
              className="card-arrow-btn card-arrow-prev"
              onClick={(e) => stepAngle(e, -1)}
              aria-label="Previous photo"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              className="card-arrow-btn card-arrow-next"
              onClick={(e) => stepAngle(e, 1)}
              aria-label="Next photo"
            >
              <ChevronRight size={15} />
            </button>

            <div className="card-slide-dots" onClick={(e) => e.stopPropagation()}>
              {item.images.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  className={`card-slide-dot ${angleIdx === idx ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    onSetAngle(item.id, idx)
                  }}
                  aria-label={`Photo ${idx + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Nichinichi-aligned card body: Title -> Rating (if reviewed) -> Price -> Full-Width Outlined Action */}
      <div className="card-body nn-card-body">
        <div className="nn-card-info">
          <h3 className="card-title-wrap">
            <Link
              to={`/product/${item.id}`}
              className="card-title nn-card-title"
              onClick={(e) => e.stopPropagation()}
            >
              {item.name}
            </Link>
          </h3>

          {productReviews.length > 0 && (
            <div className="nn-card-rating" aria-label="5 out of 5 stars">
              <span className="nn-card-stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={11} fill="currentColor" />
                ))}
              </span>
              <span className="nn-card-rev-count">
                ({productReviews.length})
              </span>
            </div>
          )}

          <span className="card-price nn-card-price">{item.price}</span>

          <div className="card-meta-line">
            <span>{roomLabel}</span>
            {item.dimensions && (
              <>
                <span className="card-meta-sep">·</span>
                <span>{item.dimensions.split(' · ')[0]}</span>
              </>
            )}
          </div>

          {/* Whisper-quiet wood finish dots */}
          <div
            className="nn-card-swatches"
            aria-label={lang === 'id' ? '7 pilihan warna kayu' : '7 wood finish options'}
          >
            {FINISH_SWATCHES.slice(0, 5).map((sw) => (
              <span
                key={sw.id}
                className="nn-card-swatch-dot"
                style={{ backgroundColor: sw.hex }}
                title={sw.name}
              />
            ))}
            <span className="nn-card-swatch-more">
              +{FINISH_SWATCHES.length - 5}
            </span>
          </div>
        </div>

        <Link
          to={`/product/${item.id}`}
          className="nn-card-choose-btn"
          onClick={(e) => e.stopPropagation()}
        >
          {lang === 'id' ? 'Pilih opsi & detail' : 'Choose options'}
        </Link>
      </div>
    </article>
  )
}
