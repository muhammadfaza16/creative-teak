import { ArrowRight, Bookmark, Check, MessageCircle, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { buildWaLink, getProductUrl } from '../data/catalog'
import { navigate } from '../utils/router'

export default function QuickViewModal({
  item,
  lang,
  t,
  isSaved,
  angleIdx,
  onSetAngle,
  onToggleSave,
  onClose,
}) {
  const { studio } = useStore()
  if (!item) return null

  const currentImg = item.images[angleIdx] || item.images[0] || { src: '/images/nightstand.jpg' }

  const handleOpenFullPage = () => {
    onClose()
    navigate(`/product/${item.id}`)
  }

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <aside
        className="sheet-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`${t.quickViewBtn} — ${item.name}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-header">
          <span className="sheet-header-title">
            {t.quickViewBtn} · {item.code}
          </span>
          <button
            type="button"
            className="sheet-close"
            onClick={onClose}
            aria-label="Close quick view"
          >
            <X size={16} />
          </button>
        </div>

        <div className="sheet-body">
          <div className="sheet-hero-img">
            <img src={currentImg.src} alt={item.name} />
            {item.images.length > 1 && (
              <div className="angle-toggle">
                {item.images.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    className={`angle-btn ${angleIdx === idx ? 'is-active' : ''}`}
                    onClick={() => onSetAngle(item.id, idx)}
                  >
                    {img.label && t[img.label] ? t[img.label] : img.customLabel || `View ${idx + 1}`}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="sheet-details">
            <div className="sheet-title-row">
              <h2 className="sheet-title">{item.name}</h2>
              <span className="card-price">{item.price}</span>
            </div>
            <p className="sheet-note">{item.note?.[lang] || item.note?.en}</p>

            <div className="sheet-specs">
              <div className="spec-row-mini">
                <span>{t.specLabels.dimensions}</span>
                <span>{item.dimensions}</span>
              </div>
              <div className="spec-row-mini">
                <span>{t.specLabels.material}</span>
                <span>{item.material?.[lang] || item.material?.en}</span>
              </div>
              <div className="spec-row-mini">
                <span>{t.specLabels.leadTime}</span>
                <span>{item.leadTime?.[lang] || item.leadTime?.en}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn-full-page-extend"
              onClick={handleOpenFullPage}
            >
              <span>{t.fullPageBtn}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="sheet-footer">
          <button
            type="button"
            className={`btn-card-save ${isSaved ? 'is-saved' : ''}`}
            onClick={() => onToggleSave(item.id)}
          >
            {isSaved ? <Check size={14} /> : <Bookmark size={14} />}
            <span>{isSaved ? t.savedBtn : t.saveBtn}</span>
          </button>

          <a
            href={buildWaLink(
              t.waSingleIntro(item, null, getProductUrl(item.id), studio.brand),
              studio.whatsappNumber
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <MessageCircle size={15} />
            <span>{t.inquireBtn}</span>
          </a>
        </div>
      </aside>
    </div>
  )
}
