export type ThumbRating = 'up' | 'down'

export interface VariantScores {
  hook: number
  promptFit: number
  publishReady: number
}

export interface ClipVariant {
  id: string
  durationSec: number
  aspectRatio: string
  scores: VariantScores
  frameColor: string
  /** Short note under the preview */
  summary: string
}

export interface ClipSet {
  id: string
  name: string
  sourceType: string
  prompt: string
  variants: ClipVariant[]
  baselineFeedbackTagIds: string[]
}

export type WouldPost = 'yes' | 'maybe' | 'no'

export interface FeedbackDraft {
  bestVariantId: string | null
  feedbackTagIds: string[]
  note: string
  /** Per-clip quick reaction */
  variantThumbs: Partial<Record<string, ThumbRating>>
  wouldPost: WouldPost | null
  submitted: boolean
}
