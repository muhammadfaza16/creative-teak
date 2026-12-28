import { ArrowUpRight, Bookmark, LogOut, User } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { Link } from '../utils/router'

export default function Header({
  lang,
  setLang,
  t,
  pathname,
  activeCategorySlug,
  savedCount,
  onOpenSaved,
  onOpenAuth,
  onSignOut,
}) {
  const { categories, studio, user } = useStore()
  const isHome = pathname === '/'

  return (
    <header className="topbar">
      <Link to="/" className="topbar-brand" aria-label={studio.brand}>
        <BrandLogo showTagline tagline={t.tagline} />
      </Link>

      <nav className="topbar-nav" aria-label="Primary categories">
        <Link to="/" className={`nav-pill ${isHome ? 'is-active' : ''}`}>
          {t.home}
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            to={`/category/${cat.slug}`}
            className={`nav-pill ${activeCategorySlug === cat.slug ? 'is-active' : ''}`}
          >
            {cat.name[lang] || cat.name.en}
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
          <ArrowUpRight size={14} />
        </a>
      </div>
    </header>
  )
}
