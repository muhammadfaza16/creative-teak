import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PackageCheck,
  ShieldCheck,
  Star,
} from 'lucide-react'
import NewsletterStrip from '../components/NewsletterStrip'
import SmartImage from '../components/SmartImage'
import { useStore } from '../context/StoreContext'
import { FURNITURE_TYPES, getProductsByType } from '../data/catalog'
import {
  DAY_AT_HOME_COPY,
  JOURNAL_ARTICLES,
  JOURNAL_PAGE_COPY,
  REVIEWS_DATA,
  REVIEWS_PAGE_COPY,
} from '../data/pagesData'
import { Link } from '../utils/router'

export default function HomePage({ lang, t, onNotify }) {
  const { categories, hero, publishedProducts } = useStore()
  const [shopTab, setShopTab] = useState('type')
  const [activeMomentIdx, setActiveMomentIdx] = useState(0)
  const [reviewOffset, setReviewOffset] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const carouselRef = useRef(null)

  const revCopy = REVIEWS_PAGE_COPY[lang]
  const dayCopy = DAY_AT_HOME_COPY[lang]
  const journalCopy = JOURNAL_PAGE_COPY[lang]
  const activeMoment = dayCopy.moments[activeMomentIdx] || dayCopy.moments[0]

  const shopCards = useMemo(() => {
    if (shopTab === 'room') {
      const roomItems = categories.map((cat) => ({
        key: `room-${cat.slug}`,
        to: `/category/${cat.slug}`,
        image: cat.cover,
        label: cat.name[lang] || cat.name.en,
        count: publishedProducts.filter((p) => p.room === cat.slug).length,
      }))
      roomItems.push(
        {
          key: 'room-custom',
          to: '/custom',
          image: '/images/hero-credenza.jpg',
          label: lang === 'id' ? 'Pesan Custom' : 'Custom Sizing',
          count: null,
        },
        {
          key: 'room-all',
          to: '/catalog',
          image: '/images/curated/samii-rack-1.jpg',
          label: lang === 'id' ? 'Semua Koleksi' : 'All Furniture',
          count: publishedProducts.length,
        }
      )
      return roomItems
    }

    const typeItems = FURNITURE_TYPES.map((ft) => ({
      key: `type-${ft.slug}`,
      to: `/type/${ft.slug}`,
      image: ft.cover,
      label: ft.name[lang] || ft.name.en,
      count: getProductsByType(publishedProducts, ft.slug).length,
    }))
    typeItems.push({
      key: 'type-all',
      to: '/catalog',
      image: '/images/hero-credenza.jpg',
      label: lang === 'id' ? 'Semua Furnitur' : 'All Furniture',
      count: publishedProducts.length,
    })
    return typeItems
  }, [shopTab, categories, publishedProducts, lang])

  const syncCarouselEdges = useCallback(() => {
    const el = carouselRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    syncCarouselEdges()
    const el = carouselRef.current
    if (!el) return
    el.addEventListener('scroll', syncCarouselEdges, { passive: true })
    window.addEventListener('resize', syncCarouselEdges)
    return () => {
      el.removeEventListener('scroll', syncCarouselEdges)
      window.removeEventListener('resize', syncCarouselEdges)
    }
  }, [syncCarouselEdges, shopTab, shopCards.length])

  // Prioritize customer-photo reviews in the 3-card carousel just like nichinichi.sg
  const carouselReviews = useMemo(() => {
    const withPhoto = REVIEWS_DATA.filter((r) => Boolean(r.photo))
    const textOnly = REVIEWS_DATA.filter((r) => !r.photo)
    return [...withPhoto, ...textOnly]
  }, [])

  const visibleReviews = useMemo(() => {
    const total = carouselReviews.length
    if (total <= 3) return carouselReviews
    return [0, 1, 2].map((i) => carouselReviews[(reviewOffset + i) % total])
  }, [carouselReviews, reviewOffset])

  const scrollShop = (dir) => {
    const el = carouselRef.current
    if (!el) return
    const step = Math.max(260, el.clientWidth * 0.72)
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  const stepReview = (dir) => {
    const total = carouselReviews.length
    setReviewOffset((prev) => ((prev + dir) % total + total) % total)
  }

  const compactPrinciples =
    lang === 'id'
      ? [
          {
            num: '1.',
            title: 'Sama setiap kamu pulang',
            body: 'Jati solid tidak menggelembung dan tidak mengelupas. Kursi yang sama puluhan tahun, warnanya makin hangat.',
          },
          {
            num: '2.',
            title: 'Pas di ruangmu',
            body: 'Ukuran ikut dindingmu. Garis bersih, kedalaman ramping, sudut membulat. Tidak ada yang menyesakkan.',
          },
          {
            num: '3.',
            title: 'Tidak ada yang disembunyikan',
            body: 'Foto kayu mentah dikirim sebelum finishing. Kamu setuju dulu, baru kami lanjut.',
          },
        ]
      : [
          {
            num: '1.',
            title: 'The same every time you come home',
            body: 'Solid teak does not swell or peel. The same chair for decades, just warmer in color.',
          },
          {
            num: '2.',
            title: 'Right for your room',
            body: 'Sized to your wall. Clean lines, slim depth, softened corners. Nothing crowds you.',
          },
          {
            num: '3.',
            title: 'Nothing hidden',
            body: 'Raw-wood photos before finishing. You approve first, then we continue.',
          },
        ]

  const momentMarks = ['01', '02', '03', '04']
  const featuredArticles = JOURNAL_ARTICLES.slice(0, 2)

  return (
    <main className="nn-home">
      {/* 1. HERO, Asymmetric 2-Column Editorial Split on Warm Cream */}
      <section id="top" className="nn-hero">
        <div className="page-wrap nn-hero-grid">
          <div className="nn-hero-copy">
            <span className="nn-eyebrow">
              {lang === 'id'
                ? 'Jati Jepara, tanpa ukiran berat'
                : 'Jepara teak, without the heavy carving'}
            </span>

            <h1 className="nn-hero-title">
              {lang === 'id' ? (
                <>
                  Dibuat supaya kamu{' '}
                  <span className="nn-script-accent">kangen pulang</span>
                </>
              ) : (
                <>
                  Made so you{' '}
                  <span className="nn-script-accent">miss home</span>
                </>
              )}
            </h1>

            <p className="nn-hero-sub">{hero.sub?.[lang] || hero.sub?.en}</p>

            <div className="nn-hero-ctas">
              <Link to="/catalog" className="nn-btn-solid">
                {t.heroCta}
              </Link>
              <Link to="/about" className="nn-btn-outline">
                {lang === 'id' ? 'Kenapa bernama rindurumah' : 'Why we are called rindurumah'}
              </Link>
            </div>
          </div>

          <div className="nn-hero-media">
            <Link to="/product/sora-modular-sideboard" className="nn-feature-photo nn-feature-photo--hero">
              <SmartImage
                src={hero.image || '/images/hero-credenza.jpg'}
                alt={hero.caption?.[lang] || hero.caption?.en || 'rindurumah solid teak'}
                priority
              />
              <span className="photo-hotspot-pin">
                <span className="photo-hotspot-dot" aria-hidden="true" />
                <span className="photo-hotspot-tag">
                  <span>Sora Stackable Modular Sideboard</span>
                  <span className="photo-hotspot-cta">
                    {lang === 'id' ? 'Lihat →' : 'Shop →'}
                  </span>
                </span>
              </span>
            </Link>
            <div className="nn-photo-credit">
              <span>Rindurumah Real Homes · @rindurumah.id</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP CATEGORY CAROUSEL, BY TYPE / BY ROOM Toggle + Horizontal Track */}
      <section className="nn-shop" aria-label={lang === 'id' ? 'Jelajahi koleksi' : 'Shop'}>
        <div className="page-wrap">
          <div className="nn-shop-head">
            <div className="nn-heading-stack">
              <span className="nn-eyebrow">
                {lang === 'id' ? 'Satu sudut dulu' : 'One corner first'}
              </span>
              <h2 className="nn-section-heading">
                {lang === 'id' ? (
                  <>
                    Mulai dari <span className="nn-script-accent">sudut favoritmu</span>
                  </>
                ) : (
                  <>
                    Start with <span className="nn-script-accent">your favorite corner</span>
                  </>
                )}
              </h2>
            </div>

            <div className="nn-shop-controls">
              <div className="nn-segmented" role="tablist" aria-label="Browse mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={shopTab === 'type'}
                  className={`nn-seg-btn ${shopTab === 'type' ? 'is-active' : ''}`}
                  onClick={() => {
                    setShopTab('type')
                    carouselRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
                  }}
                >
                  {lang === 'id' ? 'Per tipe' : 'By type'}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={shopTab === 'room'}
                  className={`nn-seg-btn ${shopTab === 'room' ? 'is-active' : ''}`}
                  onClick={() => {
                    setShopTab('room')
                    carouselRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
                  }}
                >
                  {lang === 'id' ? 'Per ruangan' : 'By room'}
                </button>
              </div>

              <div className="nn-carousel-arrows">
                <button
                  type="button"
                  className="nn-arrow-sq"
                  onClick={() => scrollShop(-1)}
                  disabled={!canScrollLeft}
                  aria-label="Scroll left"
                >
                  <ArrowLeft size={15} />
                </button>
                <button
                  type="button"
                  className="nn-arrow-sq"
                  onClick={() => scrollShop(1)}
                  disabled={!canScrollRight}
                  aria-label="Scroll right"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>

          <div className="nn-shop-track" ref={carouselRef}>
            {shopCards.map((card, idx) => (
              <Link key={card.key} to={card.to} className="nn-shop-card">
                <div className="nn-shop-card-img">
                  <SmartImage src={card.image} alt={card.label} priority={idx < 5} />
                </div>
                <div className="nn-shop-card-label">
                  <span className="nn-shop-card-name">
                    <span>{card.label}</span>
                    {card.count !== null && (
                      <span className="nn-shop-card-count">{card.count}</span>
                    )}
                  </span>
                  <ArrowRight size={14} className="nn-shop-card-arrow" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRINCIPLES STRIP, Ultra-Compact 3-Column Manifesto on Cream */}
      <section className="nn-principles" aria-label={t.craftHeading}>
        <div className="page-wrap">
          <Link to="/materials" className="nn-principles-kicker">
            <span>
              {lang === 'id'
                ? 'Tiga janji kami'
                : 'Three promises'}
            </span>
            <ArrowRight size={14} />
          </Link>

          <div className="nn-principles-grid">
            {compactPrinciples.map((item) => (
              <div key={item.num} className="nn-principle-col">
                <span className="nn-principle-num" aria-hidden="true">
                  {item.num}
                </span>
                <div className="nn-principle-text">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE LOOKBOOK TEASER, Full-Bleed Warm Sand Split */}
      <section className="nn-lookbook" aria-label={dayCopy.title}>
        <div className="page-wrap nn-lookbook-grid">
          <div className="nn-lookbook-copy">
            <span className="nn-eyebrow">{lang === 'id' ? 'Lookbook' : 'The lookbook'}</span>
            <h2 className="nn-section-heading nn-lookbook-heading">
              {lang === 'id' ? (
                <>
                  Yang dirindukan itu <span className="nn-script-accent">hal-hal kecil</span>
                </>
              ) : (
                <>
                  What you miss is <span className="nn-script-accent">the small things</span>
                </>
              )}
            </h2>
            <p className="nn-lookbook-sub">{dayCopy.subtitle}</p>

            {/* 4 Outlined Time-of-Day Anchor Pills */}
            <div className="nn-day-pills" role="tablist" aria-label="Time of day">
              {dayCopy.moments.map((moment, idx) => {
                const isActive = idx === activeMomentIdx
                return (
                  <button
                    key={moment.time}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`nn-day-pill ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveMomentIdx(idx)}
                    onMouseEnter={() => setActiveMomentIdx(idx)}
                  >
                    <span className="nn-day-pill-mark">{momentMarks[idx]}</span>
                    <span>{moment.time.split(' · ')[0]}</span>
                  </button>
                )
              })}
            </div>

            <p key={`moment-note-${activeMomentIdx}`} className="nn-lookbook-moment-note nn-soft-reveal">
              <strong>{activeMoment.headline}.</strong> {activeMoment.body}
            </p>

            <div className="nn-lookbook-cta-row">
              <Link to="/lookbook" className="nn-btn-solid">
                {lang === 'id' ? 'Baca lookbook' : 'Read the lookbook'}
              </Link>
            </div>
          </div>

          <div className="nn-lookbook-media">
            <Link
              key={`moment-photo-${activeMomentIdx}`}
              to={`/product/${activeMoment.productId}`}
              className="nn-feature-photo nn-feature-photo--lookbook nn-soft-reveal"
              aria-label={activeMoment.productName}
            >
              <SmartImage src={activeMoment.image} alt={activeMoment.productName} priority />
              <span className="photo-hotspot-pin">
                <span className="photo-hotspot-dot" aria-hidden="true" />
                <span className="photo-hotspot-tag">
                  <span>{activeMoment.productName}</span>
                  <span className="photo-hotspot-cta">
                    {lang === 'id' ? 'Lihat →' : 'Shop →'}
                  </span>
                </span>
              </span>
            </Link>
            <div className="nn-photo-credit">
              <span>Rindurumah Real Homes · {activeMoment.time}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CUSTOMER REVIEWS, Light Off-White Band with Trust Bar + 3-Card Photo Carousel */}
      <section className="nn-reviews" aria-label={revCopy.title}>
        <div className="page-wrap">
          <div className="nn-reviews-head">
            <div className="nn-heading-stack">
              <span className="nn-eyebrow">{lang === 'id' ? 'Di rumah nyata' : 'Real homes'}</span>
              <h2 className="nn-section-heading">
                {lang === 'id' ? (
                  <>
                    Sudah menemani <span className="nn-script-accent">140+ rumah</span>
                  </>
                ) : (
                  <>
                    In <span className="nn-script-accent">140+ homes</span> so far
                  </>
                )}
              </h2>
            </div>
            <Link to="/reviews" className="nn-text-underline-link">
              {lang === 'id' ? 'Lihat semua testimoni' : 'View all reviews'}
            </Link>
          </div>

          {/* Centered Trust Summary Bar + 3 Workshop Medals */}
          <div className="nn-trust-bar">
            <div className="nn-trust-stars-row">
              <div className="nn-trust-stars" aria-label="4.9 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <span className="nn-trust-score">
                <strong>{revCopy.ratingScore}</strong> ·{' '}
                {lang === 'id'
                  ? '140+ pengiriman peti kayu'
                  : '140+ crated deliveries'}
              </span>
            </div>

            <div className="nn-trust-medals">
              <span className="nn-trust-medal">
                <ShieldCheck size={14} />
                <span>{lang === 'id' ? 'Tanpa MDF tersembunyi' : 'Zero hidden MDF'}</span>
              </span>
              <span className="nn-trust-sep" aria-hidden="true">·</span>
              <span className="nn-trust-medal">
                <Camera size={14} />
                <span>{lang === 'id' ? 'Cek kayu mentah dulu' : 'Approve raw wood first'}</span>
              </span>
              <span className="nn-trust-sep" aria-hidden="true">·</span>
              <span className="nn-trust-medal">
                <PackageCheck size={14} />
                <span>{lang === 'id' ? 'Garansi struktur 1 tahun' : '1-year structural warranty'}</span>
              </span>
            </div>
          </div>

          {/* 3-Card Photo Review Carousel */}
          <div className="nn-reviews-carousel-wrap">
            <button
              type="button"
              className="nn-rev-nav nn-rev-prev"
              onClick={() => stepReview(-1)}
              aria-label="Previous reviews"
            >
              <ChevronLeft size={20} />
            </button>

            <div key={`rev-page-${reviewOffset}`} className="nn-reviews-grid nn-soft-reveal">
              {visibleReviews.map((rev) => (
                <article key={rev.id} className="nn-review-card">
                  {rev.photo && (
                    <Link
                      to={`/product/${rev.productId}`}
                      className="nn-review-photo"
                      aria-label={rev.productName}
                    >
                      <SmartImage
                        src={rev.photo}
                        alt={`${rev.productName}, ${rev.author}`}
                      />
                    </Link>
                  )}

                  <div className="nn-review-body">
                    <p className="nn-review-quote">“{rev.quote[lang] || rev.quote.en}”</p>

                    <div className="nn-review-stars" aria-label={`${rev.rating} stars`}>
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} size={12} fill="currentColor" />
                      ))}
                    </div>

                    <div className="nn-review-author">
                      <strong>{rev.author}</strong>
                      <CheckCircle2 size={12} className="nn-review-check" />
                    </div>

                    <Link to={`/product/${rev.productId}`} className="nn-review-product">
                      {rev.productName}
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              className="nn-rev-nav nn-rev-next"
              onClick={() => stepReview(1)}
              aria-label="Next reviews"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* 6. IDEAS / EDITORIAL GRID, 3-Column Mixed Feature Grid on Cream */}
      <section className="nn-ideas" aria-label={journalCopy.kicker}>
        <div className="page-wrap">
          <div className="nn-ideas-head">
            <div className="nn-heading-stack">
              <span className="nn-eyebrow">{lang === 'id' ? 'Catatan' : 'Notes'}</span>
              <h2 className="nn-section-heading">
                {journalCopy.titleStart}
                <span className="nn-script-accent">{journalCopy.titleScript}</span>
              </h2>
            </div>
            <Link to="/journal" className="nn-text-underline-link">
              {journalCopy.viewAll}
            </Link>
          </div>

          <div className="nn-ideas-grid">
            {/* Card 1: Solid Warm Walnut Lead Magnet Block */}
            <div className="nn-guide-card">
              <span className="nn-guide-eyebrow">{journalCopy.guideCard.eyebrow}</span>
              <h3 className="nn-guide-title">
                {journalCopy.guideCard.titleStart}
                <span className="nn-guide-script">{journalCopy.guideCard.titleScript}</span>
              </h3>
              <p className="nn-guide-body">{journalCopy.guideCard.body}</p>
              <Link to={journalCopy.guideCard.to} className="nn-guide-btn">
                {journalCopy.guideCard.cta}
              </Link>
            </div>

            {/* Cards 2 & 3: Borderless Photo-Top Editorial Articles */}
            {featuredArticles.map((art) => (
              <Link
                key={art.slug}
                to={`/journal/${art.slug}`}
                className="nn-article-card"
              >
                <div className="nn-article-img">
                  <SmartImage src={art.image} alt={art.title[lang] || art.title.en} />
                </div>
                <div className="nn-article-copy">
                  <h3 className="nn-article-title">{art.title[lang] || art.title.en}</h3>
                  <p className="nn-article-excerpt">{art.excerpt[lang] || art.excerpt.en}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLOSING LEAD-CAPTURE STRIP, Asymmetric 2-Column on Ivory */}
      <NewsletterStrip lang={lang} variant="split" onNotify={onNotify} />
    </main>
  )
}
