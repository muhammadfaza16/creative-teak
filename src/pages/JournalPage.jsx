import { ArrowLeft, ArrowRight, Clock } from 'lucide-react'
import NewsletterStrip from '../components/NewsletterStrip'
import ProductCard from '../components/ProductCard'
import SmartImage from '../components/SmartImage'
import { useStore } from '../context/StoreContext'
import { JOURNAL_ARTICLES, JOURNAL_PAGE_COPY } from '../data/pagesData'
import { Link } from '../utils/router'

export default function JournalPage({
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
  const { publishedProducts } = useStore()
  const copy = JOURNAL_PAGE_COPY[lang]

  if (slug) {
    const article =
      JOURNAL_ARTICLES.find((a) => a.slug === slug) || JOURNAL_ARTICLES[0]
    const sections = article.sections[lang] || article.sections.en
    const relatedProducts = (article.relatedProductIds || [])
      .map((id) => publishedProducts.find((p) => p.id === id))
      .filter(Boolean)

    return (
      <main className="subpage-main">
        <article className="nn-article-detail">
          <div className="page-wrap nn-article-detail-wrap">
            <Link to="/journal" className="breadcrumb-back">
              <ArrowLeft size={14} />
              <span>{copy.backToJournal}</span>
            </Link>

            <header className="nn-article-detail-head">
              <div className="nn-article-meta-row">
                <span className="nn-eyebrow">
                  {article.category[lang] || article.category.en}
                </span>
                <span className="nn-article-meta-dot">·</span>
                <span className="nn-article-meta-time">
                  <Clock size={12} />
                  {article.readTime[lang] || article.readTime.en}
                </span>
                <span className="nn-article-meta-dot">·</span>
                <span>{article.date}</span>
              </div>

              <h1 className="nn-article-detail-title">
                {article.title[lang] || article.title.en}
              </h1>
              <p className="nn-article-detail-excerpt">
                {article.excerpt[lang] || article.excerpt.en}
              </p>
            </header>

            <div className="nn-article-detail-hero">
              <SmartImage
                src={article.image}
                alt={article.title[lang] || article.title.en}
                priority
              />
            </div>

            <div className="nn-article-detail-body">
              {sections.map((sec) => (
                <section key={sec.heading} className="nn-article-sec">
                  <h2>{sec.heading}</h2>
                  <p>{sec.body}</p>
                </section>
              ))}
            </div>
          </div>
        </article>

        {relatedProducts.length > 0 && (
          <section className="nn-article-related">
            <div className="page-wrap">
              <div className="nn-ideas-head">
                <div className="nn-heading-stack">
                  <span className="nn-eyebrow">
                    {lang === 'id' ? 'KOLEKSI TERKAIT' : 'MENTIONED PIECES'}
                  </span>
                  <h2 className="nn-section-heading">{copy.relatedPieces}</h2>
                </div>
                <Link to="/catalog" className="nn-text-underline-link">
                  {lang === 'id' ? 'Lihat semua' : 'View all'}
                </Link>
              </div>
              <div className="nn-product-grid nn-product-grid--3">
                {relatedProducts.map((item) => (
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
            </div>
          </section>
        )}

        <NewsletterStrip lang={lang} variant="centered" onNotify={onNotify} />
      </main>
    )
  }

  return (
    <main className="subpage-main">
      <section className="nn-collection-banner">
        <div className="page-wrap">
          <span className="nn-eyebrow">{copy.kicker}</span>
          <h1 className="nn-collection-title">
            {copy.titleStart}
            <span className="nn-script-accent">{copy.titleScript}</span>
          </h1>
          <p className="nn-collection-desc">{copy.subtitle}</p>
        </div>
      </section>

      <section className="nn-journal-list-section">
        <div className="page-wrap">
          <div className="nn-ideas-grid nn-ideas-grid--journal">
            {/* Lead Guide Card */}
            <div className="nn-guide-card">
              <span className="nn-guide-eyebrow">{copy.guideCard.eyebrow}</span>
              <h2 className="nn-guide-title">
                {copy.guideCard.titleStart}
                <span className="nn-guide-script">{copy.guideCard.titleScript}</span>
              </h2>
              <p className="nn-guide-body">{copy.guideCard.body}</p>
              <Link to={copy.guideCard.to} className="nn-guide-btn">
                {copy.guideCard.cta}
              </Link>
            </div>

            {JOURNAL_ARTICLES.map((art) => (
              <Link
                key={art.slug}
                to={`/journal/${art.slug}`}
                className="nn-article-card"
              >
                <div className="nn-article-img">
                  <SmartImage src={art.image} alt={art.title[lang] || art.title.en} />
                </div>
                <div className="nn-article-copy">
                  <div className="nn-article-card-meta">
                    <span>{art.category[lang] || art.category.en}</span>
                    <span>·</span>
                    <span>{art.readTime[lang] || art.readTime.en}</span>
                  </div>
                  <h2 className="nn-article-title">{art.title[lang] || art.title.en}</h2>
                  <p className="nn-article-excerpt">{art.excerpt[lang] || art.excerpt.en}</p>
                  <span className="nn-article-readmore">
                    <span>{copy.readMore}</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NewsletterStrip lang={lang} variant="centered" onNotify={onNotify} />
    </main>
  )
}
