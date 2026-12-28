import { MessageCircle, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { navigate } from '../utils/router'

export default function SavedDrawer({
  isOpen,
  items,
  t,
  onToggleSave,
  onClear,
  onClose,
}) {
  const { studio } = useStore()
  if (!isOpen) return null

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <aside
        className="sheet-panel"
        role="dialog"
        aria-modal="true"
        aria-label={t.drawerTitle}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-header">
          <span className="sheet-header-title">
            {t.drawerTitle} ({items.length})
          </span>
          <button
            type="button"
            className="sheet-close"
            onClick={onClose}
            aria-label="Close saved list"
          >
            <X size={16} />
          </button>
        </div>

        <div className="sheet-body">
          {items.length === 0 ? (
            <div style={{ padding: 28, color: 'var(--ink-muted)', lineHeight: 1.6 }}>
              {t.drawerEmpty}
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="saved-item-row">
                <img
                  src={(item.images[0] || {}).src || '/images/nightstand.jpg'}
                  alt={item.name}
                  className="saved-item-thumb"
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    onClose()
                    navigate(`/product/${item.id}`)
                  }}
                />
                <div>
                  <button
                    type="button"
                    className="saved-item-name"
                    style={{ textAlign: 'left' }}
                    onClick={() => {
                      onClose()
                      navigate(`/product/${item.id}`)
                    }}
                  >
                    {item.name}
                  </button>
                  <div className="saved-item-meta">
                    {item.code} · {item.dimensions} · {item.price}
                  </div>
                </div>
                <button
                  type="button"
                  className="sheet-close"
                  onClick={() => onToggleSave(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  <X size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="sheet-footer">
            <button type="button" className="btn-outline" onClick={onClear}>
              {t.drawerClear}
            </button>
            <a
              href={buildWaLink(t.waMultiIntro(items, studio.brand), studio.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <MessageCircle size={15} />
              <span>{t.drawerSendAll}</span>
            </a>
          </div>
        )}
      </aside>
    </div>
  )
}
