import type { BudgetRow } from '@/shared/types/BudgetRow'

// Moves one row to where another sits: dragged down it lands after that row, dragged up it lands before it.
// Rows that are not in the list leave it as it was.
export function moveRow(rows: BudgetRow[], fromId: string, toId: string): BudgetRow[] {
  const from = rows.findIndex((r) => r.id === fromId)
  const to = rows.findIndex((r) => r.id === toId)
  if (from < 0 || to < 0 || from === to) return rows
  const next = [...rows]
  const [moved] = next.splice(from, 1)
  next.splice(to, 0, moved)
  return next
}
