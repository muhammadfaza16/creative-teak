import { useState } from 'react'
import { ArrowUpRight, HelpCircle, MessageCircle, Ruler, ShieldCheck, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { buildWaLink } from '../data/catalog'
import { Link } from '../utils/router'

export default function HelpWidget({ lang, t }) {
  const { studio } = useStore()
  const [open, setOpen] = useState(false)

  return (
    <div className="nn-help-widget">
      {open && (
        <div className="nn-help-popover" role="dialog" aria-label={lang === 'id' ? 'Bantuan' : 'Help'}>
          <div className="nn-help-head">
            <strong>{lang === 'id' ? 'Butuh bantuan?' : 'How can we help?'}</strong>
            <button
              type="button"
              className="nn-help-close"
              onClick={() => setOpen(false)}
              aria-label="Close help"
            >
              <X size={15} />
            </button>
          </div>
          <p className="nn-help-sub">
            {lang === 'id'
              ? 'Tim workshop Jepara kami siap bantu cek ukuran, warna kayu, & ongkir.'
              : 'Our Jepara workshop team is happy to help with sizing, finishes & trucking quotes.'}
          </p>
          <div className="nn-help-links">
            <a
              href={buildWaLink(t.waCustom(studio.brand), studio.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="nn-help-link nn-help-link--primary"
            >
              <MessageCircle size={15} />
              <span>{lang === 'id' ? 'Chat via WhatsApp' : 'Chat on WhatsApp'}</span>
              <ArrowUpRight size={13} />
            </a>
            <Link to="/custom" className="nn-help-link" onClick={() => setOpen(false)}>
              <Ruler size={15} />
              <span>{lang === 'id' ? 'Minta estimasi custom' : 'Request custom quote'}</span>
            </Link>
            <Link to="/service-promise" className="nn-help-link" onClick={() => setOpen(false)}>
              <ShieldCheck size={15} />
              <span>{lang === 'id' ? 'Janji layanan & pengiriman' : 'Service promise & delivery'}</span>
            </Link>
            <Link to="/faq" className="nn-help-link" onClick={() => setOpen(false)}>
              <HelpCircle size={15} />
              <span>{lang === 'id' ? 'Pertanyaan umum (FAQ)' : 'Read FAQ'}</span>
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        className="nn-help-pill"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {open ? <X size={15} /> : <HelpCircle size={15} />}
        <span>{lang === 'id' ? 'Bantuan' : 'Help'}</span>
      </button>
    </div>
  )
}
