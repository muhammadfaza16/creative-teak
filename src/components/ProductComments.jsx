import { useMemo, useState } from 'react'
import { Check, CornerDownRight, MessageSquare, Send, Trash2, User } from 'lucide-react'
import { useStore } from '../context/StoreContext'

const ROLES = [
  { id: 'Question', en: 'Question', idLabel: 'Pertanyaan' },
  { id: 'Custom Size', en: 'Custom Size', idLabel: 'Custom Ukuran' },
  { id: 'Review', en: 'Review', idLabel: 'Ulasan' },
  { id: 'Interior Designer', en: 'Interior Designer', idLabel: 'Desainer Interior' },
]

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
          ? 'Isi nama dan komentar minimal 2 karakter.'
          : 'Please enter your name and a comment.'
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
        onNotify(lang === 'id' ? 'Komentar terkirim' : 'Comment posted')
      }
    } catch (err) {
      setError(err.message || 'Could not post comment.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="comments-section" aria-label="Product discussion">
      <div className="page-wrap">
        <div className="section-head">
          <span className="section-title-mono">
            <span>{lang === 'id' ? 'DISKUSI & CATATAN PRODUK' : 'QUESTIONS & NOTES'}</span>
            <span className="section-count-tag">
              {String(itemComments.length).padStart(2, '0')}{' '}
              {lang === 'id'
                ? 'KOMENTAR'
                : itemComments.length === 1
                  ? 'NOTE'
                  : 'NOTES'}
            </span>
          </span>
          <span className="section-hint">
            {lang === 'id'
              ? 'BISA KOMEN LANGSUNG SEBAGAI TAMU ATAU MASUK AKUN'
              : 'COMMENT AS GUEST OR SIGN IN — ZERO FRICTION'}
          </span>
        </div>

        <div className="comments-grid">
          {/* Left: Frictionless Guest or Member Post Form */}
          <form className="comment-form-card" onSubmit={handleSubmit}>
            <div className="comment-form-head">
              <MessageSquare size={15} />
              <span>
                {lang === 'id'
                  ? `Tanya soal ${productName}`
                  : `Ask about ${productName}`}
              </span>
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
                    <span>{lang === 'id' ? 'Mode tamu (tanpa login)' : 'Posting as guest'}</span>
                  </span>
                  {onOpenAuth && (
                    <button
                      type="button"
                      className="comment-identity-link"
                      onClick={onOpenAuth}
                    >
                      {lang === 'id' ? 'Masuk / Daftar' : 'Sign in (optional)'}
                    </button>
                  )}
                </div>

                <label className="comment-field">
                  <span>{lang === 'id' ? 'Nama Anda' : 'Your Name'}</span>
                  <input
                    type="text"
                    maxLength={80}
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder={
                      lang === 'id' ? 'mis. Raka / Studio Interior' : 'e.g. Raka / Interior Studio'
                    }
                    required
                  />
                </label>
              </>
            )}

            <div className="comment-field">
              <span>{lang === 'id' ? 'Topik' : 'Topic'}</span>
              <div className="comment-role-pills" role="group" aria-label="Comment topic">
                {ROLES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className={`comment-role-pill ${authorRole === r.id ? 'is-active' : ''}`}
                    onClick={() => setAuthorRole(r.id)}
                  >
                    {lang === 'id' ? r.idLabel : r.en}
                  </button>
                ))}
              </div>
            </div>

            <label className="comment-field">
              <span>{lang === 'id' ? 'Pesan / Pertanyaan' : 'Message'}</span>
              <textarea
                rows={3}
                maxLength={1200}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={
                  lang === 'id'
                    ? 'Tanya soal celah ruang, custom ukuran, stok, atau pengalaman pakai...'
                    : 'Ask about room clearance, custom width, wood tone, or share your experience...'
                }
                required
              />
            </label>

            {error && <div className="comment-error">{error}</div>}

            <button type="submit" className="btn-primary comment-submit-btn" disabled={submitting}>
              <Send size={14} />
              <span>
                {submitting
                  ? lang === 'id'
                    ? 'Mengirim...'
                    : 'Posting...'
                  : lang === 'id'
                    ? 'Kirim Komentar'
                    : 'Post Comment'}
              </span>
            </button>
          </form>

          {/* Right: Live Thread */}
          <div className="comment-list">
            {itemComments.length === 0 ? (
              <div className="comment-empty-card">
                <p>
                  {lang === 'id'
                    ? 'Belum ada komentar untuk produk ini. Jadilah yang pertama bertanya soal ukuran, finishing, atau pengiriman.'
                    : 'No notes yet on this piece. Be the first to ask about dimensions, finish, or delivery.'}
                </p>
              </div>
            ) : (
              itemComments.map((c) => {
                const isOwn = Boolean(user?.id && c.userId && user.id === c.userId)
                return (
                  <article key={c.id} className="comment-card">
                    <div className="comment-card-top">
                      <div className="comment-author-wrap">
                        <strong className="comment-author">{c.authorName}</strong>
                        {c.isMember && <span className="comment-member-badge">MEMBER</span>}
                        <span className="comment-role-tag">{c.authorRole}</span>
                      </div>

                      <div className="comment-top-right">
                        <time className="comment-date">{formatCommentDate(c.createdAt, lang)}</time>
                        {isOwn && (
                          <button
                            type="button"
                            className="comment-self-del"
                            title={lang === 'id' ? 'Hapus komentar Anda' : 'Delete your comment'}
                            aria-label="Delete comment"
                            onClick={async () => {
                              try {
                                await deleteComment(c.id)
                                if (onNotify) {
                                  onNotify(
                                    lang === 'id' ? 'Komentar dihapus' : 'Comment deleted'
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
                    </div>

                    <p className="comment-body">{c.body}</p>

                    {c.studioReply && (
                      <div className="studio-reply-box">
                        <div className="studio-reply-head">
                          <CornerDownRight size={13} />
                          <span className="studio-reply-badge">CREATIVE TEAK STUDIO</span>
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
