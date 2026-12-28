import {
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  MessageCircle,
} from 'lucide-react'
import SmartImage from './SmartImage'
import { useStore } from '../context/StoreContext'
import { buildWaLink, getProductUrl } from '../data/catalog'
import { Link, navigate } from '../utils/router'

export default function ProductCard({
  item,
  lang,
  t,
  isSaved,
  angleIdx,
  onSetAngle,
  onToggleSave,
  onQuickView,
}) {
  const { categories, studio } = useStore()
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

        {/* Subtle corner tag only — zero loud SaaS stickers */}
        <div className="card-top-overlay">
          <span className="piece-code">{item.code}</span>
          <button
            type="button"
            className={`card-float-save ${isSaved ? 'is-saved' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              onToggleSave(item.id)
            }}
            aria-label={isSaved ? t.savedBtn : t.saveBtn}
            title={isSaved ? t.savedBtn : t.saveBtn}
          >
            {isSaved ? <Check size={13} /> : <Bookmark size={13} />}
          </button>
        </div>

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

      {/* Frameless Editorial Metadata directly below image */}
      <div className="card-body">
        <div className="card-meta-top">
          <Link
            to={`/category/${item.room}`}
            className="card-room-link"
            onClick={(e) => e.stopPropagation()}
          >
            {roomLabel}
          </Link>
          <span className="card-dim">{item.dimensions}</span>
        </div>

        <div className="card-title-row">
          <h3 className="card-title-wrap">
            <Link
              to={`/product/${item.id}`}
              className="card-title"
              onClick={(e) => e.stopPropagation()}
            >
              <span>{item.name}</span>
              <ArrowUpRight size={14} className="card-title-arrow" />
            </Link>
          </h3>
          <span className="card-price">{item.price}</span>
        </div>

        <div className="card-actions" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="btn-card-inspect"
            onClick={(e) => {
              e.stopPropagation()
              onQuickView(item)
            }}
          >
            <Eye size={13} />
            <span>{t.quickViewBtn}</span>
          </button>

          <a
            href={buildWaLink(
              t.waSingleIntro(item, null, getProductUrl(item.id), studio.brand),
              studio.whatsappNumber
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-card-wa"
            onClick={(e) => e.stopPropagation()}
          >
            <MessageCircle size={13} />
            <span>WA</span>
          </a>
        </div>
      </div>
    </article>
  )
}
