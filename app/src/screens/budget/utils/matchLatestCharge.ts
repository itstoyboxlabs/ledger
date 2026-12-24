import { getAllTxns } from '@/shared/utils/getAllTxns'
import { txnMatches } from '@/shared/utils/txnMatches'
import type { RowMatch } from '@/shared/types/RowMatch'

// What a match last charged: the newest charge of each merchant it covers, added up. This is the usual amount of
// a subscription, which is billed the same every month. 0 when nothing matches.
export function matchLatestCharge(m: RowMatch | null | undefined): number {
  if (!m) return 0
  const latest = new Map<string, { date: string; amount: number }>()
  for (const t of getAllTxns()) {
    if (t.kind !== 'expense' || !txnMatches(t, m)) continue
    const key = t.merchant ?? t.desc ?? ""
    const seen = latest.get(key)
    if (!seen || t.date > seen.date) latest.set(key, { date: t.date, amount: t.amount })
  }
  return Math.round([...latest.values()].reduce((s, x) => s + x.amount, 0) * 100) / 100
}
