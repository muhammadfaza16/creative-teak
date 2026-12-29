import { useMemo, useState } from 'react'
import { ArrowUpRight, Star } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { REVIEWS_DATA, REVIEWS_PAGE_COPY } from '../data/pagesData'
import { Link } from '../utils/router'

export default function ReviewsPage({ lang }) {
  const { categories, studio } = useStore()
  const [roomFilter, setRoomFilter] = useState('all')
  const copy = REVIEWS_PAGE_COPY[lang]

  const filteredReviews = useMemo(() => {
    if (roomFilter === 'all') return REVIEWS_DATA
    return REVIEWS_DATA.filter((r) => r.room === roomFilter)
  }, [roomFilter])

  return (
    <main className="subpage-main">
      <section className="page-header-band">
        <div className="page-wrap">
          <div className="page-header-split">
            <div>
              <span className="section-kicker">{copy.kicker}</span>
              <h1 className="page-title-serif">{copy.title}</h1>
              <p className="page-subtitle">{copy.subtitle}</p>
            </div>

            <div className="rating-summary-box">
              <div className="rating-summary-score">
                <span>{copy.ratingScore}</span>
                <div className="review-stars" aria-label="4.9 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
              </div>
              <p className="rating-summary-meta">{copy.ratingMeta}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-section">
        <div className="page-wrap">
          <div className="filter-pills-row" style={{ marginBottom: '28px' }}>
            <button
              type="button"
              className={`filter-pill ${roomFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setRoomFilter('all')}
            >
              {copy.allFilter} ({REVIEWS_DATA.length})
            </button>
            {categories.map((cat) => {
              const count = REVIEWS_DATA.filter((r) => r.room === cat.slug).length
              return (
                <button
                  key={cat.slug}
                  type="button"
                  className={`filter-pill ${roomFilter === cat.slug ? 'is-active' : ''}`}
                  onClick={() => setRoomFilter(cat.slug)}
                >
                  {cat.name[lang] || cat.name.en} ({count})
                </button>
              )
            })}
          </div>

          <div className="reviews-full-grid">
            {filteredReviews.map((rev) => (
              <article key={rev.id} className="review-card review-card--lg">
                <div className="review-card-head">
                  <div className="review-stars" aria-label={`${rev.rating} stars`}>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                  </div>
                  <span className="review-date">{rev.date}</span>
                </div>

                <p className="review-quote">“{rev.quote[lang] || rev.quote.en}”</p>

                <div className="review-foot">
                  <div>
                    <strong className="review-author">{rev.author}</strong>
                    <span className="review-city">{rev.city}</span>
                  </div>
                  <Link to={`/product/${rev.productId}`} className="review-piece-link">
                    <span>{rev.productName}</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="bespoke-strip" style={{ marginTop: '48px' }}>
            <div className="bespoke-strip-copy">
              <h2 className="bespoke-strip-title">{copy.ctaTitle}</h2>
            </div>
            <a
              href={buildWaLink(
                lang === 'id'
                  ? `Halo ${studio.brand}, saya tertarik memesan furniture jati solid.`
                  : `Hi ${studio.brand}, I'd like to discuss commissioning a solid teak piece.`,
                studio.whatsappNumber
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <span>{copy.ctaBtn}</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
