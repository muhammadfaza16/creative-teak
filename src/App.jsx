import { useEffect, useMemo, useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import QuickViewModal from './components/QuickViewModal'
import SavedDrawer from './components/SavedDrawer'
import { useStore } from './context/StoreContext'
import { COPY } from './data/catalog'
import AdminPage from './pages/AdminPage'
import CategoryPage from './pages/CategoryPage'
import HomePage from './pages/HomePage'
import ProductDetailPage from './pages/ProductDetailPage'
import { usePathname } from './utils/router'

export default function App() {
  const pathname = usePathname()
  const { products } = useStore()
  const [lang, setLang] = useState('en')
  const [savedIds, setSavedIds] = useState([])
  const [quickViewPiece, setQuickViewPiece] = useState(null)
  const [showSavedDrawer, setShowSavedDrawer] = useState(false)
  const [angleMap, setAngleMap] = useState({})
  const [activeSwatch, setActiveSwatch] = useState('honey')

  const t = COPY[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Parse route cleanly: /, /admin, /category/:slug, /product/:id
  const route = useMemo(() => {
    const clean = pathname.replace(/\/+$/, '') || '/'
    if (clean === '/admin' || clean.startsWith('/admin/')) {
      return { page: 'admin' }
    }
    if (clean.startsWith('/category/')) {
      return { page: 'category', slug: clean.slice('/category/'.length) }
    }
    if (clean.startsWith('/product/')) {
      return { page: 'product', id: clean.slice('/product/'.length) }
    }
    return { page: 'home' }
  }, [pathname])

  const activeCategorySlug = useMemo(() => {
    if (route.page === 'category') return route.slug
    if (route.page === 'product') {
      const found = products.find((p) => p.id === route.id)
      return found ? found.room : null
    }
    return null
  }, [route, products])

  const savedProducts = useMemo(
    () => products.filter((p) => savedIds.includes(p.id) && p.status !== 'draft'),
    [savedIds, products]
  )

  const toggleSave = (id) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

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
        activeCategorySlug={activeCategorySlug}
        savedCount={savedProducts.length}
        onOpenSaved={() => setShowSavedDrawer(true)}
      />

      {route.page === 'category' ? (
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
    </div>
  )
}
