import { Plus } from 'lucide-react'
import { Icon } from '@/shared/ui/Icon'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/shared/ui/primitives/dropdown-menu'
import { Button } from '@/shared/ui/primitives/button'
import type { AssignChoice } from '@/screens/budget/types/AssignChoice'
import type { BudgetRow } from '@/shared/types/BudgetRow'

type AssignMenuProps = { rows: BudgetRow[]; what: string; onChoose: (choice: AssignChoice) => void }

// The edit button next to a Not budgeted line's name: send it to one of your rows, or start a new expense or subscription
// from it. `what` names the line, for the button's label.
export function AssignMenu({ rows, what, onChoose }: AssignMenuProps) {
  const byName = (a: BudgetRow, b: BudgetRow) => a.name.localeCompare(b.name)
  const expenses = rows.filter((r) => r.source !== 'subscription').sort(byName)
  const subs = rows.filter((r) => r.source === 'subscription').sort(byName)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={`Assign ${what}`}
          title="Count this toward one of your rows"
          onClick={(e) => e.stopPropagation()}
          className="text-[var(--text-secondary)] hover:text-white"
        >
          <Icon name="pencil" size={14} />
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
