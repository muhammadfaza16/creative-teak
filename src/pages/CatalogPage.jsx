import { useMemo, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import NewsletterStrip from '../components/NewsletterStrip'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import { FURNITURE_TYPES, buildWaLink, getPrimaryTypeSlug } from '../data/catalog'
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
  onNotify,
}) {
  const { publishedProducts, categories, studio } = useStore()
  const [selectedRoom, setSelectedRoom] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const copy = CATALOG_PAGE_COPY[lang]

  const nonCuratedTypes = useMemo(
    () => FURNITURE_TYPES.filter((ft) => !ft.isCurated),
    []
  )

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base = publishedProducts.filter((item) => {
      if (selectedRoom !== 'all' && item.room !== selectedRoom) return false
      if (selectedType !== 'all' && getPrimaryTypeSlug(item) !== selectedType) return false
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
  }, [publishedProducts, selectedRoom, selectedType, query, sortBy, lang])

  const resetAll = () => {
    setSelectedRoom('all')
    setSelectedType('all')
    setQuery('')
    setSortBy('featured')
  }

  return (
    <main className="subpage-main">
      {/* Clean Nichinichi Collection Banner */}
      <section className="nn-collection-banner">
        <div className="page-wrap">
          <span className="nn-eyebrow">{copy.kicker}</span>
          <h1 className="nn-collection-title">{copy.title}</h1>
          <p className="nn-collection-desc">{copy.subtitle}</p>
        </div>
      </section>

      <section className="nn-collection-body">
        <div className="page-wrap">
          {/* Nichinichi Horizontal Filter + Sort Toolbar */}
          <div className="nn-toolbar">
            <div className="nn-toolbar-left">
              <span className="nn-toolbar-label">Filter:</span>

              <select
                className="nn-toolbar-select"
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e.target.value)}
                aria-label={lang === 'id' ? 'Filter ruangan' : 'Filter by room'}
              >
                <option value="all">
                  {lang === 'id' ? 'Semua ruangan' : 'All rooms'}
                </option>
                {categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name[lang] || cat.name.en}
                  </option>
                ))}
              </select>

              <select
                className="nn-toolbar-select"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                aria-label={lang === 'id' ? 'Filter tipe' : 'Filter by type'}
              >
                <option value="all">
                  {lang === 'id' ? 'Semua tipe' : 'All types'}
                </option>
                {nonCuratedTypes.map((ft) => (
                  <option key={ft.slug} value={ft.slug}>
                    {ft.name[lang] || ft.name.en}
                  </option>
                ))}
              </select>

              <label className="nn-toolbar-search">
                <Search size={13} />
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
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                  >
                    <X size={12} />
                  </button>
                )}
              </label>
            </div>

            <div className="nn-toolbar-right">
              <label htmlFor="catalog-sort" className="nn-toolbar-label">
                {copy.sortLabel}:
              </label>
              <select
                id="catalog-sort"
                className="nn-toolbar-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">{copy.sortFeatured}</option>
                <option value="price-asc">{copy.sortPriceAsc}</option>
                <option value="price-desc">{copy.sortPriceDesc}</option>
                <option value="name-asc">{copy.sortNameAsc}</option>
              </select>

              <span className="nn-toolbar-count">{copy.showing(filteredProducts.length)}</span>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="catalog-empty-state">
              <h2>{copy.emptyTitle}</h2>
              <p>{copy.emptyBody}</p>
              <button type="button" className="nn-btn-outline" onClick={resetAll}>
                {copy.resetFilters}
              </button>
            </div>
          ) : (
            <div className="nn-product-grid">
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

      <NewsletterStrip lang={lang} variant="centered" onNotify={onNotify} />
    </main>
  )
}
