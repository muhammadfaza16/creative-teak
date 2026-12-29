import { useMemo, useState } from 'react'
import { Check, CornerDownRight, Send, Trash2, User } from 'lucide-react'
import { useStore } from '../context/StoreContext'

const ROLES = [
  { id: 'Question', en: 'Question', idLabel: 'Tanya produk' },
  { id: 'Custom Size', en: 'Custom Size', idLabel: 'Custom ukuran' },
  { id: 'Review', en: 'Review', idLabel: 'Ulasan' },
  { id: 'Interior Designer', en: 'Interior Studio', idLabel: 'Desainer interior' },
]

const QUICK_PROMPTS = {
  en: [
    'Can we adjust the width by 10 cm?',
    'What is the shipping cost to Jakarta?',
    'Could you share daylight photos of Natural finish?',
  ],
  id: [
    'Bisa custom lebar disesuaikan dinding rumah?',
    'Estimasi ongkir peti kayu ke Jakarta berapa ya?',
    'Boleh lihat foto warna Natural di cahaya alami?',
  ],
}

function formatCommentDate(iso, lang) {
  if (!iso) return ''
  try {
    return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso))
  } catch {
    return ''
  }
}

function getInitials(name) {
  const parts = String(name || '?')
    .trim()
    .split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('')
}

export default function ProductComments({
  productId,
  productName,
  lang,
  onNotify,
  onOpenAuth,
}) {
  const { comments, user, addComment, deleteComment, signOut } = useStore()
  const [authorName, setAuthorName] = useState('')
  const [authorRole, setAuthorRole] = useState('Question')
  const [body, setBody] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const itemComments = useMemo(
    () => comments.filter((c) => c.productId === productId),
    [comments, productId]
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    const effectiveName = user ? user.displayName : authorName
    if (!effectiveName.trim() || body.trim().length < 2) {
      setError(
        lang === 'id'
          ? 'Isi nama dan pesan minimal 2 karakter.'
          : 'Please enter your name and a message.'
      )
      return
    }
    setSubmitting(true)
    setError('')
    try {
      await addComment({
        productId,
        authorName: effectiveName,
        authorRole,
        body,
      })
      setBody('')
      if (onNotify) {
        onNotify(lang === 'id' ? 'Catatan terkirim' : 'Note posted')
      }
    } catch (err) {
      setError(err.message || 'Could not post note.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="comments-section comments-section--warm" aria-label="Product discussion">
      <div className="page-wrap">
        <div className="section-head">
          <div className="section-title-group">
            <span className="section-kicker">
              {lang === 'id' ? 'Tanya workshop' : 'Ask our workshop'}
            </span>
            <h2 className="section-title-display">
              {lang === 'id' ? 'Diskusi & pertanyaan' : 'Questions & notes'}
              <span className="section-count-inline">({itemComments.length})</span>
            </h2>
          </div>
          <span className="section-hint">
            {lang === 'id'
              ? 'Tanya ukuran, finishing, atau ongkir tanpa perlu login'
              : 'Ask about sizing, wood finish, or delivery — no sign-in needed'}
          </span>
        </div>

        <div className="comments-grid comments-grid--editorial">
          {/* Left: Clean Warm Composer */}
          <form className="comment-form-card comment-form-card--warm" onSubmit={handleSubmit}>
            <div className="comment-form-title">
              {lang === 'id' ? `Tanya soal ${productName}` : `Ask about ${productName}`}
            </div>

            {user ? (
              <div className="comment-identity-bar is-member">
                <span className="comment-identity-label">
                  <Check size={13} />
                  <span>
                    {lang === 'id' ? 'Masuk sebagai' : 'Posting as'}{' '}
                    <strong>{user.displayName}</strong>
                  </span>
                </span>
                <button
                  type="button"
                  className="comment-identity-link"
                  onClick={async () => {
                    await signOut()
                    if (onNotify) onNotify(lang === 'id' ? 'Keluar dari akun' : 'Signed out')
                  }}
                >
                  {lang === 'id' ? 'Keluar' : 'Sign out'}
                </button>
              </div>
            ) : (
              <>
                <div className="comment-identity-bar">
                  <span className="comment-identity-label">
                    <User size={13} />
                    <span>{lang === 'id' ? 'Tanya sebagai tamu' : 'Asking as guest'}</span>
                  </span>
                  {onOpenAuth && (
                    <button
                      type="button"
                      className="comment-identity-link"
                      onClick={onOpenAuth}
                    >
                      {lang === 'id' ? 'Masuk (opsional)' : 'Sign in (optional)'}
                    </button>
                  )}
                </div>

                <label className="form-field">
                  <span className="form-label">{lang === 'id' ? 'Nama' : 'Your name'}</span>
                  <input
                    type="text"
                    className="clean-input"
                    maxLength={80}
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder={
                      lang === 'id' ? 'Mis. Raka / Studio Interior' : 'e.g. Raka / Interior Studio'
                    }
                    required
                  />
                </label>
              </>
            )}

            <div className="form-field">
              <span className="form-label">{lang === 'id' ? 'Topik' : 'Topic'}</span>
              <div className="filter-pills-row" role="group" aria-label="Comment topic">
                {ROLES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className={`filter-pill ${authorRole === r.id ? 'is-active' : ''}`}
                    onClick={() => setAuthorRole(r.id)}
                  >
                    {lang === 'id' ? r.idLabel : r.en}
                  </button>
                ))}
              </div>
            </div>

            <label className="form-field">
              <span className="form-label">{lang === 'id' ? 'Pertanyaan atau catatan' : 'Your note'}</span>
              <textarea
                rows={3}
                className="clean-input clean-textarea"
                maxLength={1200}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={
                  lang === 'id'
                    ? 'Tanya soal ukuran ruang, warna finishing, estimasi kerja, atau ongkir...'
                    : 'Ask about room fit, custom width, wood tone, or crated shipping...'
                }
                required
              />
            </label>

            {error && <div className="comment-error">{error}</div>}

            <button type="submit" className="btn-primary comment-submit-btn" disabled={submitting}>
              <Send size={13} />
              <span>
                {submitting
                  ? lang === 'id'
                    ? 'Mengirim...'
                    : 'Posting...'
                  : lang === 'id'
                    ? 'Kirim pertanyaan'
                    : 'Post note'}
              </span>
            </button>
          </form>

          {/* Right: Warm Conversational Thread or Helpful Quick Prompts */}
          <div className="comment-list">
            {itemComments.length === 0 ? (
              <div className="comment-empty-warm">
                <h3>
                  {lang === 'id'
                    ? 'Ada yang ingin ditanyakan soal produk ini?'
                    : 'Curious about sizing or finish on this piece?'}
                </h3>
                <p>
                  {lang === 'id'
                    ? 'Tim workshop Jepara kami membalas langsung setiap pertanyaan di sini. Klik contoh pertanyaan di bawah untuk mulai cepat:'
                    : 'Our Jepara workshop team replies directly right here. Tap a common question below to pre-fill:'}
                </p>
                <div className="comment-quick-chips">
                  {QUICK_PROMPTS[lang].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className="comment-quick-chip"
                      onClick={() => setBody(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              itemComments.map((c) => {
                const isOwn = Boolean(user?.id && c.userId && user.id === c.userId)
                return (
                  <article key={c.id} className="comment-card comment-card--warm">
                    <div className="comment-card-top">
                      <div className="comment-author-wrap">
                        <span className="comment-avatar" aria-hidden="true">
                          {getInitials(c.authorName)}
                        </span>
                        <div>
                          <div className="comment-author-line">
                            <strong className="comment-author">{c.authorName}</strong>
                            <span className="comment-role-pill-soft">{c.authorRole}</span>
                          </div>
                          <time className="comment-date">
                            {formatCommentDate(c.createdAt, lang)}
                          </time>
                        </div>
                      </div>

                      {isOwn && (
                        <button
                          type="button"
                          className="comment-self-del"
                          title={lang === 'id' ? 'Hapus catatan Anda' : 'Delete your note'}
                          aria-label="Delete note"
                          onClick={async () => {
                            try {
                              await deleteComment(c.id)
                              if (onNotify) {
                                onNotify(
                                  lang === 'id' ? 'Catatan dihapus' : 'Note deleted'
                                )
                              }
                            } catch {
                              // ignore
                            }
                          }}
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>

                    <p className="comment-body">{c.body}</p>

                    {c.studioReply && (
                      <div className="studio-reply-box studio-reply-box--warm">
                        <div className="studio-reply-head">
                          <CornerDownRight size={13} />
                          <span className="studio-reply-badge">rindurumah workshop</span>
                          {c.repliedAt && (
                            <time className="studio-reply-date">
                              {formatCommentDate(c.repliedAt, lang)}
                            </time>
                          )}
                        </div>
                        <p className="studio-reply-body">{c.studioReply}</p>
                      </div>
                    )}
                  </article>
                )
              })
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
