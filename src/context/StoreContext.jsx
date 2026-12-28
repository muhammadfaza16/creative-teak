import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  DEFAULT_CATEGORIES,
  DEFAULT_HERO,
  DEFAULT_PRODUCTS,
  DEFAULT_STUDIO,
} from '../data/catalog'
import {
  categoryToRow,
  isSupabaseConfigured,
  productToRow,
  rowToCategory,
  rowToProduct,
  supabase,
  uploadToSupabaseStorage,
} from '../lib/supabase'

const STORAGE_KEY = 'creative_teak_cms_v1'

function loadLocalFallback() {
  if (typeof window === 'undefined') {
    return {
      studio: DEFAULT_STUDIO,
      hero: DEFAULT_HERO,
      categories: DEFAULT_CATEGORIES,
      products: DEFAULT_PRODUCTS,
    }
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) throw new Error('empty')
    const parsed = JSON.parse(raw)
    return {
      studio: { ...DEFAULT_STUDIO, ...(parsed.studio || {}) },
      hero: { ...DEFAULT_HERO, ...(parsed.hero || {}) },
      categories:
        Array.isArray(parsed.categories) && parsed.categories.length > 0
          ? parsed.categories
          : DEFAULT_CATEGORIES,
      products: Array.isArray(parsed.products) ? parsed.products : DEFAULT_PRODUCTS,
    }
  } catch {
    return {
      studio: DEFAULT_STUDIO,
      hero: DEFAULT_HERO,
      categories: DEFAULT_CATEGORIES,
      products: DEFAULT_PRODUCTS,
    }
  }
}

export function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function compressImageFile(file, maxDimension = 1200, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Invalid image file'))
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(loadLocalFallback)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [storageWarning, setStorageWarning] = useState('')
  const [session, setSession] = useState(null)

  const refreshFromSupabase = useCallback(async () => {
    if (!supabase) return
    setLoading(true)
    try {
      const [catRes, prodRes, setRes] = await Promise.all([
        supabase.from('categories').select('*').order('sort_order', { ascending: true }),
        supabase.from('products').select('*').order('sort_order', { ascending: true }),
        supabase.from('site_settings').select('*'),
      ])

      if (catRes.error) throw catRes.error
      if (prodRes.error) throw prodRes.error
      if (setRes.error) throw setRes.error

      const settingsMap = {}
      for (const row of setRes.data || []) {
        settingsMap[row.key] = row.value
      }

      setState({
        studio: { ...DEFAULT_STUDIO, ...(settingsMap.studio || {}) },
        hero: { ...DEFAULT_HERO, ...(settingsMap.hero || {}) },
        categories:
          catRes.data && catRes.data.length > 0
            ? catRes.data.map(rowToCategory)
            : DEFAULT_CATEGORIES,
        products: prodRes.data ? prodRes.data.map(rowToProduct) : [],
      })
      setStorageWarning('')
    } catch (err) {
      setStorageWarning(
        `Supabase sync notice: ${err.message || 'Check schema.sql & RLS policies'}`
      )
    } finally {
      setLoading(false)
    }
  }, [])

  // Subscribe to Supabase Auth + load Postgres data on mount
  useEffect(() => {
    if (!supabase) return
    let mounted = true

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return
      setSession(data.session || null)
      refreshFromSupabase()
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession || null)
      refreshFromSupabase()
    })

    return () => {
      mounted = false
      listener.subscription.unsubscribe()
    }
  }, [refreshFromSupabase])

  // Persist to localStorage only in local demo mode
  useEffect(() => {
    if (isSupabaseConfigured) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      setStorageWarning('')
    } catch {
      setStorageWarning('Local browser storage is full — connect Supabase or export JSON.')
    }
  }, [state])

  const publishedProducts = useMemo(
    () => state.products.filter((p) => p.status !== 'draft'),
    [state.products]
  )

  const uploadMedia = useCallback(async (file, folder = 'products') => {
    if (isSupabaseConfigured && supabase) {
      return uploadToSupabaseStorage(file, folder)
    }
    if (file.type.startsWith('video/')) {
      throw new Error('Video file upload requires Supabase Storage. Paste a video URL or connect Supabase.')
    }
    return compressImageFile(file)
  }, [])

  const signIn = useCallback(async (email, password) => {
    if (!supabase) throw new Error('Supabase is not configured')
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    setSession(data.session)
    await refreshFromSupabase()
    return data.session
  }, [refreshFromSupabase])

  const signOut = useCallback(async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    setSession(null)
  }, [])

  const api = useMemo(
    () => ({
      mode: isSupabaseConfigured ? 'supabase' : 'local',
      isSupabaseConfigured,
      loading,
      session,
      user: session?.user || null,
      studio: state.studio,
      hero: state.hero,
      categories: state.categories,
      products: state.products,
      publishedProducts,
      storageWarning,
      signIn,
      signOut,
      refreshFromSupabase,
      uploadMedia,

      // Product CRUD
      saveProduct: async (product, originalId = null) => {
        if (supabase) {
          const row = productToRow(product, 0)
          if (originalId && originalId !== product.id) {
            const { error: delErr } = await supabase.from('products').delete().eq('id', originalId)
            if (delErr) throw delErr
          }
          const { error } = await supabase.from('products').upsert(row, { onConflict: 'id' })
          if (error) throw error
          await refreshFromSupabase()
          return
        }
        setState((prev) => {
          const exists = originalId
            ? prev.products.some((p) => p.id === originalId)
            : prev.products.some((p) => p.id === product.id)
          const nextProducts = exists
            ? prev.products.map((p) => (p.id === (originalId || product.id) ? product : p))
            : [product, ...prev.products]
          return { ...prev, products: nextProducts }
        })
      },

      deleteProduct: async (id) => {
        if (supabase) {
          const { error } = await supabase.from('products').delete().eq('id', id)
          if (error) throw error
          await refreshFromSupabase()
          return
        }
        setState((prev) => ({
          ...prev,
          products: prev.products.filter((p) => p.id !== id),
        }))
      },

      duplicateProduct: async (id) => {
        const target = state.products.find((p) => p.id === id)
        if (!target) return
        const copyId = `${target.id}-copy-${Date.now().toString().slice(-4)}`
        const nextNum = String(state.products.length + 1).padStart(2, '0')
        const copy = {
          ...target,
          id: copyId,
          code: `NO. ${nextNum}`,
          name: `${target.name} (Copy)`,
          status: 'draft',
        }
        if (supabase) {
          const { error } = await supabase
            .from('products')
            .insert(productToRow(copy, state.products.length + 1))
          if (error) throw error
          await refreshFromSupabase()
          return
        }
        setState((prev) => ({ ...prev, products: [copy, ...prev.products] }))
      },

      toggleProductStatus: async (id) => {
        const target = state.products.find((p) => p.id === id)
        if (!target) return
        const nextStatus = target.status === 'draft' ? 'published' : 'draft'
        if (supabase) {
          const { error } = await supabase
            .from('products')
            .update({ status: nextStatus })
            .eq('id', id)
          if (error) throw error
          await refreshFromSupabase()
          return
        }
        setState((prev) => ({
          ...prev,
          products: prev.products.map((p) => (p.id === id ? { ...p, status: nextStatus } : p)),
        }))
      },

      // Category CRUD
      saveCategory: async (category, originalSlug = null) => {
        if (supabase) {
          const row = categoryToRow(category, state.categories.length + 1)
          if (originalSlug && originalSlug !== category.slug) {
            const { error } = await supabase
              .from('categories')
              .update(row)
              .eq('slug', originalSlug)
            if (error) throw error
          } else {
            const { error } = await supabase
              .from('categories')
              .upsert(row, { onConflict: 'slug' })
            if (error) throw error
          }
          await refreshFromSupabase()
          return
        }
        setState((prev) => {
          const matchSlug = originalSlug || category.slug
          const exists = prev.categories.some((c) => c.slug === matchSlug)
          const nextCategories = exists
            ? prev.categories.map((c) => (c.slug === matchSlug ? category : c))
            : [...prev.categories, category]
          const nextProducts =
            originalSlug && originalSlug !== category.slug
              ? prev.products.map((p) =>
                  p.room === originalSlug ? { ...p, room: category.slug } : p
                )
              : prev.products
          return { ...prev, categories: nextCategories, products: nextProducts }
        })
      },

      deleteCategory: async (slug) => {
        if (supabase) {
          const { error } = await supabase.from('categories').delete().eq('slug', slug)
          if (error) throw error
          await refreshFromSupabase()
          return
        }
        setState((prev) => ({
          ...prev,
          categories: prev.categories.filter((c) => c.slug !== slug),
        }))
      },

      // Hero & Studio Settings
      updateStudio: async (partial) => {
        const merged = { ...state.studio, ...partial }
        if (supabase) {
          const { error } = await supabase
            .from('site_settings')
            .upsert({ key: 'studio', value: merged }, { onConflict: 'key' })
          if (error) throw error
          await refreshFromSupabase()
          return
        }
        setState((prev) => ({ ...prev, studio: merged }))
      },

      updateHero: async (nextHero) => {
        if (supabase) {
          const { error } = await supabase
            .from('site_settings')
            .upsert({ key: 'hero', value: nextHero }, { onConflict: 'key' })
          if (error) throw error
          await refreshFromSupabase()
          return
        }
        setState((prev) => ({ ...prev, hero: nextHero }))
      },

      // Backup & Reset
      exportJson: () => JSON.stringify(state, null, 2),

      importJson: async (jsonString) => {
        const parsed = JSON.parse(jsonString)
        if (!Array.isArray(parsed.products) || !Array.isArray(parsed.categories)) {
          throw new Error('Invalid Creative Teak backup JSON')
        }
        if (supabase) {
          const catRows = parsed.categories.map((c, idx) => categoryToRow(c, idx + 1))
          const prodRows = parsed.products.map((p, idx) => productToRow(p, idx + 1))
          const { error: cErr } = await supabase
            .from('categories')
            .upsert(catRows, { onConflict: 'slug' })
          if (cErr) throw cErr
          const { error: pErr } = await supabase
            .from('products')
            .upsert(prodRows, { onConflict: 'id' })
          if (pErr) throw pErr
          if (parsed.studio) {
            await supabase
              .from('site_settings')
              .upsert({ key: 'studio', value: parsed.studio }, { onConflict: 'key' })
          }
          if (parsed.hero) {
            await supabase
              .from('site_settings')
              .upsert({ key: 'hero', value: parsed.hero }, { onConflict: 'key' })
          }
          await refreshFromSupabase()
          return
        }
        setState({
          studio: { ...DEFAULT_STUDIO, ...(parsed.studio || {}) },
          hero: { ...DEFAULT_HERO, ...(parsed.hero || {}) },
          categories: parsed.categories,
          products: parsed.products,
        })
      },

      resetAll: async () => {
        if (supabase) {
          const catRows = DEFAULT_CATEGORIES.map((c, idx) => categoryToRow(c, idx + 1))
          const prodRows = DEFAULT_PRODUCTS.map((p, idx) => productToRow(p, idx + 1))
          await supabase.from('categories').upsert(catRows, { onConflict: 'slug' })
          await supabase.from('products').upsert(prodRows, { onConflict: 'id' })
          await supabase
            .from('site_settings')
            .upsert({ key: 'studio', value: DEFAULT_STUDIO }, { onConflict: 'key' })
          await supabase
            .from('site_settings')
            .upsert({ key: 'hero', value: DEFAULT_HERO }, { onConflict: 'key' })
          await refreshFromSupabase()
          return
        }
        setState({
          studio: DEFAULT_STUDIO,
          hero: DEFAULT_HERO,
          categories: DEFAULT_CATEGORIES,
          products: DEFAULT_PRODUCTS,
        })
      },
    }),
    [
      loading,
      session,
      state,
      publishedProducts,
      storageWarning,
      signIn,
      signOut,
      refreshFromSupabase,
      uploadMedia,
    ]
  )

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
