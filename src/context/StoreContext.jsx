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
const COMMENTS_LOCAL_KEY = 'creative_teak_comments_v1'

const DEFAULT_COMMENTS = [
  {
    id: 'seed-c1',
    productId: 'nara-cabinet',
    authorName: 'Dina K.',
    authorRole: 'Custom Size',
    body: 'Apakah kolong bawah 88 cm cukup lega untuk kloset TOTO dual-flush dengan tombol tekan di atas tangki?',
    studioReply:
      'Cukup lega, Bu Dina. Tangki TOTO standar tingginya sekitar 74–78 cm, jadi masih ada sisa sekitar 10 cm untuk tangan menekan tombol atas. Kalau tangki di rumah lebih tinggi, tinggal kirim ukurannya di WA nanti kakinya kami sesuaikan.',
    repliedAt: '2026-12-20T09:30:00Z',
    createdAt: '2026-12-20T08:15:00Z',
  },
  {
    id: 'seed-c2',
    productId: 'kala-nightstand',
    authorName: 'Bima Studio',
    authorRole: 'Interior Designer',
    body: 'Proporsinya rapi. Bisa custom lebar jadi 28 cm warna Natural untuk proyek kamar apartemen di Kemang?',
    studioReply:
      'Bisa banget, Mas Bima. Lebar 28 cm tetap bisa pakai mekanisme tray tarik kayu yang sama. Estimasi pengerjaan 2–3 minggu di Jepara, silakan kirim spec proyeknya lewat WhatsApp.',
    repliedAt: '2026-12-22T06:40:00Z',
    createdAt: '2026-12-22T05:10:00Z',
  },
  {
    id: 'seed-c3',
    productId: 'krepyak-wardrobe',
    authorName: 'Nadia P.',
    authorRole: 'Custom Size',
    body: 'Apakah sekat di dalam lemari bisa diubah jadi full rak lipat di kedua sisi tanpa gantungan baju?',
    studioReply:
      'Bisa, Mbak Nadia. Sebelum masuk finishing kami juga kirim foto mentahan bagian dalam lemari supaya tata raknya sesuai sebelum difinishing doff.',
    repliedAt: '2026-12-24T08:20:00Z',
    createdAt: '2026-12-24T07:05:00Z',
  },
  {
    id: 'seed-c4',
    productId: 'danish-multi-desk',
    authorName: 'Arif W.',
    authorRole: 'Question',
    body: 'Apakah di bagian belakang kabinet atas bisa dibuatkan lubang kecil untuk kabel charger laptop & lampu meja?',
    studioReply:
      'Bisa tanpa biaya tambahan, Pak Arif. Tinggal infokan posisi lubang kabelnya (kiri/tengah/kanan) saat konfirmasi di WhatsApp.',
    repliedAt: '2026-12-25T10:15:00Z',
    createdAt: '2026-12-25T09:00:00Z',
  },
  {
    id: 'seed-c5',
    productId: 'safa-marwa-coffee-table',
    authorName: 'Mentari S.',
    authorRole: 'Question',
    body: 'Boleh pesan meja yang besar saja (diameter 80 cm) tanpa meja samping yang tinggi?',
    studioReply:
      'Boleh sekali, Mbak Mentari. Keduanya bisa dipesan sepaket maupun satuan. Langsung chat via WhatsApp saja untuk rincian harga satuannya ya.',
    repliedAt: '2026-12-26T06:50:00Z',
    createdAt: '2026-12-26T05:30:00Z',
  },
  {
    id: 'seed-c6',
    productId: 'asher-bed-frame',
    authorName: 'Arman H.',
    authorRole: 'Question',
    body: 'Tangga rumah kami agak sempit berbelok, apakah dipan ukuran Queen bisa masuk?',
    studioReply:
      'Aman sekali, Pak Arman. Dipan Asher dikirim sistem knock-down dengan baut baja kuat, jadi setiap bagian rangka dan headboard mudah dibawa naik tangga sempit maupun lift apartemen.',
    repliedAt: '2026-12-27T04:10:00Z',
    createdAt: '2026-12-27T03:00:00Z',
  },
]

function loadLocalComments() {
  if (typeof window === 'undefined') return DEFAULT_COMMENTS
  try {
    const raw = window.localStorage.getItem(COMMENTS_LOCAL_KEY)
    if (!raw) return DEFAULT_COMMENTS
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return DEFAULT_COMMENTS
    const ids = new Set(parsed.map((c) => c.id))
    const missing = DEFAULT_COMMENTS.filter((c) => !ids.has(c.id))
    return missing.length > 0 ? [...parsed, ...missing] : parsed
  } catch {
    return DEFAULT_COMMENTS
  }
}

function rowToComment(row) {
  return {
    id: row.id,
    productId: row.product_id,
    authorName: row.author_name,
    authorRole: row.author_role || 'Question',
    body: row.body,
    studioReply: row.studio_reply || '',
    repliedAt: row.replied_at || null,
    createdAt: row.created_at,
    userId: row.user_id || null,
    isMember: Boolean(row.is_member || row.user_id),
  }
}

function mergeMissingDefaultProducts(existingProducts) {
  const list = Array.isArray(existingProducts) ? existingProducts : []
  const existingIds = new Set(list.map((p) => p.id))
  const missingDefaults = DEFAULT_PRODUCTS.filter((p) => !existingIds.has(p.id))
  return missingDefaults.length > 0 ? [...list, ...missingDefaults] : list
}

function resolveStudioSettings(remoteStudio) {
  if (!remoteStudio || typeof remoteStudio !== 'object') return DEFAULT_STUDIO
  const merged = { ...DEFAULT_STUDIO, ...remoteStudio }
  if (merged.brand === 'Creative Teak') merged.brand = DEFAULT_STUDIO.brand
  if (merged.instagram === '@creativeteak.id') merged.instagram = DEFAULT_STUDIO.instagram
  return merged
}

function resolveHeroSettings(remoteHero) {
  if (!remoteHero || typeof remoteHero !== 'object') return DEFAULT_HERO
  const isLegacySeed =
    remoteHero.stamp === 'LOOKBOOK 01 — 2026' ||
    remoteHero.stamp === 'LOOKBOOK 01 — JEPARA WORKSHOP' ||
    String(remoteHero.title?.en || '').includes('minus the nostalgia') ||
    String(remoteHero.sub?.id || '').includes('makin hangat rasanya setiap kali kamu pulang') ||
    String(remoteHero.sub?.id || '').includes('warnanya makin matang seiring waktu') ||
    String(remoteHero.sub?.id || '').includes('bagus di foto hari pertama') ||
    String(remoteHero.sub?.id || '').includes('Garis bersih yang pas untuk ukuran rumah modern')
  if (isLegacySeed) return DEFAULT_HERO
  return { ...DEFAULT_HERO, ...remoteHero }
}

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
      studio: resolveStudioSettings(parsed.studio),
      hero: resolveHeroSettings(parsed.hero),
      categories:
        Array.isArray(parsed.categories) && parsed.categories.length > 0
          ? parsed.categories
          : DEFAULT_CATEGORIES,
      products: Array.isArray(parsed.products)
        ? mergeMissingDefaultProducts(parsed.products)
        : DEFAULT_PRODUCTS,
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
  const [comments, setComments] = useState(loadLocalComments)
  const [commentsTableReady, setCommentsTableReady] = useState(isSupabaseConfigured)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [storageWarning, setStorageWarning] = useState('')
  const [session, setSession] = useState(null)
  const [localUser, setLocalUser] = useState(() => {
    if (typeof window === 'undefined') return null
    try {
      const raw = window.localStorage.getItem('creative_teak_local_user')
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  const refreshFromSupabase = useCallback(async () => {
    if (!supabase) return
    setLoading(true)
    try {
      const [catRes, prodRes, setRes, commRes] = await Promise.all([
        supabase.from('categories').select('*').order('sort_order', { ascending: true }),
        supabase.from('products').select('*').order('sort_order', { ascending: true }),
        supabase.from('site_settings').select('*'),
        supabase
          .from('product_comments')
          .select('*')
          .order('created_at', { ascending: false }),
      ])

      if (catRes.error) throw catRes.error
      if (prodRes.error) throw prodRes.error
      if (setRes.error) throw setRes.error

      const settingsMap = {}
      for (const row of setRes.data || []) {
        settingsMap[row.key] = row.value
      }

      setState({
        studio: resolveStudioSettings(settingsMap.studio),
        hero: resolveHeroSettings(settingsMap.hero),
        categories:
          catRes.data && catRes.data.length > 0
            ? catRes.data.map(rowToCategory)
            : DEFAULT_CATEGORIES,
        products: prodRes.data
          ? mergeMissingDefaultProducts(prodRes.data.map(rowToProduct))
          : DEFAULT_PRODUCTS,
      })

      if (!commRes.error && Array.isArray(commRes.data)) {
        setComments(commRes.data.map(rowToComment))
        setCommentsTableReady(true)
      } else {
        setCommentsTableReady(false)
      }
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

  // Persist comments locally when Supabase comments table isn't ready or in local mode
  useEffect(() => {
    if (isSupabaseConfigured && commentsTableReady) return
    try {
      window.localStorage.setItem(COMMENTS_LOCAL_KEY, JSON.stringify(comments))
    } catch {
      // ignore
    }
  }, [comments, commentsTableReady])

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
    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      setSession(data.session)
      await refreshFromSupabase()
      return data.session
    }
    const demoUser = {
      id: `local-user-${email.toLowerCase()}`,
      email: email.trim(),
      displayName: email.split('@')[0],
    }
    setLocalUser(demoUser)
    try {
      window.localStorage.setItem('creative_teak_local_user', JSON.stringify(demoUser))
    } catch {
      // ignore
    }
    return demoUser
  }, [refreshFromSupabase])

  const signUp = useCallback(async (displayName, email, password) => {
    const cleanName = displayName.trim() || email.split('@')[0]
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { display_name: cleanName },
        },
      })
      if (error) throw error
      if (data.session) {
        setSession(data.session)
        await refreshFromSupabase()
      }
      return {
        session: data.session,
        needsConfirmation: !data.session,
      }
    }
    const demoUser = {
      id: `local-user-${Date.now()}`,
      email: email.trim(),
      displayName: cleanName,
    }
    setLocalUser(demoUser)
    try {
      window.localStorage.setItem('creative_teak_local_user', JSON.stringify(demoUser))
    } catch {
      // ignore
    }
    return { session: demoUser, needsConfirmation: false }
  }, [refreshFromSupabase])

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut()
      setSession(null)
      return
    }
    setLocalUser(null)
    try {
      window.localStorage.removeItem('creative_teak_local_user')
    } catch {
      // ignore
    }
  }, [])

  const activeUser = useMemo(() => {
    if (isSupabaseConfigured) {
      if (!session?.user) return null
      return {
        id: session.user.id,
        email: session.user.email,
        displayName:
          session.user.user_metadata?.display_name ||
          session.user.email?.split('@')[0] ||
          'Member',
      }
    }
    return localUser
  }, [session, localUser])

  const api = useMemo(
    () => ({
      mode: isSupabaseConfigured ? 'supabase' : 'local',
      isSupabaseConfigured,
      loading,
      session,
      user: activeUser,
      studio: state.studio,
      hero: state.hero,
      categories: state.categories,
      products: state.products,
      publishedProducts,
      comments,
      commentsTableReady,
      storageWarning,
      signIn,
      signUp,
      signOut,
      refreshFromSupabase,
      uploadMedia,

      // Comments CRUD
      addComment: async ({ productId, authorName, authorRole, body }) => {
        const cleanName = (activeUser ? activeUser.displayName : authorName || '').trim()
        const cleanBody = body.trim()
        if (!cleanName || cleanBody.length < 2) {
          throw new Error('Please enter your name and comment.')
        }
        if (supabase && commentsTableReady) {
          const payload = {
            product_id: productId,
            author_name: cleanName,
            author_role: authorRole || 'Question',
            body: cleanBody,
          }
          if (activeUser?.id) {
            payload.user_id = activeUser.id
            payload.is_member = true
          }
          let res = await supabase
            .from('product_comments')
            .insert(payload)
            .select('*')
            .single()
          // Graceful fallback if user_id / is_member columns aren't migrated yet
          if (res.error && payload.user_id) {
            res = await supabase
              .from('product_comments')
              .insert({
                product_id: productId,
                author_name: cleanName,
                author_role: authorRole || 'Question',
                body: cleanBody,
              })
              .select('*')
              .single()
          }
          if (res.error) throw res.error
          const created = rowToComment(res.data)
          setComments((prev) => [created, ...prev])
          return created
        }
        const localItem = {
          id: `local-${Date.now()}`,
          productId,
          authorName: cleanName,
          authorRole: authorRole || 'Question',
          body: cleanBody,
          studioReply: '',
          repliedAt: null,
          createdAt: new Date().toISOString(),
          userId: activeUser?.id || null,
          isMember: Boolean(activeUser),
        }
        setComments((prev) => [localItem, ...prev])
        return localItem
      },

      replyToComment: async (commentId, replyText) => {
        const cleanReply = replyText.trim()
        const repliedAt = cleanReply ? new Date().toISOString() : null
        if (supabase && commentsTableReady) {
          const { error } = await supabase
            .from('product_comments')
            .update({ studio_reply: cleanReply, replied_at: repliedAt })
            .eq('id', commentId)
          if (error) throw error
          await refreshFromSupabase()
          return
        }
        setComments((prev) =>
          prev.map((c) =>
            c.id === commentId ? { ...c, studioReply: cleanReply, repliedAt } : c
          )
        )
      },

      deleteComment: async (commentId) => {
        if (supabase && commentsTableReady) {
          const { error } = await supabase
            .from('product_comments')
            .delete()
            .eq('id', commentId)
          if (error) throw error
          await refreshFromSupabase()
          return
        }
        setComments((prev) => prev.filter((c) => c.id !== commentId))
      },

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
          throw new Error('Invalid rindurumah backup JSON')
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
          studio: resolveStudioSettings(parsed.studio),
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
      activeUser,
      state,
      publishedProducts,
      comments,
      commentsTableReady,
      storageWarning,
      signIn,
      signUp,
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
