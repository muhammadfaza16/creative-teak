import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { Link } from '../utils/router'

export default function CategoryPage({
  slug,
  lang,
  t,
  savedIds,
  angleMap,
  onSetAngle,
  onToggleSave,
  onQuickView,
}) {
  const { categories, publishedProducts, studio } = useStore()
  const category = categories.find((c) => c.slug === slug) || categories[0]
  const items = publishedProducts.filter((p) => p.room === category.slug)
  const otherCategories = categories.filter((c) => c.slug !== category.slug)
  const catName = category.name[lang] || category.name.en

  return (
    <main className="subpage-main">
      {/* Clean Architectural Category Header */}
      <section className="page-header-band">
        <div className="page-wrap">
          <div className="breadcrumb-row">
            <Link to="/catalog" className="breadcrumb-back">
              <ArrowLeft size={14} />
              <span>{lang === 'id' ? 'Semua Katalog' : 'All Catalog'}</span>
            </Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{catName}</span>
          </div>

          <div className="page-header-split">
            <div>
              <span className="section-kicker">
                {category.code} · {String(items.length).padStart(2, '0')}{' '}
                {items.length === 1 ? t.pieceSingle : t.piecesUnit}
              </span>
              <h1 className="page-title-serif">{catName}</h1>
              <p className="page-subtitle">{category.desc[lang] || category.desc.en}</p>
            </div>

            <div className="filter-pills-row" role="navigation" aria-label="Switch category">
              <Link to="/catalog" className="filter-pill">
                {lang === 'id' ? 'Semua' : 'All'}
              </Link>
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  className={`filter-pill ${c.slug === category.slug ? 'is-active' : ''}`}
                >
                  {c.name[lang] || c.name.en}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clean 4-Column Product Grid */}
      <section className="catalog-section">
        <div className="page-wrap">
          <div className="card-grid" style={{ paddingTop: '32px' }}>
            {items.length === 0 ? (
              <div className="empty-cat-card">{t.emptyCategory}</div>
            ) : (
              items.map((item) => (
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
              ))
            )}
          </div>

          {/* Calm Bespoke Room Banner */}
          <div className="bespoke-strip">
            <div className="bespoke-strip-copy">
              <span className="section-kicker">
                {lang === 'id' ? 'Custom ukuran' : 'Custom sizing'}
              </span>
              <h2 className="bespoke-strip-title">{t.customRoomTitle(catName)}</h2>
              <p className="bespoke-strip-body">{t.customRoomBody}</p>
            </div>
            <div className="bespoke-strip-actions">
              <Link to="/custom" className="btn-outline">
                <span>{lang === 'id' ? 'Isi Brief Custom' : 'Custom Brief'}</span>
                <ArrowRight size={14} />
              </Link>
              <a
                href={buildWaLink(t.waCategoryCustom(catName, studio.brand), studio.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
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
              <span className="section-kicker">
                {lang === 'id' ? 'Ruangan lain' : 'More spaces'}
              </span>
              <h2 className="section-title-display">{t.otherRooms}</h2>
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
    </main>
  )
}
