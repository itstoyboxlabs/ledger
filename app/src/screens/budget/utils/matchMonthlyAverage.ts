import { actualForBudgetRow } from '@/shared/utils/actualForBudgetRow'
import { getMonths } from '@/shared/utils/getMonths'
import { isMonthComplete } from '@/shared/utils/isMonthComplete'
import type { RowMatch } from '@/shared/types/RowMatch'

// What a match counted in a typical month: the average of the last three full months, to the nearest dollar.
// 0 when there is no full month yet.
export function matchMonthlyAverage(m: RowMatch | null | undefined): number {
  const months = getMonths().filter(isMonthComplete).slice(-3)
  if (months.length === 0 || !m) return 0
  const total = months.reduce((s, ym) => s + (actualForBudgetRow({ name: '', match: m }, ym) ?? 0), 0)
  return Math.round(total / months.length)
}
