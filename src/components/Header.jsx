import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Bookmark,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  User,
  X,
} from 'lucide-react'
import BrandLogo from './BrandLogo'
import { useStore } from '../context/StoreContext'
import { FURNITURE_TYPES, buildWaLink } from '../data/catalog'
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
  onOpenSearch,
  onSignOut,
}) {
  const { studio, user, categories } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileGroup, setMobileGroup] = useState(null)
  const navRef = useRef(null)
  const hoverCloseTimer = useRef(null)
  const nav = NAV_COPY[lang]

  const clearHoverTimer = () => {
    if (hoverCloseTimer.current) {
      window.clearTimeout(hoverCloseTimer.current)
      hoverCloseTimer.current = null
    }
  }

  const handleHoverEnter = (key) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return
    clearHoverTimer()
    setOpenDropdown(key)
  }

  const handleHoverLeave = () => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return
    clearHoverTimer()
    hoverCloseTimer.current = window.setTimeout(() => {
      setOpenDropdown(null)
    }, 150)
  }

  useEffect(() => () => clearHoverTimer(), [])

  useEffect(() => {
    setMenuOpen(false)
    setOpenDropdown(null)
    setMobileGroup(null)
  }, [pathname])

  useEffect(() => {
    const onDocClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null)
      }
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null)
        setMenuOpen(false)
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenSearch?.()
      }
    }
    document.addEventListener('mousedown', onDocClick)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onOpenSearch])

  const toggleDropdown = (key) => {
    setOpenDropdown((prev) => (prev === key ? null : key))
  }

  return (
    <>
      {/* Sticky Warm Sandstone Announcement Strip (Only this bar stays sticky on scroll) */}
      <div className="announcement-bar announcement-bar--sticky">
        <span>
          {lang === 'id'
            ? '100% Jati Solid Jepara · Gratis konsultasi ukuran & pengiriman peti kayu ke seluruh Indonesia'
            : '100% Solid Jepara Teak · Free sizing consultation & wooden crate delivery across Indonesia'}
        </span>
      </div>

      {/* Nichinichi-Style 2-Tier Centered Header (Scrolls away cleanly) */}
      <header className="nn-header" ref={navRef}>
        <div className="page-wrap nn-header-inner">
          {/* Tier 1: Search & Lang Left · Centered Brand Logo · Account & Saved Right */}
          <div className="nn-header-top">
            <div className="nn-header-left">
              <button
                type="button"
                className="nn-mobile-trigger"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? nav.closeMenu : nav.menu}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>

              <button
                type="button"
                className="nn-icon-btn nn-search-trigger"
                onClick={onOpenSearch}
                aria-label={nav.search}
                title={`${nav.search} (Ctrl+K)`}
              >
                <Search size={18} strokeWidth={1.7} />
              </button>

              <div className="nn-lang-toggle" role="group" aria-label="Language switch">
                <button
                  type="button"
                  className={lang === 'en' ? 'is-active' : ''}
                  onClick={() => setLang('en')}
                >
                  EN
                </button>
                <span className="nn-lang-slash">/</span>
                <button
                  type="button"
                  className={lang === 'id' ? 'is-active' : ''}
                  onClick={() => setLang('id')}
                >
                  ID
                </button>
              </div>
            </div>

            <Link to="/" className="nn-header-brand" aria-label={studio.brand}>
              <BrandLogo showTagline tagline={t.tagline} />
            </Link>

            <div className="nn-header-right">
              {user ? (
                <div className="nn-user-inline">
                  <span className="nn-user-name" title={user.displayName}>
                    {user.displayName}
                  </span>
                  <button
                    type="button"
                    className="nn-icon-btn"
                    onClick={onSignOut}
                    title={lang === 'id' ? 'Keluar' : 'Sign out'}
                    aria-label={lang === 'id' ? 'Keluar' : 'Sign out'}
                  >
                    <LogOut size={16} strokeWidth={1.7} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="nn-icon-btn"
                  onClick={onOpenAuth}
                  aria-label={lang === 'id' ? 'Masuk' : 'Sign in'}
                  title={lang === 'id' ? 'Masuk' : 'Sign in'}
                >
                  <User size={18} strokeWidth={1.7} />
                </button>
              )}

              <button
                type="button"
                className={`nn-icon-btn nn-saved-icon-btn ${savedCount > 0 ? 'has-items' : ''}`}
                onClick={onOpenSaved}
                aria-label={t.saved}
                title={t.saved}
              >
                <Bookmark size={18} strokeWidth={1.7} />
                {savedCount > 0 && <span className="nn-saved-badge">{savedCount}</span>}
              </button>
            </div>
          </div>

          {/* Tier 2: Centered Horizontal Navigation with Clean Cream Dropdowns */}
          <nav className="nn-header-nav" aria-label="Primary navigation">
            <Link to="/" className={`nn-nav-link ${pathname === '/' ? 'is-active' : ''}`}>
              {nav.home}
            </Link>

            {/* View by Type Dropdown */}
            <div
              className="nn-nav-dropdown-wrap"
              onMouseEnter={() => handleHoverEnter('type')}
              onMouseLeave={handleHoverLeave}
            >
              <button
                type="button"
                className={`nn-nav-link nn-nav-dropdown-btn ${
                  pathname.startsWith('/type/') || pathname === '/catalog' ? 'is-active' : ''
                }`}
                onClick={() => toggleDropdown('type')}
                aria-expanded={openDropdown === 'type'}
              >
                <span>{nav.byType}</span>
                <ChevronDown
                  size={13}
                  className={`nn-nav-caret ${openDropdown === 'type' ? 'is-open' : ''}`}
                />
              </button>

              {openDropdown === 'type' && (
                <div className="nn-dropdown-menu" role="menu">
                  <Link to="/catalog" className="nn-dropdown-item nn-dropdown-item--all">
                    {nav.allProducts}
                  </Link>
                  {FURNITURE_TYPES.map((ft) => (
                    <Link
                      key={ft.slug}
                      to={`/type/${ft.slug}`}
                      className={`nn-dropdown-item ${
                        pathname === `/type/${ft.slug}` ? 'is-active' : ''
                      }`}
                    >
                      {ft.name[lang] || ft.name.en}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* View by Rooms Dropdown */}
            <div
              className="nn-nav-dropdown-wrap"
              onMouseEnter={() => handleHoverEnter('room')}
              onMouseLeave={handleHoverLeave}
            >
              <button
                type="button"
                className={`nn-nav-link nn-nav-dropdown-btn ${
                  pathname.startsWith('/category/') ? 'is-active' : ''
                }`}
                onClick={() => toggleDropdown('room')}
                aria-expanded={openDropdown === 'room'}
              >
                <span>{nav.byRoom}</span>
                <ChevronDown
                  size={13}
                  className={`nn-nav-caret ${openDropdown === 'room' ? 'is-open' : ''}`}
                />
              </button>

              {openDropdown === 'room' && (
                <div className="nn-dropdown-menu" role="menu">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/category/${cat.slug}`}
                      className={`nn-dropdown-item ${
                        pathname === `/category/${cat.slug}` ? 'is-active' : ''
                      }`}
                    >
                      {cat.name[lang] || cat.name.en}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/lookbook"
              className={`nn-nav-link ${pathname === '/lookbook' ? 'is-active' : ''}`}
            >
              {nav.lookbook}
            </Link>

            <Link
              to="/service-promise"
              className={`nn-nav-link ${pathname === '/service-promise' ? 'is-active' : ''}`}
            >
              {nav.servicePromise}
            </Link>

            <Link
              to="/custom"
              className={`nn-nav-link ${pathname === '/custom' ? 'is-active' : ''}`}
            >
              {nav.custom}
            </Link>

            <Link
              to="/faq"
              className={`nn-nav-link ${pathname === '/faq' ? 'is-active' : ''}`}
            >
              {nav.faq}
            </Link>

            <Link
              to="/journal"
              className={`nn-nav-link ${
                pathname === '/journal' || pathname.startsWith('/journal/') ? 'is-active' : ''
              }`}
            >
              {nav.journal}
            </Link>

            <Link
              to="/about"
              className={`nn-nav-link ${pathname === '/about' ? 'is-active' : ''}`}
            >
              {nav.about}
            </Link>

            <Link
              to="/contact"
              className={`nn-nav-link ${pathname === '/contact' ? 'is-active' : ''}`}
            >
              {nav.contact}
            </Link>
          </nav>
        </div>
      </header>

      {/* Clean Mobile Drawer */}
      {menuOpen && (
        <div className="mobile-nav-overlay" onClick={() => setMenuOpen(false)}>
          <nav
            className="mobile-nav-panel nn-mobile-drawer"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nn-mobile-top-row">
              <div className="nn-lang-toggle" role="group" aria-label="Language switch">
                <button
                  type="button"
                  className={lang === 'en' ? 'is-active' : ''}
                  onClick={() => setLang('en')}
                >
                  EN
                </button>
                <span className="nn-lang-slash">/</span>
                <button
                  type="button"
                  className={lang === 'id' ? 'is-active' : ''}
                  onClick={() => setLang('id')}
                >
                  ID
                </button>
              </div>
              <button
                type="button"
                className="nn-icon-btn"
                onClick={() => {
                  setMenuOpen(false)
                  onOpenSearch?.()
                }}
                aria-label={nav.search}
              >
                <Search size={18} />
              </button>
            </div>

            <Link to="/" className={`mobile-nav-link ${pathname === '/' ? 'is-active' : ''}`}>
              {nav.home}
            </Link>

            <div className="nn-mobile-acc">
              <button
                type="button"
                className="mobile-nav-link nn-mobile-acc-btn"
                onClick={() => setMobileGroup((g) => (g === 'type' ? null : 'type'))}
              >
                <span>{nav.byType}</span>
                <ChevronDown
                  size={15}
                  className={`nn-nav-caret ${mobileGroup === 'type' ? 'is-open' : ''}`}
                />
              </button>
              {mobileGroup === 'type' && (
                <div className="nn-mobile-sublist">
                  <Link to="/catalog" className="nn-mobile-sublink">
                    {nav.allProducts}
                  </Link>
                  {FURNITURE_TYPES.map((ft) => (
                    <Link key={ft.slug} to={`/type/${ft.slug}`} className="nn-mobile-sublink">
                      {ft.name[lang] || ft.name.en}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="nn-mobile-acc">
              <button
                type="button"
                className="mobile-nav-link nn-mobile-acc-btn"
                onClick={() => setMobileGroup((g) => (g === 'room' ? null : 'room'))}
              >
                <span>{nav.byRoom}</span>
                <ChevronDown
                  size={15}
                  className={`nn-nav-caret ${mobileGroup === 'room' ? 'is-open' : ''}`}
                />
              </button>
              {mobileGroup === 'room' && (
                <div className="nn-mobile-sublist">
                  {categories.map((cat) => (
                    <Link key={cat.slug} to={`/category/${cat.slug}`} className="nn-mobile-sublink">
                      {cat.name[lang] || cat.name.en}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/lookbook" className={`mobile-nav-link ${pathname === '/lookbook' ? 'is-active' : ''}`}>
              {nav.lookbook}
            </Link>
            <Link to="/service-promise" className={`mobile-nav-link ${pathname === '/service-promise' ? 'is-active' : ''}`}>
              {nav.servicePromise}
            </Link>
            <Link to="/custom" className={`mobile-nav-link ${pathname === '/custom' ? 'is-active' : ''}`}>
              {nav.custom}
            </Link>
            <Link to="/materials" className={`mobile-nav-link ${pathname === '/materials' ? 'is-active' : ''}`}>
              {nav.materials}
            </Link>
            <Link to="/faq" className={`mobile-nav-link ${pathname === '/faq' ? 'is-active' : ''}`}>
              {nav.faq}
            </Link>
            <Link to="/journal" className={`mobile-nav-link ${pathname.startsWith('/journal') ? 'is-active' : ''}`}>
              {nav.journal}
            </Link>
            <Link to="/reviews" className={`mobile-nav-link ${pathname === '/reviews' ? 'is-active' : ''}`}>
              {nav.reviews}
            </Link>
            <Link to="/about" className={`mobile-nav-link ${pathname === '/about' ? 'is-active' : ''}`}>
              {nav.about}
            </Link>
            <Link to="/contact" className={`mobile-nav-link ${pathname === '/contact' ? 'is-active' : ''}`}>
              {nav.contact}
            </Link>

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
