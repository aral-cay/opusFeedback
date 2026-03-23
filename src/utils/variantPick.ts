import type { ClipVariant } from '../types/clipSet'

export function pickBestVariantId(variants: ClipVariant[]): string | null {
  if (variants.length === 0) return null
  let bestId = variants[0].id
  let bestSum = -1
  for (const v of variants) {
    const s = v.scores.hook + v.scores.promptFit + v.scores.publishReady
    if (s > bestSum) {
      bestSum = s
      bestId = v.id
    }
  }
  return bestId
}
