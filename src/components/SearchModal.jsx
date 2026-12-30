import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, BookOpen, Search, X } from 'lucide-react'
import SmartImage from './SmartImage'
import { useStore } from '../context/StoreContext'
import { FURNITURE_TYPES } from '../data/catalog'
import { JOURNAL_ARTICLES, NAV_COPY } from '../data/pagesData'
import { Link } from '../utils/router'

export default function SearchModal({ isOpen, lang, onClose }) {
  const { publishedProducts, categories } = useStore()
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const nav = NAV_COPY[lang]

  useEffect(() => {
    if (!isOpen) return
    setQuery('')
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  const q = query.trim().toLowerCase()

  const matchedProducts = useMemo(() => {
    if (!q) return publishedProducts.slice(0, 4)
    return publishedProducts
      .filter((p) => {
        return (
          p.name.toLowerCase().includes(q) ||
          p.room.toLowerCase().includes(q) ||
          (p.dimensions || '').toLowerCase().includes(q) ||
          (p.note?.[lang] || '').toLowerCase().includes(q)
        )
      })
      .slice(0, 6)
  }, [publishedProducts, q, lang])

  const matchedArticles = useMemo(() => {
    if (!q) return []
    return JOURNAL_ARTICLES.filter((a) => {
      return (
        (a.title?.[lang] || '').toLowerCase().includes(q) ||
        (a.excerpt?.[lang] || '').toLowerCase().includes(q)
      )
    })
  }, [q, lang])

  if (!isOpen) return null

  return (
    <div className="nn-search-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={nav.search}>
      <div className="nn-search-panel" onClick={(e) => e.stopPropagation()}>
        <div className="nn-search-input-row">
          <Search size={18} className="nn-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={nav.searchPlaceholder}
            className="nn-search-input"
          />
          {query && (
            <button
              type="button"
              className="nn-search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
          <button
            type="button"
            className="nn-search-close"
            onClick={onClose}
            aria-label={nav.closeMenu}
          >
            <X size={18} />
          </button>
        </div>

        <div className="nn-search-body">
          {/* Quick Type & Room Pills when input is empty */}
          {!q && (
            <div className="nn-search-shortcuts">
              <span className="nn-search-group-label">
                {lang === 'id' ? 'Jelajahi cepat' : 'Quick browse'}
              </span>
              <div className="nn-search-chip-row">
                {FURNITURE_TYPES.slice(0, 6).map((ft) => (
                  <Link
                    key={ft.slug}
                    to={`/type/${ft.slug}`}
                    className="nn-search-chip"
                    onClick={onClose}
                  >
                    {ft.name[lang] || ft.name.en}
                  </Link>
                ))}
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    className="nn-search-chip"
                    onClick={onClose}
                  >
                    {cat.name[lang] || cat.name.en}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Product Results */}
          <div className="nn-search-group">
            <div className="nn-search-group-head">
              <span className="nn-search-group-label">
                {q
                  ? lang === 'id'
                    ? `Produk (${matchedProducts.length})`
                    : `Furniture (${matchedProducts.length})`
                  : lang === 'id'
                    ? 'Pilihan populer'
                    : 'Popular pieces'}
              </span>
              <Link to="/catalog" className="nn-search-all-link" onClick={onClose}>
                <span>{nav.viewAllCatalog}</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {matchedProducts.length === 0 ? (
              <p className="nn-search-empty">
                {lang === 'id'
                  ? `Tidak ada produk yang cocok dengan "${query}".`
                  : `No pieces found for "${query}".`}
              </p>
            ) : (
              <div className="nn-search-product-grid">
                {matchedProducts.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.id}`}
                    className="nn-search-product-item"
                    onClick={onClose}
                  >
                    <div className="nn-search-thumb">
                      <SmartImage
                        src={item.images?.[0]?.src || '/images/nightstand.jpg'}
                        alt={item.name}
                        priority
                      />
                    </div>
                    <div className="nn-search-product-meta">
                      <strong>{item.name}</strong>
                      <span>{item.price}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Journal Results */}
          {matchedArticles.length > 0 && (
            <div className="nn-search-group">
              <span className="nn-search-group-label">
                {lang === 'id' ? 'Catatan & Panduan' : 'Journal & Guides'}
              </span>
              <div className="nn-search-article-list">
                {matchedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    to={`/journal/${art.slug}`}
                    className="nn-search-article-row"
                    onClick={onClose}
                  >
                    <BookOpen size={14} />
                    <span>{art.title[lang] || art.title.en}</span>
                    <ArrowRight size={13} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
