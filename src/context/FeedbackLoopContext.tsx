import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { MOCK_CLIP_SETS } from '../data/mockClipSets'
import type { ClipSet, FeedbackDraft } from '../types/clipSet'
import { pickBestVariantId } from '../utils/variantPick'

interface FeedbackLoopState {
  clipSets: ClipSet[]
  drafts: Record<string, FeedbackDraft>
  selectedId: string | null
  setSelectedId: (id: string | null) => void
  getDraft: (set: ClipSet) => FeedbackDraft
  updateDraft: (setId: string, patch: Partial<FeedbackDraft>) => void
}

const FeedbackLoopContext = createContext<FeedbackLoopState | null>(null)

function emptyDraft(): FeedbackDraft {
  return {
    bestVariantId: null,
    feedbackTagIds: [],
    note: '',
    variantThumbs: {},
    wouldPost: null,
    submitted: false,
  }
}

function seedDraft(set: ClipSet): FeedbackDraft {
  return {
    ...emptyDraft(),
    bestVariantId: pickBestVariantId(set.variants),
    feedbackTagIds: [...set.baselineFeedbackTagIds],
  }
}

export function FeedbackLoopProvider({ children }: { children: ReactNode }) {
  const [clipSets] = useState<ClipSet[]>(() => [...MOCK_CLIP_SETS])
  const [drafts, setDrafts] = useState<Record<string, FeedbackDraft>>({})
  const [selectedId, setSelectedId] = useState<string | null>(
    MOCK_CLIP_SETS[0]?.id ?? null
  )

  const getDraft = useCallback(
    (set: ClipSet): FeedbackDraft => {
      const existing = drafts[set.id]
      if (existing) return existing
      return seedDraft(set)
    },
    [drafts]
  )

  const updateDraft = useCallback(
    (setId: string, patch: Partial<FeedbackDraft>) => {
      setDrafts((prev) => {
        const cs = clipSets.find((c) => c.id === setId)
        if (!cs) return prev
        const base = prev[setId] ?? seedDraft(cs)
        return { ...prev, [setId]: { ...base, ...patch } }
      })
    },
    [clipSets]
  )

  const value = useMemo(
    () => ({
      clipSets,
      drafts,
      selectedId,
      setSelectedId,
      getDraft,
      updateDraft,
    }),
    [clipSets, drafts, selectedId, getDraft, updateDraft]
  )

  return (
    <FeedbackLoopContext.Provider value={value}>
      {children}
    </FeedbackLoopContext.Provider>
  )
}

export function useFeedbackLoop(): FeedbackLoopState {
  const ctx = useContext(FeedbackLoopContext)
  if (!ctx)
    throw new Error('useFeedbackLoop must be used within FeedbackLoopProvider')
  return ctx
}
