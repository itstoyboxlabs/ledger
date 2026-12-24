import type { MatchNode } from '@/screens/budget/types/MatchNode'
import type { MatchPick } from '@/screens/budget/types/MatchPick'

// Adds one spot in the tree to what a row counts. Never removes anything the row already counts: a merchant or
// subcategory already covered stays as it is, and a whole category replaces the single subcategories of it.
export function addToPick(p: MatchPick, node: MatchNode): MatchPick {
  if (node.merchant != null) {
    return p.merchants.includes(node.merchant) ? p : { ...p, merchants: [...p.merchants, node.merchant] }
  }
  if (p.cats.some((c) => c.cat === node.cat && c.sub == null)) return p
  if (node.sub != null) {
    return p.cats.some((c) => c.cat === node.cat && c.sub === node.sub) ? p : { ...p, cats: [...p.cats, { cat: node.cat, sub: node.sub }] }
  }
  return { ...p, cats: [...p.cats.filter((c) => c.cat !== node.cat), { cat: node.cat }] }
}
