import { useState } from 'react'
import { ArrowLeft, ArrowRight, Plus, Trash2, Upload, Video, X } from 'lucide-react'
import { slugify, useStore } from '../../context/StoreContext'
import { FINISH_SWATCHES } from '../../data/catalog'

function createBlankProduct(categories, nextIndex) {
  const num = String(nextIndex).padStart(2, '0')
  return {
    id: '',
    code: `NO. ${num}`,
    name: '',
    room: categories[0]?.slug || 'bedroom',
    status: 'published',
    defaultFinishId: 'natural',
    badge: { en: 'NEW PIECE', id: 'BARU' },
    badgeTone: 'chartreuse',
    dimensions: '60 × 45 × 75 CM',
    price: 'Rp 3.500.000',
    material: { en: 'Solid Teak · Natural Matte', id: 'Jati Solid · Natural Matte' },
    finish: { en: 'Hand-Rubbed Matte Oil', id: 'Matte Oil Gosok Tangan' },
    hardware: { en: 'Solid Teak Joinery', id: 'Sambungan Jati Solid' },
    leadTime: { en: '3–4 Weeks', id: '3–4 Minggu' },
    customSizing: {
      en: 'Custom dimensions available on request',
      id: 'Dimensi custom tersedia sesuai ruang',
    },
    care: { en: 'Wipe with dry soft cloth', id: 'Lap dengan kain lembut kering' },
    note: { en: '', id: '' },
    highlights: {
      en: ['Solid kiln-dried Perhutani teak frame'],
      id: ['Rangka jati solid Perhutani oven'],
    },
    images: [],
    videoUrl: '',
  }
}

export default function ProductEditorModal({
  initialProduct,
  categories,
  nextIndex,
  onSave,
  onClose,
}) {
  const { uploadMedia, isSupabaseConfigured } = useStore()
  const isEditing = Boolean(initialProduct)
  const [form, setForm] = useState(() =>
    initialProduct
      ? JSON.parse(JSON.stringify(initialProduct))
      : createBlankProduct(categories, nextIndex)
  )
  const [copyTab, setCopyTab] = useState('en')
  const [imageUrlInput, setImageUrlInput] = useState('')
  const [imageLabelInput, setImageLabelInput] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadingVideo, setUploadingVideo] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))
  const setLangField = (key, langKey, value) =>
    setForm((prev) => ({
      ...prev,
      [key]: { ...(prev[key] || { en: '', id: '' }), [langKey]: value },
    }))

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return
    setUploading(true)
    setError('')
    try {
      const urls = await Promise.all(files.map((f) => uploadMedia(f, 'products')))
      setForm((prev) => ({
        ...prev,
        images: [
          ...prev.images,
          ...urls.map((src, i) => ({
            src,
            customLabel:
              prev.images.length + i === 0 ? 'Front' : `View ${prev.images.length + i + 1}`,
          })),
        ],
      }))
    } catch (err) {
      setError(err.message || 'Could not upload photo. Check file type or Supabase Storage policy.')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleVideoUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingVideo(true)
    setError('')
    try {
      const url = await uploadMedia(file, 'videos')
      setField('videoUrl', url)
    } catch (err) {
      setError(err.message || 'Video upload failed.')
    } finally {
      setUploadingVideo(false)
      e.target.value = ''
    }
  }

  const handleAddUrlImage = () => {
    const clean = imageUrlInput.trim()
    if (!clean) return
    setForm((prev) => ({
      ...prev,
      images: [
        ...prev.images,
        {
          src: clean,
          customLabel: imageLabelInput.trim() || `View ${prev.images.length + 1}`,
        },
      ],
    }))
    setImageUrlInput('')
    setImageLabelInput('')
  }

  const moveImage = (idx, dir) => {
    setForm((prev) => {
      const arr = [...prev.images]
      const target = idx + dir
      if (target < 0 || target >= arr.length) return prev
      ;[arr[idx], arr[target]] = [arr[target], arr[idx]]
      return { ...prev, images: arr }
    })
  }

  const removeImage = (idx) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }))
  }

  const updateHighlight = (idx, value) => {
    setForm((prev) => {
      const list = [...(prev.highlights?.[copyTab] || [])]
      list[idx] = value
      return { ...prev, highlights: { ...(prev.highlights || {}), [copyTab]: list } }
    })
  }

  const addHighlight = () => {
    setForm((prev) => {
      const list = [...(prev.highlights?.[copyTab] || []), '']
      return { ...prev, highlights: { ...(prev.highlights || {}), [copyTab]: list } }
    })
  }

  const removeHighlight = (idx) => {
    setForm((prev) => {
      const list = (prev.highlights?.[copyTab] || []).filter((_, i) => i !== idx)
      return { ...prev, highlights: { ...(prev.highlights || {}), [copyTab]: list } }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('Product name is required.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const finalId = form.id.trim() || slugify(form.name) || `piece-${Date.now()}`
      const safeImages =
        form.images.length > 0
          ? form.images
          : [{ src: '/images/nightstand.jpg', customLabel: 'Front' }]

      const cleaned = {
        ...form,
        id: finalId,
        name: form.name.trim(),
        code: form.code.trim() || 'NO. 00',
        images: safeImages,
        highlights: {
          en: (form.highlights?.en || []).map((s) => s.trim()).filter(Boolean),
          id: (form.highlights?.id || []).map((s) => s.trim()).filter(Boolean),
        },
      }
      await onSave(cleaned, initialProduct?.id || null)
    } catch (err) {
      setError(err.message || 'Failed to save product.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <aside
        className="admin-editor-panel"
        role="dialog"
        aria-modal="true"
        aria-label={isEditing ? `Edit ${form.name}` : 'Add New Piece'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-header">
          <span className="sheet-header-title">
            {isEditing ? `EDIT PIECE · ${form.code}` : 'NEW FURNITURE PIECE'}
          </span>
          <button type="button" className="sheet-close" onClick={onClose} aria-label="Close editor">
            <X size={16} />
          </button>
        </div>

        <form id="product-editor-form" className="admin-editor-body" onSubmit={handleSubmit}>
          {error && <div className="admin-alert">{error}</div>}

          {/* Section 1: Core Identity */}
          <div className="admin-form-section">
            <div className="admin-section-kicker">01 / IDENTITY & VISIBILITY</div>
            <div className="admin-form-grid-2">
              <label className="admin-field">
                <span>Product Name *</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    const val = e.target.value
                    setForm((prev) => ({
                      ...prev,
                      name: val,
                      id: isEditing ? prev.id : slugify(val),
                    }))
                  }}
                  placeholder="e.g. Sora Fluted Credenza"
                  required
                />
              </label>

              <label className="admin-field">
                <span>URL Slug</span>
                <input
                  type="text"
                  value={form.id}
                  onChange={(e) => setField('id', slugify(e.target.value))}
                  placeholder="sora-fluted-credenza"
                />
              </label>
            </div>

            <div className="admin-form-grid-3">
              <label className="admin-field">
                <span>Series Code</span>
                <input
                  type="text"
                  value={form.code}
                  onChange={(e) => setField('code', e.target.value)}
                  placeholder="NO. 05"
                />
              </label>

              <label className="admin-field">
                <span>Category</span>
                <select value={form.room} onChange={(e) => setField('room', e.target.value)}>
                  {categories.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name.en}
                    </option>
                  ))}
                </select>
              </label>

              <label className="admin-field">
                <span>Status</span>
                <select value={form.status} onChange={(e) => setField('status', e.target.value)}>
                  <option value="published">Published (Live)</option>
                  <option value="draft">Draft (Hidden)</option>
                </select>
              </label>
            </div>

            <div className="admin-form-grid-3">
              <label className="admin-field">
                <span>Badge Label (EN)</span>
                <input
                  type="text"
                  value={form.badge?.en || ''}
                  onChange={(e) => setLangField('badge', 'en', e.target.value)}
                  placeholder="PULL-OUT TRAY"
                />
              </label>

              <label className="admin-field">
                <span>Badge Label (ID)</span>
                <input
                  type="text"
                  value={form.badge?.id || ''}
                  onChange={(e) => setLangField('badge', 'id', e.target.value)}
                  placeholder="LACI TARIK"
                />
              </label>

              <label className="admin-field">
                <span>Badge Color</span>
                <select
                  value={form.badgeTone || 'chartreuse'}
                  onChange={(e) => setField('badgeTone', e.target.value)}
                >
                  <option value="chartreuse">Chartreuse (Lime)</option>
                  <option value="cobalt">Studio Cobalt</option>
                  <option value="vermilion">Vermilion Orange</option>
                </select>
              </label>
            </div>
          </div>

          {/* Section 2: Photos & Video */}
          <div className="admin-form-section">
            <div className="admin-section-kicker">
              02 / VISUALS & VIDEO REEL{' '}
              {isSupabaseConfigured ? '· SUPABASE STORAGE HD' : '· LOCAL COMPRESSED'}
            </div>

            <div className="admin-media-upload-row">
              <label className="admin-upload-btn">
                <Upload size={14} />
                <span>{uploading ? 'Uploading...' : 'Upload Photo(s)'}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  onChange={handleFileUpload}
                />
              </label>

              <div className="admin-url-adder">
                <input
                  type="text"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  placeholder="Or paste image URL (/images/... or https://...)"
                />
                <input
                  type="text"
                  value={imageLabelInput}
                  onChange={(e) => setImageLabelInput(e.target.value)}
                  placeholder="Angle (e.g. Open)"
                  style={{ maxWidth: 130 }}
                />
                <button type="button" className="btn-outline btn-sm" onClick={handleAddUrlImage}>
                  <Plus size={14} />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {form.images.length > 0 && (
              <div className="admin-media-grid">
                {form.images.map((img, idx) => (
                  <div key={`${img.src.slice(0, 32)}-${idx}`} className="admin-media-item">
                    <div className="admin-media-thumb">
                      <img src={img.src} alt={`Angle ${idx + 1}`} />
                      {idx === 0 && <span className="admin-cover-pill">COVER</span>}
                    </div>
                    <input
                      type="text"
                      className="admin-media-label-input"
                      value={img.customLabel || img.label || ''}
                      onChange={(e) => {
                        const val = e.target.value
                        setForm((prev) => ({
                          ...prev,
                          images: prev.images.map((it, i) =>
                            i === idx ? { ...it, customLabel: val, label: undefined } : it
                          ),
                        }))
                      }}
                      placeholder="Angle label"
                    />
                    <div className="admin-media-controls">
                      <button
                        type="button"
                        onClick={() => moveImage(idx, -1)}
                        disabled={idx === 0}
                        title="Move left"
                      >
                        <ArrowLeft size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveImage(idx, 1)}
                        disabled={idx === form.images.length - 1}
                        title="Move right"
                      >
                        <ArrowRight size={12} />
                      </button>
                      <button
                        type="button"
                        className="is-danger"
                        onClick={() => removeImage(idx)}
                        title="Remove photo"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="admin-field" style={{ marginTop: 12 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Video size={13} /> Ambient Video / Reel (.mp4 / .webm)
              </span>
              <div className="admin-media-upload-row">
                {isSupabaseConfigured && (
                  <label className="admin-upload-btn">
                    <Upload size={14} />
                    <span>{uploadingVideo ? 'Uploading...' : 'Upload Video'}</span>
                    <input
                      type="file"
                      accept="video/mp4,video/webm"
                      hidden
                      onChange={handleVideoUpload}
                    />
                  </label>
                )}
                <input
                  type="url"
                  value={form.videoUrl || ''}
                  onChange={(e) => setField('videoUrl', e.target.value)}
                  placeholder="https://.../teak-grain-reel.mp4"
                  style={{ flex: 1 }}
                />
              </div>
            </div>
          </div>

          {/* Section 3: Technical Specs */}
          <div className="admin-form-section">
            <div className="admin-section-kicker">03 / DIMENSIONS, PRICING & SPECS</div>
            <div className="admin-form-grid-3">
              <label className="admin-field">
                <span>Dimensions</span>
                <input
                  type="text"
                  value={form.dimensions}
                  onChange={(e) => setField('dimensions', e.target.value)}
                  placeholder="32 × 42 × 65 CM"
                />
              </label>

              <label className="admin-field">
                <span>Estimate Price</span>
                <input
                  type="text"
                  value={form.price}
                  onChange={(e) => setField('price', e.target.value)}
                  placeholder="Rp 2.850.000"
                />
              </label>

              <label className="admin-field">
                <span>Default Timber Finish</span>
                <select
                  value={form.defaultFinishId || 'honey'}
                  onChange={(e) => setField('defaultFinishId', e.target.value)}
                >
                  {FINISH_SWATCHES.map((sw) => (
                    <option key={sw.id} value={sw.id}>
                      {sw.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="admin-lang-bar">
              <span>Copy & Specs Language:</span>
              <div className="admin-lang-pills">
                <button
                  type="button"
                  className={copyTab === 'en' ? 'is-active' : ''}
                  onClick={() => setCopyTab('en')}
                >
                  English (EN)
                </button>
                <button
                  type="button"
                  className={copyTab === 'id' ? 'is-active' : ''}
                  onClick={() => setCopyTab('id')}
                >
                  Indonesia (ID)
                </button>
              </div>
            </div>

            <div className="admin-form-grid-2">
              <label className="admin-field">
                <span>Timber / Material ({copyTab.toUpperCase()})</span>
                <input
                  type="text"
                  value={form.material?.[copyTab] || ''}
                  onChange={(e) => setLangField('material', copyTab, e.target.value)}
                />
              </label>

              <label className="admin-field">
                <span>Lead Time ({copyTab.toUpperCase()})</span>
                <input
                  type="text"
                  value={form.leadTime?.[copyTab] || ''}
                  onChange={(e) => setLangField('leadTime', copyTab, e.target.value)}
                />
              </label>
            </div>

            <div className="admin-form-grid-2">
              <label className="admin-field">
                <span>Default Finishing ({copyTab.toUpperCase()})</span>
                <input
                  type="text"
                  value={form.finish?.[copyTab] || ''}
                  onChange={(e) => setLangField('finish', copyTab, e.target.value)}
                />
              </label>

              <label className="admin-field">
                <span>Hardware & Details ({copyTab.toUpperCase()})</span>
                <input
                  type="text"
                  value={form.hardware?.[copyTab] || ''}
                  onChange={(e) => setLangField('hardware', copyTab, e.target.value)}
                />
              </label>
            </div>

            <div className="admin-form-grid-2">
              <label className="admin-field">
                <span>Custom Sizing Note ({copyTab.toUpperCase()})</span>
                <input
                  type="text"
                  value={form.customSizing?.[copyTab] || ''}
                  onChange={(e) => setLangField('customSizing', copyTab, e.target.value)}
                />
              </label>

              <label className="admin-field">
                <span>Care Note ({copyTab.toUpperCase()})</span>
                <input
                  type="text"
                  value={form.care?.[copyTab] || ''}
                  onChange={(e) => setLangField('care', copyTab, e.target.value)}
                />
              </label>
            </div>

            <label className="admin-field">
              <span>Short Honest Description ({copyTab.toUpperCase()})</span>
              <textarea
                rows={2}
                value={form.note?.[copyTab] || ''}
                onChange={(e) => setLangField('note', copyTab, e.target.value)}
                placeholder="Keep it factual and concise — let the photos talk."
              />
            </label>

            <div className="admin-field">
              <span>Key Detail Bullets ({copyTab.toUpperCase()})</span>
              <div className="admin-highlights-editor">
                {(form.highlights?.[copyTab] || []).map((line, idx) => (
                  <div key={idx} className="admin-highlight-row">
                    <input
                      type="text"
                      value={line}
                      onChange={(e) => updateHighlight(idx, e.target.value)}
                      placeholder="Concise craft detail..."
                    />
                    <button
                      type="button"
                      className="admin-icon-btn is-danger"
                      onClick={() => removeHighlight(idx)}
                      aria-label="Remove highlight"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                <button type="button" className="btn-outline btn-sm" onClick={addHighlight}>
                  <Plus size={13} />
                  <span>Add Detail Bullet</span>
                </button>
              </div>
            </div>
          </div>
        </form>

        <div className="sheet-footer">
          <button type="button" className="btn-outline" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="submit" form="product-editor-form" className="btn-primary" disabled={saving}>
            {saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Publish Piece'}
          </button>
        </div>
      </aside>
    </div>
  )
}
