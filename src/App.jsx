import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import AuthModal from './components/AuthModal'
import Footer from './components/Footer'
import Header from './components/Header'
import QuickViewModal from './components/QuickViewModal'
import SavedDrawer from './components/SavedDrawer'
import { useStore } from './context/StoreContext'
import { COPY } from './data/catalog'
import { NAV_COPY } from './data/pagesData'
import AboutPage from './pages/AboutPage'
import AdminPage from './pages/AdminPage'
import CatalogPage from './pages/CatalogPage'
import CategoryPage from './pages/CategoryPage'
import ContactPage from './pages/ContactPage'
import CustomPage from './pages/CustomPage'
import HomePage from './pages/HomePage'
import MaterialsPage from './pages/MaterialsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import ReviewsPage from './pages/ReviewsPage'
import { usePathname } from './utils/router'

const SAVED_STORAGE_KEY = 'creative_teak_saved_v1'
const LANG_STORAGE_KEY = 'creative_teak_lang_v1'

function loadLang() {
  if (typeof window === 'undefined') return 'en'
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY)
    return saved === 'id' ? 'id' : 'en'
  } catch {
    return 'en'
  }
}

function loadSavedIds() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function App() {
  const pathname = usePathname()
  const { products, categories, studio, signOut } = useStore()
  const [lang, setLang] = useState(loadLang)
  const [savedIds, setSavedIds] = useState(loadSavedIds)
  const [quickViewPiece, setQuickViewPiece] = useState(null)
  const [showSavedDrawer, setShowSavedDrawer] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [angleMap, setAngleMap] = useState({})
  const [activeSwatch, setActiveSwatch] = useState('natural')
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  const t = COPY[lang]

  const showToast = useCallback((message, actionLabel = null, onAction = null) => {
    setToast({ message, actionLabel, onAction })
    window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      // ignore storage errors
    }
  }, [lang])

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds))
    } catch {
      // ignore storage errors
    }
  }, [savedIds])

  // Parse all storefront & admin routes cleanly
  const route = useMemo(() => {
    const clean = pathname.replace(/\/+$/, '') || '/'
    if (clean === '/admin' || clean.startsWith('/admin/')) return { page: 'admin' }
    if (clean === '/catalog') return { page: 'catalog' }
    if (clean === '/custom') return { page: 'custom' }
    if (clean === '/materials') return { page: 'materials' }
    if (clean === '/about') return { page: 'about' }
    if (clean === '/reviews') return { page: 'reviews' }
    if (clean === '/contact') return { page: 'contact' }
    if (clean.startsWith('/category/')) {
      return { page: 'category', slug: clean.slice('/category/'.length) }
    }
    if (clean.startsWith('/product/')) {
      return { page: 'product', id: clean.slice('/product/'.length) }
    }
    return { page: 'home' }
  }, [pathname])

  // Dynamic browser tab title per route
  useEffect(() => {
    const brand = studio.brand || 'rindurumah'
    const nav = NAV_COPY[lang]
    if (route.page === 'admin') {
      document.title = `Studio Admin — ${brand}`
      return
    }
    if (route.page === 'catalog') {
      document.title = `${nav.catalog} — ${brand}`
      return
    }
    if (route.page === 'custom') {
      document.title = `${nav.custom} — ${brand}`
      return
    }
    if (route.page === 'materials') {
      document.title = `${nav.materials} — ${brand}`
      return
    }
    if (route.page === 'about') {
      document.title = `${nav.about} — ${brand}`
      return
    }
    if (route.page === 'reviews') {
      document.title = `${nav.reviews} — ${brand}`
      return
    }
    if (route.page === 'contact') {
      document.title = `${nav.contact} — ${brand}`
      return
    }
    if (route.page === 'category') {
      const cat = categories.find((c) => c.slug === route.slug)
      const name = cat ? cat.name[lang] || cat.name.en : route.slug
      document.title = `${name} — ${brand}`
      return
    }
    if (route.page === 'product') {
      const item = products.find((p) => p.id === route.id)
      document.title = item ? `${item.name} — ${brand}` : `${brand}`
      return
    }
    document.title =
      lang === 'id'
        ? `${brand} — Furnitur Jati Solid untuk Keseharian Rumah`
        : `${brand} — Solid Teak Furniture for Everyday Living`
  }, [route, lang, studio.brand, categories, products])

  const savedProducts = useMemo(
    () => products.filter((p) => savedIds.includes(p.id) && p.status !== 'draft'),
    [savedIds, products]
  )

  const toggleSave = useCallback(
    (id) => {
      const target = products.find((p) => p.id === id)
      setSavedIds((prev) => {
        const exists = prev.includes(id)
        const next = exists ? prev.filter((x) => x !== id) : [...prev, id]
        if (target) {
          if (exists) {
            showToast(
              lang === 'id'
                ? `Dihapus dari pilihan: ${target.name}`
                : `Removed ${target.name} from saved`
            )
          } else {
            showToast(
              lang === 'id' ? `Tersimpan: ${target.name}` : `Saved ${target.name}`,
              lang === 'id' ? 'Lihat Daftar' : 'View List',
              () => setShowSavedDrawer(true)
            )
          }
        }
        return next
      })
    },
    [products, lang, showToast]
  )

  const setAngleIndex = (id, idx) => setAngleMap((prev) => ({ ...prev, [id]: idx }))

  if (route.page === 'admin') {
    return <AdminPage />
  }

  return (
    <div className="app-shell">
      <Header
        lang={lang}
        setLang={setLang}
        t={t}
        pathname={pathname}
        savedCount={savedProducts.length}
        onOpenSaved={() => setShowSavedDrawer(true)}
        onOpenAuth={() => setShowAuthModal(true)}
        onSignOut={async () => {
          await signOut()
          showToast(lang === 'id' ? 'Berhasil keluar' : 'Signed out')
        }}
      />

      {route.page === 'catalog' ? (
        <CatalogPage
          lang={lang}
          t={t}
          savedIds={savedIds}
          angleMap={angleMap}
          onSetAngle={setAngleIndex}
          onToggleSave={toggleSave}
          onQuickView={setQuickViewPiece}
        />
      ) : route.page === 'custom' ? (
        <CustomPage lang={lang} />
      ) : route.page === 'materials' ? (
        <MaterialsPage lang={lang} />
      ) : route.page === 'about' ? (
        <AboutPage lang={lang} />
      ) : route.page === 'reviews' ? (
        <ReviewsPage lang={lang} />
      ) : route.page === 'contact' ? (
        <ContactPage lang={lang} t={t} />
      ) : route.page === 'category' ? (
        <CategoryPage
          slug={route.slug}
          lang={lang}
          t={t}
          savedIds={savedIds}
          angleMap={angleMap}
          onSetAngle={setAngleIndex}
          onToggleSave={toggleSave}
          onQuickView={setQuickViewPiece}
        />
      ) : route.page === 'product' ? (
        <ProductDetailPage
          productId={route.id}
          lang={lang}
          t={t}
          savedIds={savedIds}
          angleMap={angleMap}
          onSetAngle={setAngleIndex}
          onToggleSave={toggleSave}
          onQuickView={setQuickViewPiece}
          onNotify={showToast}
          onOpenAuth={() => setShowAuthModal(true)}
        />
      ) : (
        <HomePage
          lang={lang}
          t={t}
          savedIds={savedIds}
          angleMap={angleMap}
          activeSwatch={activeSwatch}
          setActiveSwatch={setActiveSwatch}
          onSetAngle={setAngleIndex}
          onToggleSave={toggleSave}
          onQuickView={setQuickViewPiece}
        />
      )}

      <Footer lang={lang} t={t} />

      <QuickViewModal
        item={quickViewPiece}
        lang={lang}
        t={t}
        isSaved={quickViewPiece ? savedIds.includes(quickViewPiece.id) : false}
        angleIdx={quickViewPiece ? angleMap[quickViewPiece.id] ?? 0 : 0}
        onSetAngle={setAngleIndex}
        onToggleSave={toggleSave}
        onClose={() => setQuickViewPiece(null)}
      />

      <SavedDrawer
        isOpen={showSavedDrawer}
        items={savedProducts}
        t={t}
        onToggleSave={toggleSave}
        onClear={() => setSavedIds([])}
        onClose={() => setShowSavedDrawer(false)}
      />

      <AuthModal
        isOpen={showAuthModal}
        lang={lang}
        onClose={() => setShowAuthModal(false)}
        onSuccess={(msg) => showToast(msg)}
      />

      {toast && (
        <div className="store-toast" role="status">
          <Check size={14} />
          <span>{toast.message}</span>
          {toast.actionLabel && toast.onAction && (
            <button
              type="button"
              className="store-toast-action"
              onClick={() => {
                setToast(null)
                toast.onAction()
              }}
            >
              {toast.actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
