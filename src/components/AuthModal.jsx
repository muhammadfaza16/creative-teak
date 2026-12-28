import { useState } from 'react'
import { Check, LogIn, UserPlus, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function AuthModal({ isOpen, lang, onClose, onSuccess }) {
  const { signIn, signUp } = useStore()
  const [tab, setTab] = useState('signin') // 'signin' | 'signup'
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setInfo('')
    try {
      if (tab === 'signin') {
        await signIn(email.trim(), password)
        setPassword('')
        if (onSuccess) onSuccess(lang === 'id' ? 'Berhasil masuk' : 'Signed in')
        onClose()
      } else {
        const res = await signUp(displayName, email.trim(), password)
        setPassword('')
        if (res?.needsConfirmation) {
          setInfo(
            lang === 'id'
              ? 'Cek email Anda untuk konfirmasi akun, lalu silakan masuk.'
              : 'Check your email to confirm your account, then sign in.'
          )
        } else {
          if (onSuccess) onSuccess(lang === 'id' ? 'Akun dibuat & masuk' : 'Account created & signed in')
          onClose()
        }
      }
    } catch (err) {
      setError(err.message || 'Authentication failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-backdrop" onClick={onClose}>
      <div
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-label={tab === 'signin' ? 'Sign in' : 'Create account'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="auth-modal-head">
          <div className="auth-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'signin'}
              className={`auth-tab ${tab === 'signin' ? 'is-active' : ''}`}
              onClick={() => {
                setTab('signin')
                setError('')
                setInfo('')
              }}
            >
              {lang === 'id' ? 'Masuk' : 'Sign In'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'signup'}
              className={`auth-tab ${tab === 'signup' ? 'is-active' : ''}`}
              onClick={() => {
                setTab('signup')
                setError('')
                setInfo('')
              }}
            >
              {lang === 'id' ? 'Daftar' : 'Create Account'}
            </button>
          </div>

          <button type="button" className="sheet-close" onClick={onClose} aria-label="Close">
            <X size={15} />
          </button>
        </div>

        <form className="auth-modal-body" onSubmit={handleSubmit}>
          <p className="auth-light-note">
            {lang === 'id'
              ? 'Opsional — Anda tetap bisa browsing, simpan produk, dan komentar sebagai tamu.'
              : 'Optional — you can always browse, save pieces, and comment as a guest.'}
          </p>

          {tab === 'signup' && (
            <label className="comment-field">
              <span>{lang === 'id' ? 'Nama Tampilan' : 'Display Name'}</span>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={lang === 'id' ? 'mis. Raka Pratama' : 'e.g. Raka Pratama'}
                required
                autoFocus
              />
            </label>
          )}

          <label className="comment-field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@email.com"
              required
              autoFocus={tab === 'signin'}
            />
          </label>

          <label className="comment-field">
            <span>Password</span>
            <input
              type="password"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              required
            />
          </label>

          {error && <div className="comment-error">{error}</div>}
          {info && (
            <div className="auth-info-box">
              <Check size={14} />
              <span>{info}</span>
            </div>
          )}

          <button type="submit" className="btn-primary comment-submit-btn" disabled={loading}>
            {tab === 'signin' ? <LogIn size={14} /> : <UserPlus size={14} />}
            <span>
              {loading
                ? lang === 'id'
                  ? 'Memproses...'
                  : 'Please wait...'
                : tab === 'signin'
                  ? lang === 'id'
                    ? 'Masuk'
                    : 'Sign In'
                  : lang === 'id'
                    ? 'Buat Akun'
                    : 'Create Account'}
            </span>
          </button>

          <button type="button" className="auth-guest-skip" onClick={onClose}>
            {lang === 'id' ? 'Lanjut sebagai tamu saja' : 'Continue as guest'}
          </button>
        </form>
      </div>
    </div>
  )
}
