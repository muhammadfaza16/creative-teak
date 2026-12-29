import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import { useStore } from '../context/StoreContext'
import { FINISH_SWATCHES, buildWaLink } from '../data/catalog'
import { CUSTOM_PAGE_COPY } from '../data/pagesData'

export default function CustomPage({ lang }) {
  const { categories, studio } = useStore()
  const copy = CUSTOM_PAGE_COPY[lang]

  const [room, setRoom] = useState(categories[0]?.slug || 'living')
  const [pieceType, setPieceType] = useState('')
  const [dimensions, setDimensions] = useState('')
  const [finishId, setFinishId] = useState('natural')
  const [notes, setNotes] = useState('')

  const selectedFinish =
    FINISH_SWATCHES.find((f) => f.id === finishId) || FINISH_SWATCHES[4]
  const selectedRoomObj = categories.find((c) => c.slug === room)
  const roomLabel = selectedRoomObj
    ? selectedRoomObj.name[lang] || selectedRoomObj.name.en
    : room

  const handleSubmit = (e) => {
    e.preventDefault()
    const lines =
      lang === 'id'
        ? [
            `Halo ${studio.brand}, saya ingin minta estimasi custom jati solid:`,
            `- Ruangan: ${roomLabel}`,
            `- Jenis Furnitur: ${pieceType.trim() || '(akan dibahas)'}`,
            `- Perkiraan Ukuran: ${dimensions.trim() || '(butuh saran)'}`,
            `- Warna Kayu: ${selectedFinish.name}`,
            notes.trim() ? `- Catatan: ${notes.trim()}` : null,
          ].filter(Boolean)
        : [
            `Hi ${studio.brand}, I'd like to ask for a custom solid teak quote:`,
            `- Room: ${roomLabel}`,
            `- Piece: ${pieceType.trim() || '(to be discussed)'}`,
            `- Rough Size: ${dimensions.trim() || '(need guidance)'}`,
            `- Wood Finish: ${selectedFinish.name}`,
            notes.trim() ? `- Notes: ${notes.trim()}` : null,
          ].filter(Boolean)

    window.open(buildWaLink(lines.join('\n'), studio.whatsappNumber), '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="subpage-main">
      <section className="page-header-band">
        <div className="page-wrap">
          <span className="section-kicker">{copy.kicker}</span>
          <h1 className="page-title-serif">{copy.title}</h1>
          <p className="page-subtitle">{copy.subtitle}</p>
        </div>
      </section>

      {/* Two Ways to Start */}
      <section className="editorial-section">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">{copy.waysKicker}</span>
              <h2 className="section-title-display">{copy.waysTitle}</h2>
            </div>
          </div>

          <div className="two-col-grid">
            {copy.ways.map((way) => (
              <div key={way.title} className="polished-surface-card">
                <h3 className="minimal-step-title">{way.title}</h3>
                <p className="minimal-step-body">{way.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Quick Quote Brief */}
      <section className="editorial-section editorial-section--tinted">
        <div className="page-wrap">
          <div className="custom-builder-split">
            <div className="custom-builder-intro">
              <span className="section-kicker">{copy.builderKicker}</span>
              <h2 className="section-title-display">{copy.builderTitle}</h2>
              <p className="page-subtitle">{copy.builderSub}</p>

              <div className="custom-builder-photo">
                <SmartImage src="/images/hero-credenza.jpg" alt="Custom Solid Teak Credenza" priority />
              </div>
            </div>

            <form className="custom-brief-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label className="form-label">{copy.fieldRoom}</label>
                <div className="filter-pills-row">
                  {categories.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      className={`filter-pill ${room === cat.slug ? 'is-active' : ''}`}
                      onClick={() => setRoom(cat.slug)}
                    >
                      {cat.name[lang] || cat.name.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="custom-piece" className="form-label">
                  {copy.fieldType}
                </label>
                <input
                  id="custom-piece"
                  type="text"
                  className="clean-input"
                  value={pieceType}
                  onChange={(e) => setPieceType(e.target.value)}
                  placeholder={copy.fieldTypePlaceholder}
                />
              </div>

              <div className="form-field">
                <label htmlFor="custom-dims" className="form-label">
                  {copy.fieldDims}
                </label>
                <input
                  id="custom-dims"
                  type="text"
                  className="clean-input"
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  placeholder={copy.fieldDimsPlaceholder}
                />
              </div>

              <div className="form-field">
                <label className="form-label">
                  {copy.fieldFinish} — <strong>{selectedFinish.name}</strong>
                </label>
                <div className="pdp-swatch-grid">
                  {FINISH_SWATCHES.map((swatch) => (
                    <button
                      key={swatch.id}
                      type="button"
                      className={`pdp-swatch-tile ${finishId === swatch.id ? 'is-active' : ''}`}
                      onClick={() => setFinishId(swatch.id)}
                    >
                      <span
                        className="pdp-swatch-block"
                        style={{ background: swatch.grain || swatch.hex }}
                      />
                      <span className="pdp-swatch-name">{swatch.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="custom-notes" className="form-label">
                  {copy.fieldNotes}
                </label>
                <textarea
                  id="custom-notes"
                  rows={3}
                  className="clean-input clean-textarea"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={copy.fieldNotesPlaceholder}
                />
              </div>

              <button type="submit" className="btn-primary custom-submit-btn">
                <span>{copy.submitBtn}</span>
                <ArrowUpRight size={15} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 4-Step Timeline + Good to Know Honesty Block */}
      <section className="editorial-section">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">
                {lang === 'id' ? 'Alur pengerjaan' : 'Timeline'}
              </span>
              <h2 className="section-title-display">{copy.stepsHeading}</h2>
            </div>
          </div>

          <div className="craft-princ-grid craft-princ-grid--4">
            {copy.steps.map((step, i) => (
              <div key={step.title} className="craft-princ-item">
                <span className="craft-princ-num" aria-hidden="true">
                  {i + 1}.
                </span>
                <div className="craft-princ-copy">
                  <h3 className="craft-princ-title">{step.title}</h3>
                  <p className="craft-princ-body">{step.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="honesty-note-strip">
            <span className="section-kicker">{copy.goodToKnowTitle}</span>
            <ul className="honesty-note-list">
              {copy.goodToKnowItems.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Made for Real Homes */}
      <section className="editorial-section">
        <div className="page-wrap">
          <div className="section-head">
            <div className="section-title-group">
              <span className="section-kicker">
                {lang === 'id' ? 'Contoh custom' : 'Examples'}
              </span>
              <h2 className="section-title-display">{copy.examplesHeading}</h2>
            </div>
          </div>

          <div className="card-grid">
            {copy.examples.map((ex) => (
              <article key={ex.title} className="product-card">
                <div className="card-media">
                  <SmartImage src={ex.image} alt={ex.title} />
                </div>
                <div className="card-body">
                  <h3 className="card-title">{ex.title}</h3>
                  <p className="example-spec-text">{ex.spec}</p>
                  <div className="card-meta-line">{ex.tag}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
