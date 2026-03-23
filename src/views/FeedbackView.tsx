import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FEEDBACK_TAGS } from '../data/feedbackTags'
import { ClipVariantCard } from '../components/review/ClipVariantCard'
import { useFeedbackLoop } from '../context/FeedbackLoopContext'
import type { FeedbackDraft, ThumbRating } from '../types/clipSet'

const EMPTY: FeedbackDraft = {
  bestVariantId: null,
  feedbackTagIds: [],
  note: '',
  variantThumbs: {},
  wouldPost: null,
  submitted: false,
}

const WOULD_POST_OPTIONS: { value: NonNullable<FeedbackDraft['wouldPost']>; label: string }[] =
  [
    { value: 'yes', label: "Yes, I'd post" },
    { value: 'maybe', label: 'Maybe after edits' },
    { value: 'no', label: "No, not these" },
  ]

export function FeedbackView() {
  const { id } = useParams<{ id: string }>()
  const { clipSets, selectedId, setSelectedId, getDraft, updateDraft } =
    useFeedbackLoop()

  const clipSet = useMemo(() => {
    if (id) return clipSets.find((c) => c.id === id)
    return clipSets.find((c) => c.id === selectedId) ?? clipSets[0]
  }, [clipSets, id, selectedId])

  useEffect(() => {
    if (id) setSelectedId(id)
  }, [id, setSelectedId])

  const draft = clipSet ? getDraft(clipSet) : EMPTY
  const submitted = draft.submitted

  const toggleTag = (tagId: string) => {
    if (!clipSet || submitted) return
    const set = new Set(draft.feedbackTagIds)
    if (set.has(tagId)) set.delete(tagId)
    else set.add(tagId)
    updateDraft(clipSet.id, { feedbackTagIds: [...set] })
  }

  const setThumb = (variantId: string, r: ThumbRating | null) => {
    if (!clipSet || submitted) return
    const next = { ...draft.variantThumbs }
    if (r === null) delete next[variantId]
    else next[variantId] = r
    updateDraft(clipSet.id, { variantThumbs: next })
  }

  if (!clipSet) {
    return (
      <div className="view">
        <h1 className="view__title">Not found</h1>
        <Link className="btn btn--invert" to="/feedback">
          Back
        </Link>
      </div>
    )
  }

  return (
    <div className="view view--feedback-flow">
      <header className="feedback-flow-header">
        <div className="feedback-flow-header__text">
          <h1 className="feedback-flow-header__title">{clipSet.name}</h1>
          <p className="feedback-flow-header__context">
            <span className="feedback-flow-header__from">{clipSet.sourceType}</span>
            <span className="feedback-flow-header__prompt">{clipSet.prompt}</span>
          </p>
        </div>
        <Link className="feedback-flow-header__link" to="/sets">
          All clips
        </Link>
      </header>

      {submitted && (
        <p className="feedback-success-banner" role="status">
          Thanks — we got your feedback and will use it on the next versions.
        </p>
      )}

      <ol className="feedback-steps" aria-label="Feedback steps">
        <li className="feedback-step">
          <div className="feedback-step__head">
            <span className="feedback-step__num">1</span>
            <div>
              <h2 className="feedback-step__title">Compare and pick the best</h2>
              <p className="feedback-step__lead">
                Watch the three options. Tap your favorite. Optional: thumbs on each
                clip.
              </p>
            </div>
          </div>
          <div className="bench-variant-row feedback-step__content">
            {clipSet.variants.map((v, i) => (
              <ClipVariantCard
                key={v.id}
                variant={v}
                variantIndex={i}
                selected={draft.bestVariantId === v.id}
                submitted={submitted}
                onSelect={() =>
                  updateDraft(clipSet.id, { bestVariantId: v.id })
                }
                thumb={draft.variantThumbs[v.id]}
                onThumb={(r) => setThumb(v.id, r)}
                thumbsDisabled={submitted}
              />
            ))}
          </div>
        </li>

        <li className="feedback-step">
          <div className="feedback-step__head">
            <span className="feedback-step__num">2</span>
            <div>
              <h2 className="feedback-step__title">Tag what felt off</h2>
              <p className="feedback-step__lead">
                Skip this if everything looked good. Otherwise tap what matches.
              </p>
            </div>
          </div>
          <div className="feedback-step__content">
            <div
              className="tag-picker tag-picker--compact"
              role="group"
              aria-label="What felt off"
            >
              {FEEDBACK_TAGS.map((t) => {
                const on = draft.feedbackTagIds.includes(t.id)
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`tag-chip ${on ? 'tag-chip--on' : ''}`}
                    aria-pressed={on}
                    disabled={submitted}
                    onClick={() => toggleTag(t.id)}
                  >
                    {on && <span className="tag-chip__dot" aria-hidden />}
                    {t.label}
                  </button>
                )
              })}
            </div>
            <label className="feedback-note-label" htmlFor="note">
              Anything else? (optional)
            </label>
            <textarea
              id="note"
              className="textarea textarea--feedback-note"
              rows={2}
              placeholder="e.g. I wanted more energy in the first second…"
              value={draft.note}
              disabled={submitted}
              onChange={(e) => updateDraft(clipSet.id, { note: e.target.value })}
            />
          </div>
        </li>

        <li className="feedback-step feedback-step--submit">
          <div className="feedback-step__head">
            <span className="feedback-step__num feedback-step__num--accent">3</span>
            <div>
              <h2 className="feedback-step__title">Send it to us</h2>
              <p className="feedback-step__lead">
                One last question, then you&apos;re done.
              </p>
            </div>
          </div>
          <div className="feedback-submit-panel">
            <p className="feedback-submit-panel__question">
              Would you post any of these?
            </p>
            <div className="would-post-row">
              {WOULD_POST_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  disabled={submitted}
                  className={`would-post-chip ${
                    draft.wouldPost === value ? 'would-post-chip--on' : ''
                  }`}
                  onClick={() => updateDraft(clipSet.id, { wouldPost: value })}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="feedback-submit-cta">
              <button
                type="button"
                className="feedback-submit-btn"
                disabled={submitted}
                onClick={() => updateDraft(clipSet.id, { submitted: true })}
              >
                <span className="feedback-submit-btn__label">Submit feedback</span>
                <span className="feedback-submit-btn__sub">
                  We read every response
                </span>
              </button>
            </div>
          </div>
        </li>
      </ol>
    </div>
  )
}
