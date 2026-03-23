import type { ClipVariant, ThumbRating } from '../../types/clipSet'

function letter(i: number) {
  return String.fromCharCode(65 + i)
}

function formatDuration(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function ClipVariantCard({
  variant,
  variantIndex,
  selected,
  onSelect,
  thumb,
  onThumb,
  thumbsDisabled,
  submitted,
}: {
  variant: ClipVariant
  variantIndex: number
  selected: boolean
  onSelect: () => void
  thumb: ThumbRating | undefined
  onThumb: (r: ThumbRating | null) => void
  thumbsDisabled?: boolean
  submitted?: boolean
}) {
  const ar = variant.aspectRatio.replace(':', ' / ')
  const locked = submitted || thumbsDisabled

  return (
    <div
      className={`bench-card bench-card--interactive ${selected ? 'bench-card--selected' : ''} ${locked ? 'bench-card--locked' : ''}`}
      role="button"
      tabIndex={locked ? -1 : 0}
      onClick={() => {
        if (locked) return
        onSelect()
      }}
      onKeyDown={(e) => {
        if (locked) return
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
    >
      <div className="bench-card__head">
        <span className="bench-card__letter">{letter(variantIndex)}</span>
        {selected && (
          <span className="bench-card__pick" aria-label="Your favorite clip">
            Your pick
          </span>
        )}
      </div>
      <div className="bench-thumb" style={{ aspectRatio: ar }}>
        <div
          className="bench-thumb__base"
          style={{ backgroundColor: variant.frameColor }}
        />
        <div className="bench-thumb__gradient" aria-hidden />
        <div className="bench-thumb__vignette" aria-hidden />
        <span className="bench-thumb__dur">{formatDuration(variant.durationSec)}</span>
        <span className="bench-thumb__ratio">{variant.aspectRatio}</span>
        <div className="bench-thumb__play" aria-hidden>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="11" fill="rgba(0,0,0,0.45)" />
            <path
              d="M10 8.5v7l6-3.5-6-3.5z"
              fill="rgba(255,255,255,0.95)"
            />
          </svg>
        </div>
      </div>
      <p className="bench-card__eval">{variant.summary}</p>
      <div
        className="variant-thumbs"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <span className="variant-thumbs__label">Quick take</span>
        <div className="variant-thumbs__btns">
          <button
            type="button"
            className={`thumb-btn ${thumb === 'up' ? 'thumb-btn--on' : ''}`}
            disabled={thumbsDisabled}
            aria-pressed={thumb === 'up'}
            aria-label="Thumbs up"
            onClick={() => onThumb(thumb === 'up' ? null : 'up')}
          >
            👍
          </button>
          <button
            type="button"
            className={`thumb-btn ${thumb === 'down' ? 'thumb-btn--on' : ''}`}
            disabled={thumbsDisabled}
            aria-pressed={thumb === 'down'}
            aria-label="Thumbs down"
            onClick={() => onThumb(thumb === 'down' ? null : 'down')}
          >
            👎
          </button>
        </div>
      </div>
    </div>
  )
}
