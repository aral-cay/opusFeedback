import type { ClipSet, FeedbackDraft } from '../types/clipSet'

export type ListStatus = 'ready' | 'needs_input' | 'sent'

function tagsEqual(a: string[], b: string[]) {
  if (a.length !== b.length) return false
  const sa = [...a].sort()
  const sb = [...b].sort()
  return sa.every((v, i) => v === sb[i])
}

function draftHasProgress(draft: FeedbackDraft, baselineTagIds: string[]): boolean {
  if (draft.wouldPost != null) return true
  if (draft.note.trim().length > 0) return true
  if (Object.keys(draft.variantThumbs).length > 0) return true
  if (!tagsEqual(draft.feedbackTagIds, baselineTagIds)) return true
  return false
}

export function clipSetListStatus(
  _set: ClipSet,
  draft: FeedbackDraft
): ListStatus {
  if (draft.submitted) return 'sent'
  if (draftHasProgress(draft, _set.baselineFeedbackTagIds)) return 'needs_input'
  return 'ready'
}

/** Single friendly line for the lightweight list */
export function listRowStatusLabel(s: ListStatus): string {
  switch (s) {
    case 'ready':
      return 'Waiting for you'
    case 'needs_input':
      return 'Draft saved'
    case 'sent':
      return 'Thanks — got it'
  }
}

export function listRowStatusTone(
  s: ListStatus
): 'success' | 'warning' | 'neutral' {
  if (s === 'sent') return 'success'
  if (s === 'needs_input') return 'warning'
  return 'neutral'
}
