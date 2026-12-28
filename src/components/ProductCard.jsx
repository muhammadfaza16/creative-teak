import { ArrowUpRight, Bookmark, Check, Eye, MessageCircle } from 'lucide-react'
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
  const hasMultipleAngles = item.images.length > 1
  const cat = categories.find((c) => c.slug === item.room)
  const roomLabel = cat ? cat.name[lang] || cat.name.en : item.room

  const handleCardClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    navigate(`/product/${item.id}`)
  }

  return (
    <article className="product-card product-card--clickable" onClick={handleCardClick}>
      <div
        className="card-media"
        onMouseEnter={() => {
          if (hasMultipleAngles) onSetAngle(item.id, 1)
        }}
        onMouseLeave={() => {
          if (hasMultipleAngles) onSetAngle(item.id, 0)
        }}
      >
        <SmartImage src={currentImg.src} alt={item.name} />
        <div className="card-top-overlay">
          <span className="piece-code">{item.code}</span>
          {(item.badge?.[lang] || item.badge?.en) && (
            <span className={`piece-badge tone-${item.badgeTone || 'chartreuse'}`}>
              {item.badge[lang] || item.badge.en}
            </span>
          )}
        </div>

        {hasMultipleAngles && (
          <div
            className="angle-toggle"
            onClick={(e) => e.stopPropagation()}
            role="group"
            aria-label="Toggle angle"
          >
            {item.images.map((img, idx) => (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                className={`angle-btn ${angleIdx === idx ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation()
                  onSetAngle(item.id, idx)
                }}
              >
                {img.label && t[img.label] ? t[img.label] : img.customLabel || `View ${idx + 1}`}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="card-body">
        <div>
          <div className="card-room-tag">
            <Link
              to={`/category/${item.room}`}
              className="card-room-link"
              onClick={(e) => e.stopPropagation()}
            >
              {roomLabel}
            </Link>
            <span> · {item.material?.[lang] || item.material?.en}</span>
          </div>

          <h2 className="card-title-wrap">
            <Link
              to={`/product/${item.id}`}
              className="card-title"
              onClick={(e) => e.stopPropagation()}
            >
              <span>{item.name}</span>
              <ArrowUpRight size={15} className="card-title-arrow" />
            </Link>
          </h2>

          <div className="card-price-row">
            <span className="card-dim">{item.dimensions}</span>
            <span className="card-price">{item.price}</span>
          </div>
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

          <button
            type="button"
            className={`btn-card-save ${isSaved ? 'is-saved' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              onToggleSave(item.id)
            }}
            aria-label={isSaved ? t.savedBtn : t.saveBtn}
            title={isSaved ? t.savedBtn : t.saveBtn}
          >
            {isSaved ? <Check size={13} /> : <Bookmark size={13} />}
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
