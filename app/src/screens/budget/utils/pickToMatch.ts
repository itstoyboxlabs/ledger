import type { MatchPick } from '@/screens/budget/types/MatchPick'
import type { RowMatch } from '@/shared/types/RowMatch'

// The lists back as a row's match. Nothing picked is null, which counts nothing toward Actual.
export function pickToMatch(p: MatchPick): RowMatch | null {
  if (p.cats.length === 0 && p.merchants.length === 0) return null
  return {
    ...(p.merchants.length > 0 ? { merchants: p.merchants } : {}),
    ...(p.cats.length > 0 ? { cats: p.cats } : {}),
  }
}
