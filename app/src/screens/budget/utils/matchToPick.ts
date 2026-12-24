import type { MatchPick } from '@/screens/budget/types/MatchPick'
import type { RowMatch } from '@/shared/types/RowMatch'

// A row's saved match as plain lists. Missing or null is an empty pick.
export function matchToPick(m: RowMatch | null | undefined): MatchPick {
  const merchants = [...(m?.merchant != null ? [m.merchant] : []), ...(m?.merchants ?? [])]
  const cats = [...(m?.cat != null ? [{ cat: m.cat, ...(m.sub != null ? { sub: m.sub } : {}) }] : []), ...(m?.cats ?? [])]
  // a blank name is not a merchant (a new subscription row matches its own name, which starts empty)
  return { cats, merchants: [...new Set(merchants)].filter((x) => x.trim() !== '') }
}
