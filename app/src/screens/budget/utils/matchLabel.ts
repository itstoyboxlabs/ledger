import { matchToPick } from '@/screens/budget/utils/matchToPick'
import type { RowMatch } from '@/shared/types/RowMatch'

// A short name for what a match counts, to suggest as a row's name: "Uber Eats", "Uber Eats + Groceries",
// "Uber Eats + 2 more". Empty when nothing is picked.
export function matchLabel(m: RowMatch | null | undefined): string {
  const p = matchToPick(m)
  const names = [...p.cats.map((c) => c.sub ?? c.cat), ...p.merchants]
  if (names.length <= 2) return names.join(' + ')
  return `${names[0]} + ${names.length - 1} more`
}
