import { Instagram, Lock, MessageCircle } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { NAV_COPY } from '../data/pagesData'
import { Link } from '../utils/router'

export default function Footer({ lang, t }) {
  const { studio } = useStore()
  const nav = NAV_COPY[lang]
  const igHandle = String(studio.instagram || '@rindurumah.id').replace(/^@/, '')

  return (
    <footer className="nn-footer">
      <div className="page-wrap nn-footer-inner">
        {/* Minimalist Left-Aligned Link Stack (Nichinichi Sand Footer Architecture) */}
        <nav className="nn-footer-links" aria-label="Footer navigation">
          <Link to="/faq" className="nn-footer-link">
            {nav.faq}
          </Link>
          <Link to="/service-promise" className="nn-footer-link">
            {nav.servicePromise}
          </Link>
          <Link to="/materials" className="nn-footer-link">
            {nav.materials}
          </Link>
          <Link to="/privacy" className="nn-footer-link">
            {nav.privacyPolicy}
          </Link>
          <Link to="/refund-policy" className="nn-footer-link">
            {nav.refundPolicy}
          </Link>
          <Link to="/contact" className="nn-footer-link">
            {nav.contact}
          </Link>
          <Link to="/terms" className="nn-footer-link">
            {nav.termsPolicy}
          </Link>
        </nav>

        {/* Centered Social Row */}
        <div className="nn-footer-socials">
          <a
            href={`https://instagram.com/${igHandle}`}
            target="_blank"
            rel="noreferrer"
            className="nn-footer-social-btn"
            aria-label="Instagram"
          >
            <Instagram size={18} strokeWidth={1.6} />
          </a>
          <a
            href={buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)}
            target="_blank"
            rel="noreferrer"
            className="nn-footer-social-btn"
            aria-label="WhatsApp"
          >
            <MessageCircle size={18} strokeWidth={1.6} />
          </a>
        </div>

        {/* Centered Legal & Subtle Admin Link */}
        <div className="nn-footer-bottom">
          <span>{nav.copyright(studio.brand)}</span>
          <span className="nn-footer-sep">·</span>
          <Link to="/admin" className="nn-footer-admin">
            <Lock size={10} />
            <span>{t.adminLink}</span>
          </Link>
        </div>
      </div>
    </footer>
  )
}
