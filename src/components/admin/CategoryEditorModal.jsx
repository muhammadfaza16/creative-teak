import { useState } from 'react'
import { Upload, X } from 'lucide-react'
import { slugify, useStore } from '../../context/StoreContext'

function createBlankCategory(nextIndex) {
  return {
    slug: '',
    code: `CAT ${String(nextIndex).padStart(2, '0')}`,
    tone: 'chartreuse',
    cover: '/images/hero-credenza.jpg',
    name: { en: '', id: '' },
    desc: { en: '', id: '' },
  }
}

export default function CategoryEditorModal({
  initialCategory,
  nextIndex,
  onSave,
  onClose,
}) {
  const { uploadMedia } = useStore()
  const isEditing = Boolean(initialCategory)
  const [form, setForm] = useState(() =>
    initialCategory
      ? JSON.parse(JSON.stringify(initialCategory))
      : createBlankCategory(nextIndex)
  )
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const url = await uploadMedia(file, 'categories')
      setForm((prev) => ({ ...prev, cover: url }))
    } catch (err) {
      setError(err.message || 'Failed to upload cover image.')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.en.trim()) {
      setError('English category name is required.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const finalSlug = form.slug.trim() || slugify(form.name.en)
      await onSave(
        {
          ...form,
          slug: finalSlug,
          name: {
            en: form.name.en.trim(),
            id: form.name.id.trim() || form.name.en.trim(),
          },
        },
        initialCategory?.slug || null
      )
    } catch (err) {
      setError(err.message || 'Failed to save category.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <aside
        className="sheet-panel"
        role="dialog"
        aria-modal="true"
        aria-label={isEditing ? `Edit ${form.name.en}` : 'Add Category'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-header">
          <span className="sheet-header-title">
            {isEditing ? `EDIT CATEGORY · ${form.code}` : 'NEW ROOM CATEGORY'}
          </span>
          <button type="button" className="sheet-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <form id="category-editor-form" className="admin-editor-body" onSubmit={handleSubmit}>
          {error && <div className="admin-alert">{error}</div>}

          <div className="admin-form-grid-2">
            <label className="admin-field">
              <span>Name (EN) *</span>
              <input
                type="text"
                value={form.name.en}
                onChange={(e) => {
                  const val = e.target.value
                  setForm((prev) => ({
                    ...prev,
                    name: { ...prev.name, en: val },
                    slug: isEditing ? prev.slug : slugify(val),
                  }))
                }}
                placeholder="e.g. Workspace"
                required
              />
            </label>

            <label className="admin-field">
              <span>Name (ID)</span>
              <input
                type="text"
                value={form.name.id}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, name: { ...prev.name, id: e.target.value } }))
                }
                placeholder="e.g. Ruang Kerja"
              />
            </label>
          </div>

          <div className="admin-form-grid-3">
            <label className="admin-field">
              <span>URL Slug</span>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))}
                placeholder="workspace"
              />
            </label>

            <label className="admin-field">
              <span>Code</span>
              <input
                type="text"
                value={form.code}
                onChange={(e) => setForm((prev) => ({ ...prev, code: e.target.value }))}
                placeholder="CAT 05"
              />
            </label>

            <label className="admin-field">
              <span>Accent Tone</span>
              <select
                value={form.tone}
                onChange={(e) => setForm((prev) => ({ ...prev, tone: e.target.value }))}
              >
                <option value="chartreuse">Chartreuse</option>
                <option value="cobalt">Studio Cobalt</option>
                <option value="vermilion">Vermilion</option>
                <option value="sage">Sage</option>
              </select>
            </label>
          </div>

          <label className="admin-field">
            <span>Short Description (EN)</span>
            <textarea
              rows={2}
              value={form.desc.en}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, desc: { ...prev.desc, en: e.target.value } }))
              }
              placeholder="One crisp sentence describing this room collection."
            />
          </label>

          <label className="admin-field">
            <span>Short Description (ID)</span>
            <textarea
              rows={2}
              value={form.desc.id}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, desc: { ...prev.desc, id: e.target.value } }))
              }
              placeholder="Satu kalimat singkat untuk kategori ruangan ini."
            />
          </label>

          <div className="admin-field">
            <span>Cover Photo</span>
            <div className="admin-cover-preview">
              <img src={form.cover} alt={form.name.en || 'Category cover'} />
            </div>
            <div className="admin-media-upload-row" style={{ marginTop: 8 }}>
              <label className="admin-upload-btn">
                <Upload size={14} />
                <span>{uploading ? 'Uploading...' : 'Upload Cover'}</span>
                <input type="file" accept="image/*" hidden onChange={handleCoverUpload} />
              </label>
              <input
                type="text"
                value={form.cover}
                onChange={(e) => setForm((prev) => ({ ...prev, cover: e.target.value }))}
                placeholder="/images/... or https://..."
                style={{ flex: 1 }}
              />
            </div>
          </div>
        </form>

        <div className="sheet-footer">
          <button type="button" className="btn-outline" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="submit" form="category-editor-form" className="btn-primary" disabled={saving}>
            {saving ? 'Saving...' : isEditing ? 'Save Category' : 'Create Category'}
          </button>
        </div>
      </aside>
    </div>
  )
}
