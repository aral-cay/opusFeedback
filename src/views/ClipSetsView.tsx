import { useNavigate } from 'react-router-dom'
import { Badge } from '../components/ui/Badge'
import {
  clipSetListStatus,
  listRowStatusLabel,
  listRowStatusTone,
} from '../data/clipSetDisplay'
import { useFeedbackLoop } from '../context/FeedbackLoopContext'

function truncate(s: string, n: number) {
  if (s.length <= n) return s
  return `${s.slice(0, n)}…`
}

export function ClipSetsView() {
  const { clipSets, setSelectedId, selectedId, getDraft } = useFeedbackLoop()
  const navigate = useNavigate()

  return (
    <div className="view view--clip-list">
      <header className="clip-list-header">
        <h1 className="clip-list-header__title">All your clips</h1>
        <p className="clip-list-header__desc">
          Open one to compare options and send feedback.
        </p>
      </header>

      <ul className="clip-list" aria-label="Your clips">
        {clipSets.map((cs) => {
          const draft = getDraft(cs)
          const st = clipSetListStatus(cs, draft)
          return (
            <li key={cs.id}>
              <button
                type="button"
                className={`clip-list__row${
                  selectedId === cs.id ? ' clip-list__row--selected' : ''
                }`}
                onClick={() => {
                  setSelectedId(cs.id)
                  navigate(`/feedback/${cs.id}`)
                }}
              >
                <div className="clip-list__main">
                  <span className="clip-list__name">{cs.name}</span>
                  <span className="clip-list__meta">
                    {cs.sourceType}
                    <span className="clip-list__dot" aria-hidden>
                      ·
                    </span>
                    {truncate(cs.prompt, 56)}
                  </span>
                </div>
                <Badge tone={listRowStatusTone(st)}>
                  {listRowStatusLabel(st)}
                </Badge>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
