import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Database,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Layers,
  LayoutGrid,
  Lock,
  LogOut,
  MessageCircle,
  MessageSquare,
  Package,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Trash2,
  Upload,
} from 'lucide-react'
import BrandLogo from '../components/BrandLogo'
import CategoryEditorModal from '../components/admin/CategoryEditorModal'
import ProductEditorModal from '../components/admin/ProductEditorModal'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { Link } from '../utils/router'

const AUTH_SESSION_KEY = 'creative_teak_admin_unlocked'

export default function AdminPage() {
  const {
    mode,
    isSupabaseConfigured,
    session,
    user,
    studio,
    hero,
    categories,
    products,
    publishedProducts,
    comments,
    commentsTableReady,
    storageWarning,
    signIn,
    signOut,
    uploadMedia,
    saveProduct,
    deleteProduct,
    duplicateProduct,
    toggleProductStatus,
    saveCategory,
    deleteCategory,
    replyToComment,
    deleteComment,
    updateStudio,
    updateHero,
    exportJson,
    importJson,
    resetAll,
  } = useStore()

  // Local Demo PIN unlock (only used when Supabase .env is not configured yet)
  const [localUnlocked, setLocalUnlocked] = useState(() => {
    try {
      return window.sessionStorage.getItem(AUTH_SESSION_KEY) === '1'
    } catch {
      return false
    }
  })

  // Auth form inputs
  const [pinInput, setPinInput] = useState('')
  const [emailInput, setEmailInput] = useState('')
  const [passwordInput, setPasswordInput] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')

  const unlocked = isSupabaseConfigured ? Boolean(session) : localUnlocked

  const [activeTab, setActiveTab] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [catFilter, setCatFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const [editingProduct, setEditingProduct] = useState(undefined)
  const [editingCategory, setEditingCategory] = useState(undefined)
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const [replyDrafts, setReplyDrafts] = useState({})
  const [commentFilter, setCommentFilter] = useState('all')
  const [toast, setToast] = useState('')

  const [studioDraft, setStudioDraft] = useState(studio)
  const [heroDraft, setHeroDraft] = useState(hero)
  const [heroLang, setHeroLang] = useState('en')
  const [uploadingHero, setUploadingHero] = useState(false)

  useEffect(() => {
    setStudioDraft(studio)
  }, [studio])

  useEffect(() => {
    setHeroDraft(hero)
  }, [hero])

  const showToast = (msg) => {
    setToast(msg)
    window.clearTimeout(window.__ctToastTimer)
    window.__ctToastTimer = window.setTimeout(() => setToast(''), 3000)
  }

  const handleSupabaseLogin = async (e) => {
    e.preventDefault()
    setAuthLoading(true)
    setAuthError('')
    try {
      await signIn(emailInput.trim(), passwordInput)
      setPasswordInput('')
    } catch (err) {
      setAuthError(err.message || 'Invalid email or password.')
    } finally {
      setAuthLoading(false)
    }
  }

  const handleLocalUnlock = (e, bypassPin = null) => {
    if (e) e.preventDefault()
    const attempt = bypassPin ?? pinInput.trim()
    if (attempt === (studio.adminPin || '2026')) {
      setLocalUnlocked(true)
      setAuthError('')
      try {
        window.sessionStorage.setItem(AUTH_SESSION_KEY, '1')
      } catch {
        // ignore
      }
    } else {
      setAuthError('Incorrect Studio PIN. Try demo PIN: 2026')
    }
  }

  const handleLockOrLogout = async () => {
    if (isSupabaseConfigured) {
      await signOut()
      return
    }
    setLocalUnlocked(false)
    setPinInput('')
    try {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY)
    } catch {
      // ignore
    }
  }

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (catFilter !== 'all' && p.room !== catFilter) return false
      if (statusFilter !== 'all' && (p.status || 'published') !== statusFilter) return false
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          p.name.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.dimensions.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [products, catFilter, statusFilter, searchQuery])

  const draftCount = products.length - publishedProducts.length
  const unrepliedCount = useMemo(
    () => comments.filter((c) => !c.studioReply).length,
    [comments]
  )
  const filteredComments = useMemo(() => {
    if (commentFilter === 'unreplied') return comments.filter((c) => !c.studioReply)
    if (commentFilter === 'replied') return comments.filter((c) => Boolean(c.studioReply))
    return comments
  }, [comments, commentFilter])

  const handleExport = () => {
    const blob = new Blob([exportJson()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `creative-teak-catalog-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Catalog backup exported as JSON.')
  }

  const handleImport = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = async () => {
      try {
        await importJson(String(reader.result || ''))
        showToast('Catalog imported successfully.')
      } catch (err) {
        showToast(err.message || 'Invalid JSON backup file.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const handleHeroImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingHero(true)
    try {
      const url = await uploadMedia(file, 'hero')
      setHeroDraft((prev) => ({ ...prev, image: url }))
      showToast('Hero photo ready — click Save Hero Banner.')
    } catch (err) {
      showToast(err.message || 'Failed to upload hero image.')
    } finally {
      setUploadingHero(false)
      e.target.value = ''
    }
  }

  // Studio Access Gate (Real Supabase Email/Password OR Local Demo PIN)
  if (!unlocked) {
    return (
      <div className="admin-gate-shell">
        <div className="admin-gate-card">
          <div className="admin-gate-top">
            <BrandLogo showTagline tagline="STUDIO CMS" />
            <span className={`piece-badge ${isSupabaseConfigured ? 'tone-cobalt' : 'tone-chartreuse'}`}>
              {isSupabaseConfigured ? 'SUPABASE' : 'LOCAL DEMO'}
            </span>
          </div>

          <div className="admin-gate-body">
            <h1 className="admin-gate-title">Studio Catalog Manager</h1>
            <p className="admin-gate-sub">
              {isSupabaseConfigured
                ? 'Sign in with your Supabase studio admin account to manage live Postgres catalog & media.'
                : 'Running in Local Demo mode. Add Supabase credentials in .env anytime to switch to live Postgres.'}
            </p>

            {isSupabaseConfigured ? (
              <form className="admin-gate-form" onSubmit={handleSupabaseLogin}>
                <label className="admin-field">
                  <span>Admin Email</span>
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="studio@rindurumah.id"
                    required
                    autoFocus
                  />
                </label>

                <label className="admin-field">
                  <span>Password</span>
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </label>

                {authError && <div className="admin-alert">{authError}</div>}

                <button type="submit" className="btn-primary" disabled={authLoading}>
                  <Lock size={14} />
                  <span>{authLoading ? 'Signing in...' : 'Sign In to Studio'}</span>
                </button>
              </form>
            ) : (
              <form className="admin-gate-form" onSubmit={handleLocalUnlock}>
                <label className="admin-field">
                  <span>Studio PIN (Demo: {studio.adminPin || '2026'})</span>
                  <input
                    type="password"
                    inputMode="numeric"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Enter 4-digit PIN"
                    autoFocus
                  />
                </label>

                {authError && <div className="admin-alert">{authError}</div>}

                <div className="admin-gate-actions">
                  <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                    <Lock size={14} />
                    <span>Enter Studio</span>
                  </button>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => handleLocalUnlock(null, studio.adminPin || '2026')}
                  >
                    Demo Access
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="admin-gate-foot">
            <Link to="/" className="breadcrumb-back">
              <ArrowLeft size={14} />
              <span>Back to Storefront</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-shell">
      {/* Left Architectural Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">
          <Link to="/" aria-label="Storefront">
            <BrandLogo showTagline tagline="STUDIO CMS" />
          </Link>
        </div>

        <nav className="admin-nav" aria-label="Admin sections">
          <button
            type="button"
            className={`admin-nav-btn ${activeTab === 'overview' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <LayoutGrid size={15} />
            <span>Overview</span>
          </button>

          <button
            type="button"
            className={`admin-nav-btn ${activeTab === 'products' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <Package size={15} />
            <span>Products</span>
            <span className="admin-nav-count">{products.length}</span>
          </button>

          <button
            type="button"
            className={`admin-nav-btn ${activeTab === 'categories' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            <Layers size={15} />
            <span>Categories</span>
            <span className="admin-nav-count">{categories.length}</span>
          </button>

          <button
            type="button"
            className={`admin-nav-btn ${activeTab === 'comments' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('comments')}
          >
            <MessageSquare size={15} />
            <span>Comments</span>
            <span className="admin-nav-count">{comments.length}</span>
          </button>

          <button
            type="button"
            className={`admin-nav-btn ${activeTab === 'settings' ? 'is-active' : ''}`}
            onClick={() => {
              setStudioDraft(studio)
              setHeroDraft(hero)
              setActiveTab('settings')
            }}
          >
            <SlidersHorizontal size={15} />
            <span>Hero & Studio</span>
          </button>
        </nav>

        <div className="admin-sidebar-foot">
          <div className="admin-db-pill">
            <Database size={12} />
            <span>{mode === 'supabase' ? 'POSTGRES LIVE' : 'LOCAL DEMO'}</span>
          </div>
          {user?.email && <div className="admin-user-email">{user.email}</div>}
          <Link to="/" className="admin-storefront-link">
            <span>Live Storefront</span>
            <ArrowUpRight size={14} />
          </Link>
          <button type="button" className="admin-lock-btn" onClick={handleLockOrLogout}>
            {isSupabaseConfigured ? <LogOut size={13} /> : <Lock size={13} />}
            <span>{isSupabaseConfigured ? 'Sign Out' : 'Lock Session'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <span className="admin-breadcrumb-tag">
              RINDURUMAH / ADMIN · {mode === 'supabase' ? 'SUPABASE POSTGRES' : 'LOCAL MODE'}
            </span>
            <h1 className="admin-page-title">
              {activeTab === 'overview'
                ? 'Studio Overview'
                : activeTab === 'products'
                  ? 'Catalog Pieces'
                  : activeTab === 'categories'
                    ? 'Room Categories'
                    : activeTab === 'comments'
                      ? 'Product Comments'
                      : 'Hero & Studio Settings'}
            </h1>
          </div>

          <div className="admin-topbar-right">
            <Link to="/" className="btn-outline btn-sm">
              <ExternalLink size={13} />
              <span>Storefront</span>
            </Link>
            {activeTab === 'categories' ? (
              <button
                type="button"
                className="btn-primary btn-sm"
                onClick={() => setEditingCategory(null)}
              >
                <Plus size={14} />
                <span>New Category</span>
              </button>
            ) : (
              <button
                type="button"
                className="btn-primary btn-sm"
                onClick={() => setEditingProduct(null)}
              >
                <Plus size={14} />
                <span>New Piece</span>
              </button>
            )}
          </div>
        </header>

        {storageWarning && (
          <div className="admin-content-pad" style={{ paddingBottom: 0 }}>
            <div className="admin-alert">{storageWarning}</div>
          </div>
        )}

        <div className="admin-content-pad">
          {/* ---------------- TAB 1: OVERVIEW ---------------- */}
          {activeTab === 'overview' && (
            <>
              <div className="admin-kpi-grid">
                <div className="admin-kpi-card tone-cream">
                  <span className="admin-kpi-label">TOTAL PIECES</span>
                  <strong className="admin-kpi-value">{products.length}</strong>
                  <span className="admin-kpi-sub">
                    {publishedProducts.length} published · {draftCount} draft
                  </span>
                </div>

                <div className="admin-kpi-card tone-chartreuse">
                  <span className="admin-kpi-label">ROOM CATEGORIES</span>
                  <strong className="admin-kpi-value">{categories.length}</strong>
                  <span className="admin-kpi-sub">Dedicated category pages</span>
                </div>

                <div className="admin-kpi-card tone-cobalt">
                  <span className="admin-kpi-label">WHATSAPP FUNNEL</span>
                  <strong className="admin-kpi-value">ACTIVE</strong>
                  <span className="admin-kpi-sub">+{studio.whatsappNumber}</span>
                </div>

                <div className="admin-kpi-card tone-sage">
                  <span className="admin-kpi-label">DATABASE ENGINE</span>
                  <strong className="admin-kpi-value">
                    {mode === 'supabase' ? 'SUPABASE' : 'LOCAL'}
                  </strong>
                  <span className="admin-kpi-sub">
                    {mode === 'supabase'
                      ? 'Postgres + Storage connected'
                      : 'Add .env to connect Supabase'}
                  </span>
                </div>
              </div>

              <div className="admin-panel-box">
                <div className="admin-panel-head">
                  <div>
                    <h2 className="admin-panel-title">Catalog Quick Control</h2>
                    <p className="admin-panel-sub">
                      Toggle visibility, jump into the editor, or preview live product pages.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-outline btn-sm"
                    onClick={() => setActiveTab('products')}
                  >
                    <span>Manage All ({products.length})</span>
                  </button>
                </div>

                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Piece</th>
                        <th>Category</th>
                        <th>Dimensions</th>
                        <th>Estimate</th>
                        <th>Status</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((item) => {
                        const cat = categories.find((c) => c.slug === item.room)
                        const isDraft = item.status === 'draft'
                        return (
                          <tr key={item.id}>
                            <td>
                              <div className="admin-item-cell">
                                <img
                                  src={(item.images[0] || {}).src || '/images/nightstand.jpg'}
                                  alt={item.name}
                                  className="admin-table-thumb"
                                />
                                <div>
                                  <div className="admin-item-name">{item.name}</div>
                                  <div className="admin-item-code">
                                    {item.code} · {item.images.length} photo(s)
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="admin-mono-pill">
                                {cat ? cat.name.en : item.room}
                              </span>
                            </td>
                            <td className="admin-mono-cell">{item.dimensions}</td>
                            <td className="admin-mono-cell">{item.price}</td>
                            <td>
                              <button
                                type="button"
                                className={`admin-status-pill ${isDraft ? 'is-draft' : 'is-live'}`}
                                onClick={async () => {
                                  try {
                                    await toggleProductStatus(item.id)
                                    showToast(
                                      isDraft
                                        ? `${item.name} published to storefront.`
                                        : `${item.name} moved to draft.`
                                    )
                                  } catch (err) {
                                    showToast(err.message || 'Update failed.')
                                  }
                                }}
                              >
                                {isDraft ? <EyeOff size={12} /> : <Eye size={12} />}
                                <span>{isDraft ? 'Draft' : 'Published'}</span>
                              </button>
                            </td>
                            <td>
                              <div className="admin-row-actions">
                                <button
                                  type="button"
                                  className="admin-icon-btn"
                                  onClick={() => setEditingProduct(item)}
                                  title="Edit piece"
                                >
                                  <Edit3 size={14} />
                                </button>
                                <Link
                                  to={`/product/${item.id}`}
                                  className="admin-icon-btn"
                                  title="View product page"
                                >
                                  <ExternalLink size={14} />
                                </Link>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ---------------- TAB 2: PRODUCTS CRUD ---------------- */}
          {activeTab === 'products' && (
            <div className="admin-panel-box">
              <div className="admin-toolbar">
                <div className="admin-search-box">
                  <Search size={14} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search piece name, code, or dimensions..."
                  />
                </div>

                <div className="admin-filter-group">
                  <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
                    <option value="all">All Categories</option>
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name.en}
                      </option>
                    ))}
                  </select>

                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="all">All Status</option>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Piece</th>
                      <th>Category</th>
                      <th>Specs</th>
                      <th>Status</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.length === 0 ? (
                      <tr>
                        <td colSpan={5} style={{ textAlign: 'center', padding: 36 }}>
                          No pieces match your current filter.
                        </td>
                      </tr>
                    ) : (
                      filteredProducts.map((item) => {
                        const cat = categories.find((c) => c.slug === item.room)
                        const isDraft = item.status === 'draft'
                        const isConfirming = confirmDeleteId === item.id
                        return (
                          <tr key={item.id}>
                            <td>
                              <div className="admin-item-cell">
                                <img
                                  src={(item.images[0] || {}).src || '/images/nightstand.jpg'}
                                  alt={item.name}
                                  className="admin-table-thumb"
                                />
                                <div>
                                  <div className="admin-item-name">{item.name}</div>
                                  <div className="admin-item-code">
                                    {item.code} · /product/{item.id}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="admin-mono-pill">
                                {cat ? cat.name.en : item.room}
                              </span>
                            </td>
                            <td className="admin-mono-cell">
                              <div>{item.price}</div>
                              <div style={{ color: 'var(--ink-muted)', fontSize: '10.5px' }}>
                                {item.dimensions}
                              </div>
                            </td>
                            <td>
                              <button
                                type="button"
                                className={`admin-status-pill ${isDraft ? 'is-draft' : 'is-live'}`}
                                onClick={async () => {
                                  try {
                                    await toggleProductStatus(item.id)
                                    showToast(
                                      isDraft
                                        ? `${item.name} published.`
                                        : `${item.name} set to draft.`
                                    )
                                  } catch (err) {
                                    showToast(err.message || 'Update failed.')
                                  }
                                }}
                              >
                                {isDraft ? <EyeOff size={12} /> : <Eye size={12} />}
                                <span>{isDraft ? 'Draft' : 'Published'}</span>
                              </button>
                            </td>
                            <td>
                              <div className="admin-row-actions">
                                <button
                                  type="button"
                                  className="admin-icon-btn"
                                  onClick={() => setEditingProduct(item)}
                                  title="Edit"
                                >
                                  <Edit3 size={14} />
                                </button>
                                <button
                                  type="button"
                                  className="admin-icon-btn"
                                  onClick={async () => {
                                    try {
                                      await duplicateProduct(item.id)
                                      showToast(`Duplicated ${item.name} as draft.`)
                                    } catch (err) {
                                      showToast(err.message || 'Duplicate failed.')
                                    }
                                  }}
                                  title="Duplicate as draft"
                                >
                                  <Copy size={14} />
                                </button>
                                <Link
                                  to={`/product/${item.id}`}
                                  className="admin-icon-btn"
                                  title="Preview live page"
                                >
                                  <ExternalLink size={14} />
                                </Link>

                                {isConfirming ? (
                                  <button
                                    type="button"
                                    className="admin-confirm-del"
                                    onClick={async () => {
                                      try {
                                        await deleteProduct(item.id)
                                        setConfirmDeleteId(null)
                                        showToast(`Deleted ${item.name}.`)
                                      } catch (err) {
                                        showToast(err.message || 'Delete failed.')
                                      }
                                    }}
                                  >
                                    Confirm?
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    className="admin-icon-btn is-danger"
                                    onClick={() => setConfirmDeleteId(item.id)}
                                    title="Delete"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        )
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ---------------- TAB 3: CATEGORIES CRUD ---------------- */}
          {activeTab === 'categories' && (
            <div className="admin-cat-grid">
              {categories.map((cat) => {
                const count = products.filter((p) => p.room === cat.slug).length
                return (
                  <div key={cat.slug} className="admin-cat-card">
                    <div className="admin-cat-cover">
                      <img src={cat.cover} alt={cat.name.en} />
                      <span className={`category-pill tone-${cat.tone}`}>{cat.code}</span>
                    </div>
                    <div className="admin-cat-body">
                      <div className="category-card-top">
                        <h3 className="category-card-title">{cat.name.en}</h3>
                        <span className="category-count">{count} piece(s)</span>
                      </div>
                      <div className="admin-item-code">
                        /category/{cat.slug} · ID: {cat.name.id}
                      </div>
                      <p className="category-card-desc" style={{ marginTop: 6 }}>
                        {cat.desc.en}
                      </p>

                      <div className="admin-cat-actions">
                        <button
                          type="button"
                          className="btn-outline btn-sm"
                          style={{ flex: 1 }}
                          onClick={() => setEditingCategory(cat)}
                        >
                          <Edit3 size={13} />
                          <span>Edit</span>
                        </button>
                        <Link
                          to={`/category/${cat.slug}`}
                          className="admin-icon-btn"
                          title="Open page"
                        >
                          <ExternalLink size={14} />
                        </Link>
                        <button
                          type="button"
                          className="admin-icon-btn is-danger"
                          disabled={count > 0 || categories.length <= 1}
                          title={
                            count > 0
                              ? 'Reassign or delete pieces in this category first'
                              : 'Delete category'
                          }
                          onClick={async () => {
                            try {
                              await deleteCategory(cat.slug)
                              showToast(`Removed category ${cat.name.en}.`)
                            } catch (err) {
                              showToast(err.message || 'Delete failed.')
                            }
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* ---------------- TAB 3.5: COMMENTS MODERATION & STUDIO REPLIES ---------------- */}
          {activeTab === 'comments' && (
            <div className="admin-panel-box">
              {isSupabaseConfigured && !commentsTableReady && (
                <div className="admin-alert" style={{ margin: 16 }}>
                  Table <strong>product_comments</strong> not found in Supabase yet — run{' '}
                  <code>supabase/add_comments.sql</code> in Supabase SQL Editor to sync comments to
                  Postgres.
                </div>
              )}

              <div className="admin-toolbar">
                <div className="admin-item-code" style={{ margin: 0 }}>
                  {comments.length} TOTAL · {unrepliedCount} NEEDS STUDIO REPLY
                </div>
                <div className="admin-filter-group">
                  <select
                    value={commentFilter}
                    onChange={(e) => setCommentFilter(e.target.value)}
                  >
                    <option value="all">All Comments ({comments.length})</option>
                    <option value="unreplied">Needs Reply ({unrepliedCount})</option>
                    <option value="replied">Replied ({comments.length - unrepliedCount})</option>
                  </select>
                </div>
              </div>

              <div className="admin-comments-list">
                {filteredComments.length === 0 ? (
                  <div style={{ padding: 32, textAlign: 'center', color: 'var(--ink-muted)' }}>
                    No comments in this view yet.
                  </div>
                ) : (
                  filteredComments.map((c) => {
                    const prod = products.find((p) => p.id === c.productId)
                    const draftVal =
                      replyDrafts[c.id] !== undefined ? replyDrafts[c.id] : c.studioReply || ''
                    return (
                      <div key={c.id} className="admin-comment-row">
                        <div className="admin-comment-head">
                          <div className="comment-author-wrap">
                            <strong className="admin-item-name">{c.authorName}</strong>
                            <span className="admin-mono-pill">{c.authorRole}</span>
                            <Link to={`/product/${c.productId}`} className="admin-comment-prod-link">
                              on {prod ? prod.name : c.productId} ↗
                            </Link>
                          </div>
                          <button
                            type="button"
                            className="admin-icon-btn is-danger"
                            title="Delete comment"
                            onClick={async () => {
                              try {
                                await deleteComment(c.id)
                                showToast('Comment deleted.')
                              } catch (err) {
                                showToast(err.message || 'Delete failed.')
                              }
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <p className="admin-comment-body">{c.body}</p>

                        <div className="admin-reply-bar">
                          <input
                            type="text"
                            value={draftVal}
                            onChange={(e) =>
                              setReplyDrafts((prev) => ({ ...prev, [c.id]: e.target.value }))
                            }
                            placeholder="Write official rindurumah Studio reply..."
                          />
                          <button
                            type="button"
                            className="btn-primary btn-sm"
                            onClick={async () => {
                              try {
                                await replyToComment(c.id, draftVal)
                                showToast('Studio reply saved.')
                              } catch (err) {
                                showToast(err.message || 'Could not save reply.')
                              }
                            }}
                          >
                            <Check size={13} />
                            <span>{c.studioReply ? 'Update Reply' : 'Post Reply'}</span>
                          </button>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          )}

          {/* ---------------- TAB 4: HERO & STUDIO SETTINGS ---------------- */}
          {activeTab === 'settings' && (
            <div className="admin-settings-grid">
              {/* Studio & WhatsApp Card */}
              <form
                className="admin-panel-box admin-settings-card"
                onSubmit={async (e) => {
                  e.preventDefault()
                  try {
                    await updateStudio(studioDraft)
                    showToast('Studio & WhatsApp settings saved.')
                  } catch (err) {
                    showToast(err.message || 'Failed to save settings.')
                  }
                }}
              >
                <div className="admin-section-kicker">WHATSAPP FUNNEL & STUDIO PROFILE</div>
                <div className="admin-form-grid-2">
                  <label className="admin-field">
                    <span>Brand Name</span>
                    <input
                      type="text"
                      value={studioDraft.brand}
                      onChange={(e) =>
                        setStudioDraft((prev) => ({ ...prev, brand: e.target.value }))
                      }
                    />
                  </label>
                  <label className="admin-field">
                    <span>WhatsApp Number (628...)</span>
                    <input
                      type="text"
                      value={studioDraft.whatsappNumber}
                      onChange={(e) =>
                        setStudioDraft((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                      }
                      placeholder="6281234567890"
                    />
                  </label>
                </div>

                <div className="admin-form-grid-3">
                  <label className="admin-field">
                    <span>Location Tag</span>
                    <input
                      type="text"
                      value={studioDraft.location}
                      onChange={(e) =>
                        setStudioDraft((prev) => ({ ...prev, location: e.target.value }))
                      }
                    />
                  </label>
                  <label className="admin-field">
                    <span>Instagram Handle</span>
                    <input
                      type="text"
                      value={studioDraft.instagram}
                      onChange={(e) =>
                        setStudioDraft((prev) => ({ ...prev, instagram: e.target.value }))
                      }
                    />
                  </label>
                  {!isSupabaseConfigured && (
                    <label className="admin-field">
                      <span>Demo PIN</span>
                      <input
                        type="text"
                        value={studioDraft.adminPin || '2026'}
                        onChange={(e) =>
                          setStudioDraft((prev) => ({ ...prev, adminPin: e.target.value }))
                        }
                      />
                    </label>
                  )}
                </div>

                <div className="admin-settings-foot">
                  <a
                    href={buildWaLink(
                      `Hi ${studioDraft.brand}, testing WhatsApp studio link.`,
                      studioDraft.whatsappNumber
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline btn-sm"
                  >
                    <MessageCircle size={13} />
                    <span>Test WA Link</span>
                    <ArrowUpRight size={13} />
                  </a>
                  <button type="submit" className="btn-primary btn-sm">
                    <Check size={14} />
                    <span>Save Studio Profile</span>
                  </button>
                </div>
              </form>

              {/* Hero Lookbook Editor Card */}
              <form
                className="admin-panel-box admin-settings-card"
                onSubmit={async (e) => {
                  e.preventDefault()
                  try {
                    await updateHero(heroDraft)
                    showToast('Hero lookbook banner updated.')
                  } catch (err) {
                    showToast(err.message || 'Failed to save hero banner.')
                  }
                }}
              >
                <div className="admin-section-kicker">HERO LOOKBOOK BANNER</div>

                <div className="admin-hero-preview">
                  <img src={heroDraft.image} alt="Hero preview" />
                </div>

                <div className="admin-media-upload-row">
                  <label className="admin-upload-btn">
                    <Upload size={14} />
                    <span>{uploadingHero ? 'Uploading...' : 'Upload Hero Image'}</span>
                    <input type="file" accept="image/*" hidden onChange={handleHeroImageUpload} />
                  </label>
                  <input
                    type="text"
                    value={heroDraft.image}
                    onChange={(e) => setHeroDraft((prev) => ({ ...prev, image: e.target.value }))}
                    placeholder="/images/hero-credenza.jpg"
                    style={{ flex: 1 }}
                  />
                </div>

                <div className="admin-form-grid-2">
                  <label className="admin-field">
                    <span>Stamp Tag</span>
                    <input
                      type="text"
                      value={
                        typeof heroDraft.stamp === 'string'
                          ? heroDraft.stamp
                          : heroDraft.stamp?.[heroLang] || ''
                      }
                      onChange={(e) =>
                        setHeroDraft((prev) => ({
                          ...prev,
                          stamp:
                            typeof prev.stamp === 'string'
                              ? { en: prev.stamp, id: prev.stamp, [heroLang]: e.target.value }
                              : { ...(prev.stamp || {}), [heroLang]: e.target.value },
                        }))
                      }
                    />
                  </label>

                  <div className="admin-field">
                    <span>Editing Copy Language</span>
                    <div className="admin-lang-pills">
                      <button
                        type="button"
                        className={heroLang === 'en' ? 'is-active' : ''}
                        onClick={() => setHeroLang('en')}
                      >
                        EN
                      </button>
                      <button
                        type="button"
                        className={heroLang === 'id' ? 'is-active' : ''}
                        onClick={() => setHeroLang('id')}
                      >
                        ID
                      </button>
                    </div>
                  </div>
                </div>

                <label className="admin-field">
                  <span>Hero Headline ({heroLang.toUpperCase()})</span>
                  <textarea
                    rows={2}
                    value={heroDraft.title?.[heroLang] || ''}
                    onChange={(e) =>
                      setHeroDraft((prev) => ({
                        ...prev,
                        title: { ...prev.title, [heroLang]: e.target.value },
                      }))
                    }
                  />
                </label>

                <label className="admin-field">
                  <span>Hero Subtitle ({heroLang.toUpperCase()})</span>
                  <input
                    type="text"
                    value={heroDraft.sub?.[heroLang] || ''}
                    onChange={(e) =>
                      setHeroDraft((prev) => ({
                        ...prev,
                        sub: { ...prev.sub, [heroLang]: e.target.value },
                      }))
                    }
                  />
                </label>

                <label className="admin-field">
                  <span>Photo Caption ({heroLang.toUpperCase()})</span>
                  <input
                    type="text"
                    value={heroDraft.caption?.[heroLang] || ''}
                    onChange={(e) =>
                      setHeroDraft((prev) => ({
                        ...prev,
                        caption: { ...prev.caption, [heroLang]: e.target.value },
                      }))
                    }
                  />
                </label>

                <div className="admin-settings-foot">
                  <span className="admin-item-code">Updates Home hero immediately</span>
                  <button type="submit" className="btn-primary btn-sm">
                    <Check size={14} />
                    <span>Save Hero Banner</span>
                  </button>
                </div>
              </form>

              {/* Supabase Database Connection & Backup Card */}
              <div className="admin-panel-box admin-settings-card admin-backup-card">
                <div className="admin-section-kicker">
                  DATABASE CONNECTION ({mode === 'supabase' ? 'SUPABASE CONNECTED' : 'LOCAL DEMO'}) & BACKUP
                </div>
                <p className="admin-panel-sub" style={{ margin: 0 }}>
                  {isSupabaseConfigured
                    ? 'Connected to Supabase Postgres, Auth, and Storage bucket "media". All product & category changes sync globally across all visitors.'
                    : 'To connect Supabase: 1) Run supabase/schema.sql in Supabase SQL Editor, 2) Create an Admin user in Authentication -> Users, 3) Copy .env.example to .env with your URL & Anon Key, and restart dev server.'}
                </p>

                <div className="admin-backup-actions">
                  <button type="button" className="btn-outline btn-sm" onClick={handleExport}>
                    <Download size={14} />
                    <span>Export JSON</span>
                  </button>

                  <label className="btn-outline btn-sm" style={{ cursor: 'pointer' }}>
                    <Upload size={14} />
                    <span>Import JSON</span>
                    <input type="file" accept="application/json" hidden onChange={handleImport} />
                  </label>

                  {confirmReset ? (
                    <button
                      type="button"
                      className="btn-primary btn-sm"
                      onClick={async () => {
                        try {
                          await resetAll()
                          setConfirmReset(false)
                          showToast('Catalog reset to default studio demo data.')
                        } catch (err) {
                          showToast(err.message || 'Reset failed.')
                        }
                      }}
                    >
                      Confirm Reset All?
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn-outline btn-sm"
                      onClick={() => setConfirmReset(true)}
                    >
                      <RotateCcw size={14} />
                      <span>Reset Demo Data</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Editor Modal */}
      {editingProduct !== undefined && (
        <ProductEditorModal
          initialProduct={editingProduct}
          categories={categories}
          nextIndex={products.length + 1}
          onSave={async (prod, originalId) => {
            await saveProduct(prod, originalId)
            setEditingProduct(undefined)
            showToast(originalId ? `Updated ${prod.name}.` : `Added ${prod.name} to catalog.`)
          }}
          onClose={() => setEditingProduct(undefined)}
        />
      )}

      {/* Category Editor Modal */}
      {editingCategory !== undefined && (
        <CategoryEditorModal
          initialCategory={editingCategory}
          nextIndex={categories.length + 1}
          onSave={async (cat, originalSlug) => {
            await saveCategory(cat, originalSlug)
            setEditingCategory(undefined)
            showToast(originalSlug ? `Updated ${cat.name.en}.` : `Created ${cat.name.en} category.`)
          }}
          onClose={() => setEditingCategory(undefined)}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="admin-toast" role="status">
          <Check size={14} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}
