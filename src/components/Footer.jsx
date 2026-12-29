import { ArrowUpRight, Lock } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { NAV_COPY } from '../data/pagesData'
import { Link } from '../utils/router'

export default function Footer({ lang, t }) {
  const { categories, studio } = useStore()
  const nav = NAV_COPY[lang]

  return (
    <footer className="studio-footer">
      <div className="page-wrap">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" aria-label={studio.brand}>
              <BrandLogo size="lg" variant="stacked" showTagline tagline={t.tagline} />
            </Link>
            <p className="footer-note">{t.footerNote}</p>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">{nav.footerCollections}</span>
            <Link to="/catalog" className="footer-link">
              {nav.allProducts}
            </Link>
            {categories.map((cat) => (
              <Link key={cat.slug} to={`/category/${cat.slug}`} className="footer-link">
                {cat.name[lang] || cat.name.en}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <span className="footer-col-title">{nav.footerStudio}</span>
            <Link to="/custom" className="footer-link">
              {nav.custom}
            </Link>
            <Link to="/materials" className="footer-link">
              {nav.materials}
            </Link>
            <Link to="/reviews" className="footer-link">
              {nav.reviews}
            </Link>
            <Link to="/about" className="footer-link">
              {nav.about}
            </Link>
            <Link to="/contact" className="footer-link">
              {nav.contact}
            </Link>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">{nav.footerConnect}</span>
            <span className="footer-static">{studio.location}</span>
            <span className="footer-static">{nav.hours}</span>
            <span className="footer-static">{studio.instagram}</span>
            <a
              href={buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="footer-wa-link"
            >
              <span>{t.waDirect}</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{nav.copyright(studio.brand)}</span>
          <Link to="/admin" className="footer-admin-link">
            <Lock size={11} />
            <span>{t.adminLink}</span>
          </Link>
        </div>
      </div>
    </footer>
  )
}
