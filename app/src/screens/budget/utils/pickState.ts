import type { MatchNode } from '@/screens/budget/types/MatchNode'
import type { MatchPick } from '@/screens/budget/types/MatchPick'
import type { MatchTreeCat } from '@/screens/budget/types/MatchTreeCat'

// Whether a spot in the tree is counted ('on'), has something counted below it ('some') or is not counted ('off').
// A spot is also on when the category or subcategory above it is.
export function pickState(p: MatchPick, node: MatchNode, tree: MatchTreeCat[]): 'on' | 'some' | 'off' {
  const catOn = p.cats.some((c) => c.cat === node.cat && c.sub == null)
  if (catOn) return 'on'
  const subOn = (sub: string) => p.cats.some((c) => c.cat === node.cat && c.sub === sub)
  if (node.merchant != null) {
    if (node.sub != null && subOn(node.sub)) return 'on'
    return p.merchants.includes(node.merchant) ? 'on' : 'off'
  }
  const cat = tree.find((c) => c.cat === node.cat)
  if (node.sub != null) {
    if (subOn(node.sub)) return 'on'
    const sub = cat?.subs.find((s) => s.sub === node.sub)
    return sub?.merchants.some((m) => p.merchants.includes(m)) ? 'some' : 'off'
  }
  const anySub = p.cats.some((c) => c.cat === node.cat)
  const anyMerchant = cat?.subs.some((s) => s.merchants.some((m) => p.merchants.includes(m)))
  return anySub || anyMerchant ? 'some' : 'off'
}
