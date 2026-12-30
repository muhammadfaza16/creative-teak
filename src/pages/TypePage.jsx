import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import NewsletterStrip from '../components/NewsletterStrip'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import { FURNITURE_TYPES, buildWaLink, getProductsByType } from '../data/catalog'
import { CATALOG_PAGE_COPY } from '../data/pagesData'
import { Link } from '../utils/router'

function parseIdrPrice(priceStr) {
  const digits = String(priceStr || '').replace(/[^\d]/g, '')
  return digits ? Number(digits) : 0
}

export default function TypePage({
  slug,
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
  const [roomFilter, setRoomFilter] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const copy = CATALOG_PAGE_COPY[lang]

  const currentType =
    FURNITURE_TYPES.find((ft) => ft.slug === slug) || FURNITURE_TYPES[0]
  const typeName = currentType.name[lang] || currentType.name.en

  const baseItems = useMemo(
    () => getProductsByType(publishedProducts, currentType.slug),
    [publishedProducts, currentType.slug]
  )

  const filteredItems = useMemo(() => {
    const byRoom =
      roomFilter === 'all'
        ? baseItems
        : baseItems.filter((item) => item.room === roomFilter)

    if (sortBy === 'price-asc') {
      return [...byRoom].sort((a, b) => parseIdrPrice(a.price) - parseIdrPrice(b.price))
    }
    if (sortBy === 'price-desc') {
      return [...byRoom].sort((a, b) => parseIdrPrice(b.price) - parseIdrPrice(a.price))
    }
    if (sortBy === 'name-asc') {
      return [...byRoom].sort((a, b) => a.name.localeCompare(b.name))
    }
    return byRoom
  }, [baseItems, roomFilter, sortBy])

  const availableRooms = useMemo(() => {
    const roomSet = new Set(baseItems.map((i) => i.room))
    return categories.filter((c) => roomSet.has(c.slug))
  }, [baseItems, categories])

  return (
    <main className="subpage-main">
      {/* Clean Nichinichi Collection Banner (Simple Left-Aligned Serif H1 on Cream) */}
      <section className="nn-collection-banner">
        <div className="page-wrap">
          <div className="breadcrumb-row">
            <Link to="/catalog" className="breadcrumb-back">
              <ArrowLeft size={14} />
              <span>{lang === 'id' ? 'Semua Katalog' : 'All Furniture'}</span>
            </Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{typeName}</span>
          </div>

          <h1 className="nn-collection-title">{typeName}</h1>
          <p className="nn-collection-desc">
            {currentType.desc[lang] || currentType.desc.en}
          </p>

          {/* Horizontal Type Switcher Pills */}
          <div className="nn-type-pills" role="navigation" aria-label="Switch furniture type">
            <Link to="/catalog" className="nn-filter-pill">
              {lang === 'id' ? 'Semua' : 'All'}
            </Link>
            {FURNITURE_TYPES.map((ft) => (
              <Link
                key={ft.slug}
                to={`/type/${ft.slug}`}
                className={`nn-filter-pill ${ft.slug === currentType.slug ? 'is-active' : ''}`}
              >
                {ft.name[lang] || ft.name.en}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Nichinichi Filter/Sort Toolbar + 4-Column Product Grid */}
      <section className="nn-collection-body">
        <div className="page-wrap">
          <div className="nn-toolbar">
            <div className="nn-toolbar-left">
              <span className="nn-toolbar-label">
                {lang === 'id' ? 'Filter:' : 'Filter:'}
              </span>
              <select
                className="nn-toolbar-select"
                value={roomFilter}
                onChange={(e) => setRoomFilter(e.target.value)}
                aria-label={lang === 'id' ? 'Filter ruangan' : 'Filter by room'}
              >
                <option value="all">
                  {lang === 'id' ? 'Semua ruangan' : 'All rooms'}
                </option>
                {availableRooms.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name[lang] || cat.name.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="nn-toolbar-right">
              <label htmlFor="type-sort" className="nn-toolbar-label">
                {lang === 'id' ? 'Urutkan:' : 'Sort by:'}
              </label>
              <select
                id="type-sort"
                className="nn-toolbar-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">{copy.sortFeatured}</option>
                <option value="price-asc">{copy.sortPriceAsc}</option>
                <option value="price-desc">{copy.sortPriceDesc}</option>
                <option value="name-asc">{copy.sortNameAsc}</option>
              </select>
              <span className="nn-toolbar-count">
                {copy.showing(filteredItems.length)}
              </span>
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="catalog-empty-state">
              <h2>{copy.emptyTitle}</h2>
              <p>{copy.emptyBody}</p>
              <button
                type="button"
                className="nn-btn-outline"
                onClick={() => setRoomFilter('all')}
              >
                {copy.resetFilters}
              </button>
            </div>
          ) : (
            <div className="nn-product-grid">
              {filteredItems.map((item) => (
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

          {/* Custom Sizing Strip */}
          <div className="bespoke-strip">
            <div className="bespoke-strip-copy">
              <span className="nn-eyebrow">
                {lang === 'id' ? 'CUSTOM UKURAN' : 'CUSTOM SIZING'}
              </span>
              <h2 className="bespoke-strip-title">{t.customRoomTitle(typeName)}</h2>
              <p className="bespoke-strip-body">{t.customRoomBody}</p>
            </div>
            <div className="bespoke-strip-actions">
              <Link to="/custom" className="nn-btn-outline">
                <span>{lang === 'id' ? 'Isi Brief Custom' : 'Custom Brief'}</span>
                <ArrowRight size={14} />
              </Link>
              <a
                href={buildWaLink(t.waCategoryCustom(typeName, studio.brand), studio.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="nn-btn-solid"
              >
                <span>{t.customRoomCta}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <NewsletterStrip lang={lang} variant="centered" onNotify={onNotify} />
    </main>
  )
}
