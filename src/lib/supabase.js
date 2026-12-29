import { createClient } from '@supabase/supabase-js'

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim()
const supabaseKey = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  ''
).trim()

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseKey &&
    !supabaseUrl.includes('YOUR_PROJECT_REF') &&
    !supabaseKey.includes('YOUR_SUPABASE_')
)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null

/**
 * Upload an HD photo or ambient video (.mp4/.webm) to Supabase Storage bucket `media`.
 * Returns the public CDN URL.
 */
export async function uploadToSupabaseStorage(file, folder = 'products') {
  if (!supabase) throw new Error('Supabase is not configured')
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '')
  const safeBase = file.name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
  const filePath = `${folder}/${Date.now()}-${safeBase || 'media'}.${ext}`

  const { error } = await supabase.storage.from('media').upload(filePath, file, {
    cacheControl: '31536000',
    upsert: false,
    contentType: file.type || undefined,
  })
  if (error) throw error

  const { data } = supabase.storage.from('media').getPublicUrl(filePath)
  return data.publicUrl
}

// ============================================================================
// DB Row <-> App Model Mappers
// ============================================================================

export function rowToCategory(row) {
  return {
    slug: row.slug,
    code: row.code,
    tone: row.tone,
    cover: row.cover,
    name: { en: row.name_en, id: row.name_id },
    desc: { en: row.desc_en || '', id: row.desc_id || '' },
  }
}

export function categoryToRow(cat, sortOrder = 0) {
  return {
    slug: cat.slug,
    code: cat.code,
    tone: cat.tone,
    cover: cat.cover,
    name_en: cat.name?.en || '',
    name_id: cat.name?.id || cat.name?.en || '',
    desc_en: cat.desc?.en || '',
    desc_id: cat.desc?.id || cat.desc?.en || '',
    sort_order: sortOrder,
  }
}

export function rowToProduct(row) {
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    room: row.room,
    status: row.status || 'published',
    defaultFinishId: row.default_finish_id || 'natural',
    badge: { en: row.badge_en || '', id: row.badge_id || '' },
    badgeTone: row.badge_tone || 'chartreuse',
    dimensions: row.dimensions || '',
    price: row.price || '',
    material: { en: row.material_en || '', id: row.material_id || '' },
    finish: { en: row.finish_en || '', id: row.finish_id || '' },
    hardware: { en: row.hardware_en || '', id: row.hardware_id || '' },
    leadTime: { en: row.lead_time_en || '', id: row.lead_time_id || '' },
    customSizing: { en: row.custom_sizing_en || '', id: row.custom_sizing_id || '' },
    care: { en: row.care_en || '', id: row.care_id || '' },
    note: { en: row.note_en || '', id: row.note_id || '' },
    highlights: {
      en: Array.isArray(row.highlights_en) ? row.highlights_en : [],
      id: Array.isArray(row.highlights_id) ? row.highlights_id : [],
    },
    images: Array.isArray(row.images) ? row.images : [],
    videoUrl: row.video_url || '',
  }
}

export function productToRow(item, sortOrder = 0) {
  return {
    id: item.id,
    code: item.code || 'NO. 00',
    name: item.name,
    room: item.room,
    status: item.status || 'published',
    default_finish_id: item.defaultFinishId || 'natural',
    badge_en: item.badge?.en || '',
    badge_id: item.badge?.id || item.badge?.en || '',
    badge_tone: item.badgeTone || 'chartreuse',
    dimensions: item.dimensions || '',
    price: item.price || '',
    material_en: item.material?.en || '',
    material_id: item.material?.id || item.material?.en || '',
    finish_en: item.finish?.en || '',
    finish_id: item.finish?.id || item.finish?.en || '',
    hardware_en: item.hardware?.en || '',
    hardware_id: item.hardware?.id || item.hardware?.en || '',
    lead_time_en: item.leadTime?.en || '',
    lead_time_id: item.leadTime?.id || item.leadTime?.en || '',
    custom_sizing_en: item.customSizing?.en || '',
    custom_sizing_id: item.customSizing?.id || item.customSizing?.en || '',
    care_en: item.care?.en || '',
    care_id: item.care?.id || item.care?.en || '',
    note_en: item.note?.en || '',
    note_id: item.note?.id || item.note?.en || '',
    highlights_en: Array.isArray(item.highlights?.en) ? item.highlights.en : [],
    highlights_id: Array.isArray(item.highlights?.id) ? item.highlights.id : [],
    images: Array.isArray(item.images) ? item.images : [],
    video_url: item.videoUrl || '',
    sort_order: sortOrder,
  }
}
