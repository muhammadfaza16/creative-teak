import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react'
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
      {/* Compact Architectural Category Header */}
      <section className="cat-hero-band">
        <div className="page-wrap">
          <div className="breadcrumb-row">
            <Link to="/" className="breadcrumb-back">
              <ArrowLeft size={14} />
              <span>{t.backToCatalog}</span>
            </Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{catName}</span>
          </div>

          <div className="cat-hero-inner">
            <div>
              <span className={`category-pill-inline tone-${category.tone}`}>
                {category.code} · {String(items.length).padStart(2, '0')}{' '}
                {items.length === 1 ? t.pieceSingle : t.piecesUnit}
              </span>
              <h1 className="cat-hero-title">{catName}</h1>
              <p className="cat-hero-desc">{category.desc[lang] || category.desc.en}</p>
            </div>

            <div className="cat-quick-switch" role="navigation" aria-label="Switch category">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  className={`cat-switch-chip ${c.slug === category.slug ? 'is-active' : ''}`}
                >
                  {c.name[lang] || c.name.en}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Products + Bespoke Custom Inquiry Card */}
      <section className="catalog-section">
        <div className="page-wrap">
          <div className="section-head">
            <span className="section-title-mono">
              <span>{catName}</span>
              <span className="section-count-tag">
                {String(items.length).padStart(2, '0')}{' '}
                {items.length === 1 ? t.pieceSingle : t.piecesUnit}
              </span>
            </span>
            <span className="section-hint">{t.indexHint}</span>
          </div>

          <div className="cat-items-grid">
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

            {/* Dedicated Bespoke Room Inquiry Card right next to pieces */}
            <div className="custom-room-card">
              <div className="craft-top">
                <span>CUSTOM STUDIO</span>
                <span>± CM</span>
              </div>
              <div>
                <h2 className="custom-room-title">{t.customRoomTitle(catName)}</h2>
                <p className="custom-room-body">{t.customRoomBody}</p>
              </div>
              <a
                href={buildWaLink(t.waCategoryCustom(catName, studio.brand), studio.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <MessageCircle size={15} />
                <span>{t.customRoomCta}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Other Categories Strip */}
      <section className="categories-section">
        <div className="page-wrap">
          <div className="section-head">
            <span className="section-title-mono">{t.otherRooms}</span>
            <span className="section-hint">{t.roomsHint}</span>
          </div>

          <div className="other-cat-grid">
            {otherCategories.map((cat) => {
              const count = publishedProducts.filter((p) => p.room === cat.slug).length
              return (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className="category-card category-card--compact"
                >
                  <div className="category-thumb category-thumb--sm">
                    <img src={cat.cover} alt={cat.name[lang] || cat.name.en} />
                    <span className={`category-pill tone-${cat.tone}`}>{cat.code}</span>
                  </div>
                  <div className="category-card-body">
                    <div className="category-card-top">
                      <h3 className="category-card-title">{cat.name[lang] || cat.name.en}</h3>
                      <span className="category-count">
                        {String(count).padStart(2, '0')}{' '}
                        {count === 1 ? t.pieceSingle : t.piecesUnit}
                      </span>
                    </div>
                    <span className="category-card-link">
                      <span>{t.openCategory}</span>
                      <ArrowRight size={14} />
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
