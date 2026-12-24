import { useMemo, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Checkbox } from '@/shared/ui/primitives/checkbox'
import { Input } from '@/shared/ui/primitives/input'
import { Button } from '@/shared/ui/primitives/button'
import { actualForBudgetRow } from '@/shared/utils/actualForBudgetRow'
import { fmt0 } from '@/shared/utils/fmt0'
import { getMonths } from '@/shared/utils/getMonths'
import { monthLabel } from '@/shared/utils/monthLabel'
import { rowMatch } from '@/shared/utils/rowMatch'
import { cn } from '@/shared/utils/cn'
import { matchToPick } from '@/screens/budget/utils/matchToPick'
import { matchTree } from '@/screens/budget/utils/matchTree'
import { pickState } from '@/screens/budget/utils/pickState'
import { pickToMatch } from '@/screens/budget/utils/pickToMatch'
import { togglePick } from '@/screens/budget/utils/togglePick'
import type { MatchNode } from '@/screens/budget/types/MatchNode'
import type { BudgetRow } from '@/shared/types/BudgetRow'

type CountsTowardPickerProps = { row: BudgetRow; onChange: (patch: Partial<BudgetRow>) => void }

// Which spending a budget row counts toward its Actual: tick whole categories, one subcategory or single
// merchants. Until something is ticked here the row counts by name, which matches only when the row is named
// after a merchant or a category.
export function CountsTowardPicker({ row, onChange }: CountsTowardPickerProps) {
  const tree = useMemo(() => matchTree(), [])
  const [open, setOpen] = useState<Record<string, boolean>>({})
  const [query, setQuery] = useState('')
  const pick = matchToPick(rowMatch(row))
  const q = query.trim().toLowerCase()
  const has = (s: string) => q !== '' && s.toLowerCase().includes(q)
  const isOpen = (key: string) => (q !== '' ? true : !!open[key])
  const toggleOpen = (key: string) => setOpen((o) => ({ ...o, [key]: !o[key] }))

  const toggle = (node: MatchNode) => onChange({ match: pickToMatch(togglePick(pick, node)) })
  const check = (node: MatchNode) => {
    const s = pickState(pick, node, tree)
    // counted only because the category or subcategory above it is: change it there
    const inherited =
      s === 'on' &&
      (node.merchant != null ? !pick.merchants.includes(node.merchant) : node.sub != null && !pick.cats.some((c) => c.cat === node.cat && c.sub === node.sub))
    return (
      <Checkbox
        checked={s === 'on' ? true : s === 'some' ? 'indeterminate' : false}
        disabled={inherited}
        onCheckedChange={() => toggle(node)}
        aria-label={node.merchant ?? node.sub ?? node.cat}
      />
    )
  }

  const effective = rowMatch(row)
  const months = getMonths().slice(-3).reverse()
  const amounts = months.map((m) => ({ m, v: actualForBudgetRow(row, m) ?? 0 }))
  const countsNothing = !effective || (pick.cats.length === 0 && pick.merchants.length === 0)

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div className="text-[13px] font-medium">Counts toward</div>
        {row.match !== undefined && (
          <Button variant="ghost" size="sm" onClick={() => onChange({ match: undefined })}>
            Back to automatic
          </Button>
        )}
      </div>
      <p className="mt-1 text-[12px] text-[var(--text-muted)]">
        {row.match === undefined
          ? 'Automatic: it counts spending whose merchant or category has this row\'s name. Tick below to choose.'
          : 'Spending in what you tick counts toward this row in Compare to actual.'}
      </p>
      <Input className="mt-3" placeholder="Find a category or merchant" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Find a category or merchant" />
      <div className="mt-2 max-h-64 overflow-y-auto rounded-lg bg-[var(--surface-1)] p-1 ring-1 ring-[var(--ring)]">
        {tree.map((c) => {
          const catHit = has(c.cat)
          const subs = c.subs
            .map((s) => ({ ...s, subHit: has(s.sub), shown: s.merchants.filter((m) => catHit || has(s.sub) || has(m)) }))
            .filter((s) => q === '' || catHit || s.subHit || s.shown.length > 0)
          if (q !== '' && !catHit && subs.length === 0) return null
          return (
            <div key={c.cat}>
              <div className="flex items-center gap-2 rounded-md px-1.5 py-1 hover:bg-[var(--surface-2)]">
                <button type="button" className="text-[var(--text-muted)]" onClick={() => toggleOpen(c.cat)} aria-label={`${isOpen(c.cat) ? 'Collapse' : 'Expand'} ${c.cat}`}>
                  <ChevronRight className={cn('size-4 transition-transform', isOpen(c.cat) && 'rotate-90')} />
                </button>
                {check({ cat: c.cat })}
                <span className="text-[13px] font-medium">{c.cat}</span>
              </div>
              {isOpen(c.cat) &&
                subs.map((s) => (
                  <div key={s.sub} className="ml-6">
                    <div className="flex items-center gap-2 rounded-md px-1.5 py-1 hover:bg-[var(--surface-2)]">
                      <button type="button" className="text-[var(--text-muted)]" onClick={() => toggleOpen(`${c.cat}/${s.sub}`)} aria-label={`${isOpen(`${c.cat}/${s.sub}`) ? 'Collapse' : 'Expand'} ${s.sub}`}>
                        <ChevronRight className={cn('size-4 transition-transform', isOpen(`${c.cat}/${s.sub}`) && 'rotate-90')} />
                      </button>
                      {check({ cat: c.cat, sub: s.sub })}
                      <span className="text-[13px]">{s.sub}</span>
                    </div>
                    {isOpen(`${c.cat}/${s.sub}`) &&
                      (q === '' ? s.merchants : s.shown).map((m) => (
                        <div key={m} className="ml-6 flex items-center gap-2 rounded-md px-1.5 py-1 hover:bg-[var(--surface-2)]">
                          {check({ cat: c.cat, sub: s.sub, merchant: m })}
                          <span className="text-[13px] text-[var(--text-secondary)]">{m}</span>
                        </div>
                      ))}
                  </div>
                ))}
            </div>
          )
        })}
      </div>
      <div className="mt-2 text-[12px]" style={{ color: countsNothing ? 'var(--bad)' : 'var(--text-secondary)' }}>
        {countsNothing ? (
          'Nothing counts toward this row yet, so its Actual shows a dash.'
        ) : (
          <>
            Counts {amounts.map((a, i) => (
              <span key={a.m} className="tnum">
                {i > 0 && ' · '}
                {monthLabel(a.m).split(' ')[0]} {fmt0(a.v)}
              </span>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
