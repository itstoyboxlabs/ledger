import type { MatchNode } from '@/screens/budget/types/MatchNode'
import type { MatchPick } from '@/screens/budget/types/MatchPick'

// Ticks or unticks one spot in the tree. Ticking a whole category drops the single subcategories of it that were
// ticked before, since the category now covers them.
export function togglePick(p: MatchPick, node: MatchNode): MatchPick {
  if (node.merchant != null) {
    const has = p.merchants.includes(node.merchant)
    return { ...p, merchants: has ? p.merchants.filter((m) => m !== node.merchant) : [...p.merchants, node.merchant] }
  }
  const same = (c: { cat: string; sub?: string }) => c.cat === node.cat && c.sub === node.sub
  if (p.cats.some(same)) return { ...p, cats: p.cats.filter((c) => !same(c)) }
  const kept = node.sub == null ? p.cats.filter((c) => c.cat !== node.cat) : p.cats
  return { ...p, cats: [...kept, node.sub == null ? { cat: node.cat } : { cat: node.cat, sub: node.sub }] }
}
