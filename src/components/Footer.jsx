import { ArrowUpRight, Lock } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { Link } from '../utils/router'

export default function Footer({ lang, t }) {
  const { categories, studio } = useStore()

  return (
    <footer className="studio-footer">
      <div className="page-wrap footer-inner">
        <div className="footer-left">
          <Link to="/" aria-label={studio.brand}>
            <BrandLogo size="lg" showTagline tagline={t.tagline} />
          </Link>
          <p className="footer-note">{t.footerNote}</p>
        </div>

        <div className="footer-mid">
          <strong>{studio.location}</strong>
          <div className="footer-cat-links">
            {categories.map((cat) => (
              <Link key={cat.slug} to={`/category/${cat.slug}`} className="footer-cat-link">
                {cat.name[lang] || cat.name.en}
              </Link>
            ))}
          </div>
          <div className="footer-meta-row">
            <span>{studio.instagram}</span>
            <Link to="/admin" className="footer-admin-link">
              <Lock size={11} />
              <span>{t.adminLink}</span>
            </Link>
          </div>
        </div>

        <div className="footer-right">
          <a
            href={buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            <span>{t.waDirect}</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
