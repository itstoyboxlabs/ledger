import { getAllTxns } from '@/shared/utils/getAllTxns'
import type { MatchTreeCat } from '@/screens/budget/types/MatchTreeCat'

// The categories, subcategories and merchants in the transactions, as a tree. Categories and subcategories are
// alphabetical. Merchants come biggest first, since those are the ones you are most likely to look for.
export function matchTree(): MatchTreeCat[] {
  const spend = new Map<string, number>()
  const cats = new Map<string, Map<string, Set<string>>>()
  for (const t of getAllTxns()) {
    if (!t.cat || !t.sub) continue
    if (!cats.has(t.cat)) cats.set(t.cat, new Map())
    const subs = cats.get(t.cat) as Map<string, Set<string>>
    if (!subs.has(t.sub)) subs.set(t.sub, new Set())
    if (t.merchant) {
      ;(subs.get(t.sub) as Set<string>).add(t.merchant)
      spend.set(`${t.cat}\u0000${t.sub}\u0000${t.merchant}`, (spend.get(`${t.cat}\u0000${t.sub}\u0000${t.merchant}`) ?? 0) + t.amount)
    }
  }
  return [...cats.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([cat, subs]) => ({
      cat,
      subs: [...subs.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([sub, merchants]) => ({
          sub,
          merchants: [...merchants].sort((a, b) => (spend.get(`${cat}\u0000${sub}\u0000${b}`) ?? 0) - (spend.get(`${cat}\u0000${sub}\u0000${a}`) ?? 0)),
        })),
    }))
}
