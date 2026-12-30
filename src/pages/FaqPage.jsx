import { useMemo, useState } from 'react'
import { ArrowUpRight, ChevronDown, Search, X } from 'lucide-react'
import NewsletterStrip from '../components/NewsletterStrip'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { FAQ_PAGE_COPY } from '../data/pagesData'

export default function FaqPage({ lang, t, onNotify }) {
  const { studio } = useStore()
  const copy = FAQ_PAGE_COPY[lang]
  const [query, setQuery] = useState('')
  const [openKey, setOpenKey] = useState('0-0')

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return copy.groups
    return copy.groups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (it) =>
            it.q.toLowerCase().includes(q) || it.a.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.items.length > 0)
  }, [copy.groups, query])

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

          <label className="nn-faq-search">
            <Search size={15} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'id'
                  ? 'Cari pertanyaan (mis. peti kayu, custom, garansi)...'
                  : 'Search questions (e.g. shipping, custom, warranty)...'
              }
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </label>
        </div>
      </section>

      <section className="nn-faq-section">
        <div className="page-wrap nn-faq-wrap">
          {filteredGroups.length === 0 ? (
            <div className="catalog-empty-state">
              <p>
                {lang === 'id'
                  ? `Tidak ada FAQ yang cocok dengan "${query}".`
                  : `No FAQ matched "${query}".`}
              </p>
              <button
                type="button"
                className="nn-btn-outline"
                onClick={() => setQuery('')}
              >
                {lang === 'id' ? 'Reset pencarian' : 'Reset search'}
              </button>
            </div>
          ) : (
            filteredGroups.map((group, gIdx) => (
              <div key={group.title} className="nn-faq-group">
                <h2 className="nn-faq-group-title">{group.title}</h2>
                <div className="nn-faq-list">
                  {group.items.map((item, iIdx) => {
                    const key = `${gIdx}-${iIdx}`
                    const isOpen = openKey === key || Boolean(query.trim())
                    return (
                      <div
                        key={item.q}
                        className={`nn-faq-item ${isOpen ? 'is-open' : ''}`}
                      >
                        <button
                          type="button"
                          className="nn-faq-trigger"
                          onClick={() => setOpenKey(isOpen ? '' : key)}
                          aria-expanded={isOpen}
                        >
                          <span>{item.q}</span>
                          <ChevronDown size={16} className="nn-faq-chevron" />
                        </button>
                        {isOpen && (
                          <div className="nn-faq-answer">
                            <p>{item.a}</p>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))
          )}

          <div className="nn-faq-footer-box">
            <strong>{copy.stillNeedHelp}</strong>
            <a
              href={buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="nn-btn-solid"
            >
              <span>{copy.chatCta}</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <NewsletterStrip lang={lang} variant="centered" onNotify={onNotify} />
    </main>
  )
}
