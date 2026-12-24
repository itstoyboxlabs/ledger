import type { MatchTreeSub } from '@/screens/budget/types/MatchTreeSub'

// One category with its subcategories.
export interface MatchTreeCat {
  cat: string
  subs: MatchTreeSub[]
}
