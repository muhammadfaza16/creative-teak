import { ArrowUpRight } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { POLICY_PAGE_COPY } from '../data/pagesData'

export default function PolicyPage({ policyKey = 'privacy', lang, t }) {
  const { studio } = useStore()
  const data = (POLICY_PAGE_COPY[policyKey] || POLICY_PAGE_COPY.privacy)[lang]

  return (
    <main className="subpage-main">
      <section className="nn-collection-banner">
        <div className="page-wrap nn-policy-wrap">
          <span className="nn-eyebrow">{data.kicker}</span>
          <h1 className="nn-collection-title">{data.title}</h1>
          <p className="nn-policy-updated">{data.updated}</p>
        </div>
      </section>

      <section className="nn-policy-body">
        <div className="page-wrap nn-policy-wrap">
          {data.sections.map((sec) => (
            <div key={sec.heading} className="nn-policy-sec">
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </div>
          ))}

          <div className="nn-policy-contact">
            <span>
              {lang === 'id'
                ? 'Ada pertanyaan soal kebijakan ini?'
                : 'Questions about this policy?'}
            </span>
            <a
              href={buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="nn-text-underline-link"
            >
              <span>{t.waDirect}</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
