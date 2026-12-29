import { useMemo, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { CATALOG_PAGE_COPY } from '../data/pagesData'

function parseIdrPrice(priceStr) {
  const digits = String(priceStr || '').replace(/[^\d]/g, '')
  return digits ? Number(digits) : 0
}

export default function CatalogPage({
  lang,
  t,
  savedIds,
  angleMap,
  onSetAngle,
  onToggleSave,
  onQuickView,
}) {
  const { publishedProducts, categories, studio } = useStore()
  const [selectedRoom, setSelectedRoom] = useState('all')
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const copy = CATALOG_PAGE_COPY[lang]

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base = publishedProducts.filter((item) => {
      if (selectedRoom !== 'all' && item.room !== selectedRoom) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.dimensions.toLowerCase().includes(q) ||
        item.room.toLowerCase().includes(q) ||
        (item.note?.[lang] || '').toLowerCase().includes(q)
      )
    })

    if (sortBy === 'price-asc') {
      return [...base].sort((a, b) => parseIdrPrice(a.price) - parseIdrPrice(b.price))
    }
    if (sortBy === 'price-desc') {
      return [...base].sort((a, b) => parseIdrPrice(b.price) - parseIdrPrice(a.price))
    }
    if (sortBy === 'name-asc') {
      return [...base].sort((a, b) => a.name.localeCompare(b.name))
    }
    return base
  }, [publishedProducts, selectedRoom, query, sortBy, lang])

  const resetAll = () => {
    setSelectedRoom('all')
    setQuery('')
    setSortBy('featured')
  }

  return (
    <main className="subpage-main">
      <section className="page-header-band">
        <div className="page-wrap">
          <span className="section-kicker">{copy.kicker}</span>
          <h1 className="page-title-serif">{copy.title}</h1>
          <p className="page-subtitle">{copy.subtitle}</p>
        </div>
      </section>

      <section className="catalog-section">
        <div className="page-wrap">
          {/* Clean Single-Row Filter & Sort Toolbar (temukangen.id /collections/all clarity) */}
          <div className="catalog-toolbar">
            <div className="filter-pills-row" role="tablist" aria-label="Filter by room">
              <button
                type="button"
                role="tab"
                aria-selected={selectedRoom === 'all'}
                className={`filter-pill ${selectedRoom === 'all' ? 'is-active' : ''}`}
                onClick={() => setSelectedRoom('all')}
              >
                {copy.allRooms} ({publishedProducts.length})
              </button>
              {categories.map((cat) => {
                const count = publishedProducts.filter((p) => p.room === cat.slug).length
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    role="tab"
                    aria-selected={selectedRoom === cat.slug}
                    className={`filter-pill ${selectedRoom === cat.slug ? 'is-active' : ''}`}
                    onClick={() => setSelectedRoom(cat.slug)}
                  >
                    {cat.name[lang] || cat.name.en} ({count})
                  </button>
                )
              })}
            </div>

            <div className="catalog-toolbar-right">
              <label className="catalog-search-box">
                <Search size={14} className="catalog-search-icon" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  aria-label={copy.searchPlaceholder}
                />
                {query && (
                  <button
                    type="button"
                    className="catalog-search-clear"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                  >
                    <X size={13} />
                  </button>
                )}
              </label>

              <div className="catalog-sort-wrap">
                <label htmlFor="catalog-sort" className="catalog-sort-label">
                  {copy.sortLabel}
                </label>
                <select
                  id="catalog-sort"
                  className="catalog-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">{copy.sortFeatured}</option>
                  <option value="price-asc">{copy.sortPriceAsc}</option>
                  <option value="price-desc">{copy.sortPriceDesc}</option>
                  <option value="name-asc">{copy.sortNameAsc}</option>
                </select>
              </div>

              <span className="catalog-result-count">{copy.showing(filteredProducts.length)}</span>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="catalog-empty-state">
              <h2>{copy.emptyTitle}</h2>
              <p>{copy.emptyBody}</p>
              <button type="button" className="btn-outline" onClick={resetAll}>
                {copy.resetFilters}
              </button>
            </div>
          ) : (
            <div className="card-grid">
              {filteredProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  lang={lang}
                  t={t}
                  isSaved={savedIds.includes(item.id)}
                  angleIdx={angleMap[item.id] ?? 0}
                  onSetAngle={onSetAngle}
                  onToggleSave={onToggleSave}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          )}

          {/* Subtle Trade / Spec Sheet Bar */}
          <div className="trade-note-bar">
            <span>{copy.tradeNote}</span>
            <a
              href={buildWaLink(
                lang === 'id'
                  ? `Halo ${studio.brand}, saya ingin meminta katalog PDF / spec sheet untuk kebutuhan proyek interior.`
                  : `Hi ${studio.brand}, I'd like to request a PDF catalog / trade spec sheet for an interior project.`,
                studio.whatsappNumber
              )}
              target="_blank"
              rel="noreferrer"
              className="trade-note-link"
            >
              <span>{copy.tradeCta}</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
