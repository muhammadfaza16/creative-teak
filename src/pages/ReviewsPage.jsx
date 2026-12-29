import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, CheckCircle2, Star, X } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { REVIEWS_DATA, REVIEWS_PAGE_COPY } from '../data/pagesData'
import { Link } from '../utils/router'

export default function ReviewsPage({ lang }) {
  const { categories, studio } = useStore()
  const [roomFilter, setRoomFilter] = useState('all')
  const [lightboxReview, setLightboxReview] = useState(null)
  const copy = REVIEWS_PAGE_COPY[lang]

  const filteredReviews = useMemo(() => {
    if (roomFilter === 'all') return REVIEWS_DATA
    return REVIEWS_DATA.filter((r) => r.room === roomFilter)
  }, [roomFilter])

  useEffect(() => {
    if (!lightboxReview) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxReview(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxReview])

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

      <section className="editorial-section editorial-section--tinted">
        <div className="page-wrap">
          <div className="filter-pills-row" style={{ marginBottom: '32px' }}>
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

          {/* Visual-First Masonry Real-Homes Testimonial Gallery (Mix of Photo + Clean Quote Cards) */}
          <div className="reviews-masonry">
            {filteredReviews.map((rev) => (
              <article
                key={rev.id}
                className={`testi-card ${rev.photo ? 'testi-card--with-photo' : 'testi-card--text-only'}`}
              >
                {rev.photo && (
                  <button
                    type="button"
                    className={`testi-photo-btn testi-photo--${rev.photoAspect || 'portrait'}`}
                    onClick={() => setLightboxReview(rev)}
                    aria-label={`View photo from ${rev.author}`}
                  >
                    <SmartImage
                      src={rev.photo}
                      alt={`${rev.productName} in ${rev.author}'s home`}
                    />
                  </button>
                )}

                <div className="testi-card-body">
                  <div className="testi-author-row">
                    <div className="testi-author-id">
                      <strong className="testi-author-name">{rev.author}</strong>
                      <span className="testi-verified">
                        <CheckCircle2 size={12} />
                        <span>{lang === 'id' ? 'Terverifikasi' : 'Verified'}</span>
                      </span>
                    </div>
                    <span className="review-date">{rev.date}</span>
                  </div>

                  <div className="testi-stars-meta">
                    <div className="review-stars" aria-label={`${rev.rating} stars`}>
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} size={13} fill="currentColor" />
                      ))}
                    </div>
                    {rev.finish && (
                      <span className="testi-finish-tag">
                        {lang === 'id' ? `Finishing ${rev.finish}` : `${rev.finish} finish`}
                      </span>
                    )}
                  </div>

                  <p className="testi-quote">“{rev.quote[lang] || rev.quote.en}”</p>

                  <div className="testi-card-foot">
                    <span className="testi-location">
                      {rev.city}
                      {rev.handle ? ` · ${rev.handle}` : ''}
                    </span>
                    <Link to={`/product/${rev.productId}`} className="testi-piece-link">
                      <span>{rev.productName}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="bespoke-strip" style={{ marginTop: '52px' }}>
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
            </a>
          </div>
        </div>
      </section>

      {/* Clean Photo Lightbox for Customer Home Photos */}
      {lightboxReview && (
        <div
          className="testi-lightbox-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxReview(null)}
        >
          <div className="testi-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="testi-lightbox-close"
              onClick={() => setLightboxReview(null)}
              aria-label="Close preview"
            >
              <X size={18} />
            </button>
            <div className="testi-lightbox-media">
              <img
                src={lightboxReview.photo}
                alt={`${lightboxReview.productName} in ${lightboxReview.author}'s home`}
              />
            </div>
            <div className="testi-lightbox-info">
              <div className="testi-author-id">
                <strong>{lightboxReview.author}</strong>
                <span className="testi-verified">
                  <CheckCircle2 size={12} />
                  <span>{lang === 'id' ? 'Terverifikasi' : 'Verified'}</span>
                </span>
              </div>
              <p className="testi-quote">
                “{lightboxReview.quote[lang] || lightboxReview.quote.en}”
              </p>
              <div className="testi-lightbox-meta">
                <span>
                  {lightboxReview.city}
                  {lightboxReview.finish ? ` · Finishing ${lightboxReview.finish}` : ''}
                </span>
                <Link
                  to={`/product/${lightboxReview.productId}`}
                  className="testi-piece-link"
                  onClick={() => setLightboxReview(null)}
                >
                  <span>{lightboxReview.productName}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
