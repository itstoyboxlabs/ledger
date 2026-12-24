import { Plus } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/shared/ui/primitives/dropdown-menu'
import { Button } from '@/shared/ui/primitives/button'
import type { AssignChoice } from '@/screens/budget/types/AssignChoice'
import type { BudgetRow } from '@/shared/types/BudgetRow'

type AssignMenuProps = { rows: BudgetRow[]; what: string; onChoose: (choice: AssignChoice) => void }

// The Assign button on a Not budgeted line: send it to one of your rows, or start a new expense or subscription
// from it. `what` names the line, for the button's label.
export function AssignMenu({ rows, what, onChoose }: AssignMenuProps) {
  const byName = (a: BudgetRow, b: BudgetRow) => a.name.localeCompare(b.name)
  const expenses = rows.filter((r) => r.source !== 'subscription').sort(byName)
  const subs = rows.filter((r) => r.source === 'subscription').sort(byName)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" aria-label={`Assign ${what}`} onClick={(e) => e.stopPropagation()} className="h-6 px-2 text-[12px] text-[var(--text-muted)] hover:text-white">
          Assign
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-80 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <DropdownMenuLabel>Count {what} toward</DropdownMenuLabel>
        {expenses.map((r) => (
          <DropdownMenuItem key={r.id} onSelect={() => onChoose({ rowId: r.id })}>
            {r.name}
          </DropdownMenuItem>
        ))}
        {subs.length > 0 && <DropdownMenuSeparator />}
        {subs.map((r) => (
          <DropdownMenuItem key={r.id} onSelect={() => onChoose({ rowId: r.id })}>
            {r.name}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => onChoose({ newRow: 'manual' })}>
          <Plus className="size-3.5" /> New expense
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => onChoose({ newRow: 'subscription' })}>
          <Plus className="size-3.5" /> New subscription
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
