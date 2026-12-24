import type { BudgetRow } from '@/shared/types/BudgetRow'
import type { Subscription } from '@/shared/types/Subscription'

// Is a subscription row still using the amount you typed? Yes until the statements show a charge newer than the
// one that was the latest when you typed it. Then the row follows the statements again by itself.
export function subOverrideActive(row: Pick<BudgetRow, 'override'>, sub: Pick<Subscription, 'lastSeen'> | undefined): boolean {
  if (!row.override) return false
  if (!sub) return true
  return sub.lastSeen <= row.override.after
}
