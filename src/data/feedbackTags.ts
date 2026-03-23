export interface FeedbackTagDef {
  id: string
  label: string
}

export const FEEDBACK_TAGS: FeedbackTagDef[] = [
  { id: 'wrong-moment', label: 'Wrong moment' },
  { id: 'weak-hook', label: 'Weak hook' },
  { id: 'too-long', label: 'Too long' },
  { id: 'bad-crop', label: 'Bad crop' },
  { id: 'captions-off', label: 'Captions off' },
  { id: 'low-energy', label: 'Low energy' },
  { id: 'not-what-asked', label: 'Not what I asked' },
  { id: 'repetitive', label: 'Repetitive' },
  { id: 'would-not-post', label: 'Would not post' },
  { id: 'needs-trimming', label: 'Needs trimming' },
]
