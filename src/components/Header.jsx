import { useEffect, useState } from 'react'
import { ArrowUpRight, Bookmark, LogOut, Menu, User, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { NAV_COPY } from '../data/pagesData'
import { Link } from '../utils/router'

export default function Header({
  lang,
  setLang,
  t,
  pathname,
  savedCount,
  onOpenSaved,
  onOpenAuth,
  onSignOut,
}) {
  const { studio, user } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = NAV_COPY[lang]

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const navItems = [
    { to: '/catalog', label: nav.catalog, match: (p) => p === '/catalog' || p.startsWith('/category/') || p.startsWith('/product/') },
    { to: '/custom', label: nav.custom, match: (p) => p === '/custom' },
    { to: '/materials', label: nav.materials, match: (p) => p === '/materials' },
    { to: '/reviews', label: nav.reviews, match: (p) => p === '/reviews' },
    { to: '/about', label: nav.about, match: (p) => p === '/about' },
    { to: '/contact', label: nav.contact, match: (p) => p === '/contact' },
  ]

  return (
    <>
      {/* Calm Warm Sandstone Announcement Strip */}
      <div className="announcement-bar">
        <span>
          {lang === 'id'
            ? 'Dibuat di Jepara untuk ruang yang bikin betah pulang · Pengiriman peti kayu ke seluruh Indonesia'
            : 'Made in Jepara for spaces you love coming home to · Wooden crate delivery across Indonesia'}
        </span>
      </div>

      <header className="topbar">
        <Link to="/" className="topbar-brand" aria-label={studio.brand}>
          <BrandLogo showTagline tagline={t.tagline} />
        </Link>

        <nav className="topbar-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-pill ${item.match(pathname) ? 'is-active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="topbar-actions">
          <div className="lang-switch" role="group" aria-label="Language switch">
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'id' ? 'is-active' : ''}`}
              onClick={() => setLang('id')}
            >
              ID
            </button>
          </div>

          {user ? (
            <div className="header-user-pill">
              <User size={13} />
              <span className="header-user-name">{user.displayName}</span>
              <button
                type="button"
                className="header-signout-btn"
                onClick={onSignOut}
                title={lang === 'id' ? 'Keluar' : 'Sign out'}
                aria-label={lang === 'id' ? 'Keluar' : 'Sign out'}
              >
                <LogOut size={12} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="header-auth-btn"
              onClick={onOpenAuth}
              aria-label={lang === 'id' ? 'Masuk' : 'Sign in'}
            >
              <User size={14} />
              <span className="saved-label-text">{lang === 'id' ? 'Masuk' : 'Sign In'}</span>
            </button>
          )}

          <button
            type="button"
            className={`saved-trigger ${savedCount > 0 ? 'has-items' : ''}`}
            onClick={onOpenSaved}
            aria-label={t.saved}
          >
            <Bookmark size={14} />
            <span className="saved-label-text">{t.saved}</span>
            <span className="saved-count">{savedCount}</span>
          </button>

          <a
            href={buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)}
            target="_blank"
            rel="noreferrer"
            className="wa-header-btn"
          >
            <span>{t.waDirect}</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? nav.closeMenu : nav.menu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Clean Mobile Slide-Down Navigation */}
      {menuOpen && (
        <div className="mobile-nav-overlay" onClick={() => setMenuOpen(false)}>
          <nav
            className="mobile-nav-panel"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <Link
              to="/"
              className={`mobile-nav-link ${pathname === '/' ? 'is-active' : ''}`}
            >
              {t.home}
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`mobile-nav-link ${item.match(pathname) ? 'is-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mobile-nav-foot">
              <a
                href={buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <span>{t.waDirect}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
