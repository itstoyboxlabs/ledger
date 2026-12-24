import { matchLatestCharge } from '@/screens/budget/utils/matchLatestCharge'
import { matchMonthlyAverage } from '@/screens/budget/utils/matchMonthlyAverage'
import type { RowMatch } from '@/shared/types/RowMatch'

// The amount to suggest for a new row that counts a match: a subscription takes its latest charge, since it is
// billed the same each time, and other spending takes a usual month.
export function matchUsualAmount(m: RowMatch | null | undefined, section: 'manual' | 'subscription' | string): number {
  return section === 'subscription' ? matchLatestCharge(m) : matchMonthlyAverage(m)
}
