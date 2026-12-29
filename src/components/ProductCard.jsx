import { Bookmark, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import SmartImage from './SmartImage'
import { useStore } from '../context/StoreContext'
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
    <article className="product-card product-card--clickable" onClick={handleCardClick}>
      <div className="card-media">
        <SmartImage src={currentImg.src} alt={item.name} />

        {/* Single quiet hover bookmark — zero visual clutter over product photos */}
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

      {/* Proper Pareto Hierarchy: Bold Title -> Crisp Price -> Whisper Supporting Spec */}
      <div className="card-body">
        <h3 className="card-title-wrap">
          <Link
            to={`/product/${item.id}`}
            className="card-title"
            onClick={(e) => e.stopPropagation()}
          >
            {item.name}
          </Link>
        </h3>

        <span className="card-price">{item.price}</span>

        <div className="card-meta-line">
          <span>{roomLabel}</span>
          {item.dimensions && (
            <>
              <span className="card-meta-sep">·</span>
              <span>{item.dimensions.split(' · ')[0]}</span>
            </>
          )}
        </div>
      </div>
    </article>
  )
}
