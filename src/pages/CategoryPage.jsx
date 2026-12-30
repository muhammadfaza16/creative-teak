import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import NewsletterStrip from '../components/NewsletterStrip'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import { FURNITURE_TYPES, buildWaLink, getPrimaryTypeSlug } from '../data/catalog'
import { CATALOG_PAGE_COPY } from '../data/pagesData'
import { Link } from '../utils/router'

function parseIdrPrice(priceStr) {
  const digits = String(priceStr || '').replace(/[^\d]/g, '')
  return digits ? Number(digits) : 0
}

export default function CategoryPage({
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
  const { categories, publishedProducts, studio } = useStore()
  const [typeFilter, setTypeFilter] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const copy = CATALOG_PAGE_COPY[lang]

  const category = categories.find((c) => c.slug === slug) || categories[0]
  const baseItems = publishedProducts.filter((p) => p.room === category.slug)
  const otherCategories = categories.filter((c) => c.slug !== category.slug)
  const catName = category.name[lang] || category.name.en

  const availableTypes = useMemo(() => {
    const typeSet = new Set(baseItems.map((i) => getPrimaryTypeSlug(i)))
    return FURNITURE_TYPES.filter((ft) => !ft.isCurated && typeSet.has(ft.slug))
  }, [baseItems])

  const items = useMemo(() => {
    const filtered =
      typeFilter === 'all'
        ? baseItems
        : baseItems.filter((p) => getPrimaryTypeSlug(p) === typeFilter)

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => parseIdrPrice(a.price) - parseIdrPrice(b.price))
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => parseIdrPrice(b.price) - parseIdrPrice(a.price))
    }
    if (sortBy === 'name-asc') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name))
    }
    return filtered
  }, [baseItems, typeFilter, sortBy])

  return (
    <main className="subpage-main">
      {/* Clean Nichinichi Collection Banner */}
      <section className="nn-collection-banner">
        <div className="page-wrap">
          <div className="breadcrumb-row">
            <Link to="/catalog" className="breadcrumb-back">
              <ArrowLeft size={14} />
              <span>{lang === 'id' ? 'Semua Katalog' : 'All Furniture'}</span>
            </Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{catName}</span>
          </div>

          <h1 className="nn-collection-title">{catName}</h1>
          <p className="nn-collection-desc">{category.desc[lang] || category.desc.en}</p>

          <div className="nn-type-pills" role="navigation" aria-label="Switch room">
            <Link to="/catalog" className="nn-filter-pill">
              {lang === 'id' ? 'Semua' : 'All'}
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className={`nn-filter-pill ${c.slug === category.slug ? 'is-active' : ''}`}
              >
                {c.name[lang] || c.name.en}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Toolbar + Clean 4-Column Product Grid */}
      <section className="nn-collection-body">
        <div className="page-wrap">
          <div className="nn-toolbar">
            <div className="nn-toolbar-left">
              <span className="nn-toolbar-label">Filter:</span>
              <select
                className="nn-toolbar-select"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                aria-label={lang === 'id' ? 'Filter tipe' : 'Filter by type'}
              >
                <option value="all">
                  {lang === 'id' ? 'Semua tipe' : 'All types'}
                </option>
                {availableTypes.map((ft) => (
                  <option key={ft.slug} value={ft.slug}>
                    {ft.name[lang] || ft.name.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="nn-toolbar-right">
              <label htmlFor="cat-sort" className="nn-toolbar-label">
                {copy.sortLabel}:
              </label>
              <select
                id="cat-sort"
                className="nn-toolbar-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">{copy.sortFeatured}</option>
                <option value="price-asc">{copy.sortPriceAsc}</option>
                <option value="price-desc">{copy.sortPriceDesc}</option>
                <option value="name-asc">{copy.sortNameAsc}</option>
              </select>
              <span className="nn-toolbar-count">{copy.showing(items.length)}</span>
            </div>
          </div>

          {items.length === 0 ? (
            <div className="empty-cat-card">{t.emptyCategory}</div>
          ) : (
            <div className="nn-product-grid">
              {items.map((item) => (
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

          {/* Calm Bespoke Room Banner */}
          <div className="bespoke-strip">
            <div className="bespoke-strip-copy">
              <span className="nn-eyebrow">
                {lang === 'id' ? 'CUSTOM UKURAN' : 'CUSTOM SIZING'}
              </span>
              <h2 className="bespoke-strip-title">{t.customRoomTitle(catName)}</h2>
              <p className="bespoke-strip-body">{t.customRoomBody}</p>
            </div>
            <div className="bespoke-strip-actions">
              <Link to="/custom" className="nn-btn-outline">
                <span>{lang === 'id' ? 'Isi Brief Custom' : 'Custom Brief'}</span>
                <ArrowRight size={14} />
              </Link>
              <a
                href={buildWaLink(t.waCategoryCustom(catName, studio.brand), studio.whatsappNumber)}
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

      {/* Other Categories Strip */}
      <section className="other-rooms-band">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="nn-eyebrow">
                {lang === 'id' ? 'RUANGAN LAIN' : 'MORE SPACES'}
              </span>
              <h2 className="nn-section-heading">{t.otherRooms}</h2>
            </div>
          </div>

          <div className="other-cat-clean-grid">
            {otherCategories.map((cat) => {
              const count = publishedProducts.filter((p) => p.room === cat.slug).length
              return (
                <Link key={cat.slug} to={`/category/${cat.slug}`} className="other-cat-clean-card">
                  <div className="other-cat-clean-thumb">
                    <img src={cat.cover} alt={cat.name[lang] || cat.name.en} />
                  </div>
                  <div className="other-cat-clean-meta">
                    <h3>{cat.name[lang] || cat.name.en}</h3>
                    <span>
                      {String(count).padStart(2, '0')}{' '}
                      {count === 1 ? t.pieceSingle : t.piecesUnit}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <NewsletterStrip lang={lang} variant="centered" onNotify={onNotify} />
    </main>
  )
}
