import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import NewsletterStrip from '../components/NewsletterStrip'
import SmartImage from '../components/SmartImage'
import { useStore } from '../context/StoreContext'
import { LOOKBOOK_PAGE_COPY, REVIEWS_DATA } from '../data/pagesData'
import { Link } from '../utils/router'

export default function LookbookPage({ lang, t, onNotify }) {
  const { publishedProducts, categories } = useStore()
  const copy = LOOKBOOK_PAGE_COPY[lang]
  const [activeAnchor, setActiveAnchor] = useState('cover')
  const pillRefs = useRef({})

  useEffect(() => {
    const ids = ['cover', ...copy.chapters.map((c) => c.id), 'real-homes']
    const sections = ids
      .map((id) => ({ id, el: document.getElementById(`lb-${id}`) }))
      .filter((entry) => Boolean(entry.el))
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          const matchedId = visible[0].target.id.replace(/^lb-/, '')
          setActiveAnchor(matchedId)
        }
      },
      { rootMargin: '-18% 0px -58% 0px', threshold: [0.05, 0.2, 0.45] }
    )

    sections.forEach(({ el }) => observer.observe(el))
    return () => observer.disconnect()
  }, [copy.chapters])

  useEffect(() => {
    const pill = pillRefs.current[activeAnchor]
    if (pill && typeof pill.scrollIntoView === 'function') {
      pill.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' })
    }
  }, [activeAnchor])

  const scrollToSection = (id) => {
    setActiveAnchor(id)
    const el = document.getElementById(`lb-${id}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const realHomePhotos = REVIEWS_DATA.filter((r) => Boolean(r.photo))

  const principles =
    lang === 'id'
      ? [
          {
            num: '1.',
            title: 'Kayu solid di atas kayu tempelan, selalu',
            body: 'Jati tua kering oven luar-dalam agar tetap kokoh, bisa dirawat ulang, dan tidak menggelembung di iklim tropis.',
          },
          {
            num: '2.',
            title: 'Dibuat pas untuk ruangmu',
            body: 'Setiap ukuran, tata rak, dan warna finishing bisa disesuaikan dengan sudut rumah yang sebenarnya.',
          },
          {
            num: '3.',
            title: 'Lebih sehat untuk udara rumah',
            body: 'Tanpa MDF dan lem sintetis berbau tajam di kamar tidur ber-AC tertutup.',
          },
        ]
      : [
          {
            num: '1.',
            title: 'Solid over manmade wood, every time',
            body: 'Oven-dried aged teak inside and out so every piece can be sanded, oiled, and kept for decades.',
          },
          {
            num: '2.',
            title: 'Built to fit your actual walls',
            body: 'Resize widths, heights, or leg clearances directly at our Jepara bench with zero compromise.',
          },
          {
            num: '3.',
            title: 'Healthier for your family',
            body: 'Zero formaldehyde-heavy MDF or particleboard fumes lingering in closed air-conditioned rooms.',
          },
        ]

  return (
    <main className="nn-lookbook-page">
      {/* Sticky Chapter Sub-Navigation Strip (Nichinichi /pages/our-philosophy signature) */}
      <div className="lb-subnav-bar">
        <div className="page-wrap lb-subnav-track" role="navigation" aria-label="Lookbook chapters">
          <button
            ref={(el) => {
              pillRefs.current.cover = el
            }}
            type="button"
            className={`lb-subnav-pill ${activeAnchor === 'cover' ? 'is-active' : ''}`}
            onClick={() => scrollToSection('cover')}
          >
            {lang === 'id' ? '00 · Setiap hari' : '00 · Every day'}
          </button>
          {copy.chapters.map((ch) => (
            <button
              key={ch.id}
              ref={(el) => {
                pillRefs.current[ch.id] = el
              }}
              type="button"
              className={`lb-subnav-pill ${activeAnchor === ch.id ? 'is-active' : ''}`}
              onClick={() => scrollToSection(ch.id)}
            >
              {ch.mark} · {ch.tabLabel}
            </button>
          ))}
          <button
            ref={(el) => {
              pillRefs.current['real-homes'] = el
            }}
            type="button"
            className={`lb-subnav-pill ${activeAnchor === 'real-homes' ? 'is-active' : ''}`}
            onClick={() => scrollToSection('real-homes')}
          >
            {copy.realHomesKicker}
          </button>
        </div>
      </div>

      {/* Cover Split */}
      <section id="lb-cover" className="lb-cover">
        <div className="page-wrap nn-hero-grid">
          <div className="nn-hero-copy">
            <span className="lb-cover-symbol" aria-hidden="true">
              {copy.symbol}
            </span>
            <span className="nn-eyebrow">{copy.kicker}</span>
            <h1 className="nn-hero-title">
              {copy.titleStart}
              <span className="nn-script-accent">{copy.titleScript}</span>
            </h1>
            <p className="nn-hero-sub">{copy.lead}</p>
            <div className="nn-hero-ctas">
              <button
                type="button"
                className="nn-btn-solid"
                onClick={() => scrollToSection('morning')}
              >
                {lang === 'id' ? 'Mulai dari pagi' : 'Start with morning'}
              </button>
              <Link to="/catalog" className="nn-btn-outline">
                {t.heroCta}
              </Link>
            </div>
          </div>

          <div className="nn-hero-media">
            <Link
              to={`/product/${copy.heroProductId}`}
              className="nn-feature-photo nn-feature-photo--hero"
            >
              <SmartImage
                src="/images/curated/safa-marwa-1.jpg"
                alt={copy.heroProductName}
                priority
              />
              <span className="photo-hotspot-pin">
                <span className="photo-hotspot-dot" aria-hidden="true" />
                <span className="photo-hotspot-tag">
                  <span>{copy.heroProductName}</span>
                  <span className="photo-hotspot-cta">
                    {lang === 'id' ? 'Lihat →' : 'Shop →'}
                  </span>
                </span>
              </span>
            </Link>
            <div className="nn-photo-credit">
              <span>{copy.heroCaption}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Manifesto Band */}
      <section className="lb-manifesto">
        <div className="page-wrap">
          <div className="lb-manifesto-top">
            <h2 className="lb-manifesto-title">{copy.manifestoTitle}</h2>
            <p className="lb-manifesto-intro">{copy.manifestoIntro}</p>
          </div>

          <div className="nn-principles-grid">
            {principles.map((p) => (
              <div key={p.num} className="nn-principle-col">
                <span className="nn-principle-num" aria-hidden="true">
                  {p.num}
                </span>
                <div className="nn-principle-text">
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Time-of-Day Chapters */}
      {copy.chapters.map((chapter, idx) => {
        const chapterProducts = chapter.featuredIds
          .map((id) => publishedProducts.find((p) => p.id === id))
          .filter(Boolean)
        const isSand = idx % 2 === 0

        return (
          <section
            key={chapter.id}
            id={`lb-${chapter.id}`}
            className={`lb-chapter ${isSand ? 'lb-chapter--sand' : 'lb-chapter--cream'}`}
          >
            <div className="page-wrap">
              <div className="lb-chapter-split">
                <div className="lb-chapter-copy">
                  <span className="lb-chapter-mark">{chapter.mark}</span>
                  <span className="nn-eyebrow">{chapter.timeTag}</span>
                  <h2 className="nn-section-heading">{chapter.title}</h2>
                  <p className="lb-chapter-body">{chapter.body}</p>
                  <Link to={`/category/${chapter.roomSlug}`} className="lb-chapter-link">
                    <span>{chapter.roomCta}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <div className="lb-chapter-media">
                  <Link
                    to={`/product/${chapter.hotspotProductId}`}
                    className="nn-feature-photo nn-feature-photo--lookbook"
                  >
                    <SmartImage src={chapter.image} alt={chapter.hotspotProductName} />
                    <span className="photo-hotspot-pin">
                      <span className="photo-hotspot-dot" aria-hidden="true" />
                      <span className="photo-hotspot-tag">
                        <span>{chapter.hotspotProductName}</span>
                        <span className="photo-hotspot-cta">
                          {lang === 'id' ? 'Lihat →' : 'Shop →'}
                        </span>
                      </span>
                    </span>
                  </Link>
                  <div className="nn-photo-credit">
                    <span>{chapter.credit}</span>
                  </div>
                </div>
              </div>

              {/* Embedded "In This Room" Product Strip */}
              {chapterProducts.length > 0 && (
                <div className="lb-room-strip">
                  <div className="lb-room-strip-head">
                    <span className="nn-eyebrow">{copy.inThisRoom}</span>
                    <Link
                      to={`/category/${chapter.roomSlug}`}
                      className="nn-text-underline-link"
                    >
                      {copy.viewAllRoom}
                    </Link>
                  </div>

                  <div className="lb-room-strip-grid">
                    {chapterProducts.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        className="lb-mini-product"
                      >
                        <div className="lb-mini-img">
                          <SmartImage
                            src={item.images?.[0]?.src || '/images/nightstand.jpg'}
                            alt={item.name}
                          />
                        </div>
                        <div className="lb-mini-info">
                          <strong>{item.name}</strong>
                          <span>{item.price}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )
      })}

      {/* Real Homes Photo Mosaic */}
      <section id="lb-real-homes" className="lb-real-homes">
        <div className="page-wrap">
          <div className="lb-real-head">
            <span className="nn-eyebrow">{copy.realHomesKicker}</span>
            <h2 className="nn-section-heading">{copy.realHomesTitle}</h2>
            <p className="lb-real-sub">{copy.realHomesSub}</p>
          </div>

          <div className="lb-real-grid">
            {realHomePhotos.map((rev) => (
              <Link
                key={rev.id}
                to={`/product/${rev.productId}`}
                className="lb-real-tile"
              >
                <SmartImage
                  src={rev.photo}
                  alt={`${rev.productName} — ${rev.author}`}
                />
                <span className="lb-real-overlay">
                  <strong>{rev.productName}</strong>
                  <span>
                    {rev.author} · {rev.city}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Room Picker */}
      <section className="lb-closing">
        <div className="page-wrap lb-closing-inner">
          <span className="nn-eyebrow">{copy.closingKicker}</span>
          <h2 className="nn-section-heading">
            {copy.closingTitleStart}
            <span className="nn-script-accent">{copy.closingTitleScript}</span>
          </h2>
          <div className="lb-closing-rooms">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="lb-closing-room-pill"
              >
                <span>{cat.name[lang] || cat.name.en}</span>
                <ArrowRight size={14} />
              </Link>
            ))}
            <Link to="/custom" className="lb-closing-room-pill">
              <span>{lang === 'id' ? 'Pesan Custom' : 'Custom Furniture'}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <NewsletterStrip lang={lang} variant="centered" onNotify={onNotify} />
    </main>
  )
}
