import { useEffect, useRef, useState } from 'react'
import { cn } from '@/shared/utils/cn'
import { Label } from '@/shared/ui/primitives/label'
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/primitives/tabs'
import { Input } from '@/shared/ui/primitives/input'
import { fmt0 } from '@/shared/utils/fmt0'
import { Button } from '@/shared/ui/primitives/button'
import { Modal } from '@/shared/ui/Modal'
import { CountsTowardPicker } from '@/screens/budget/ui/CountsTowardPicker'
import { SubItemsEditor } from '@/screens/budget/ui/SubItemsEditor'
import { matchLabel } from '@/screens/budget/utils/matchLabel'
import { matchUsualAmount } from '@/screens/budget/utils/matchUsualAmount'
import type { RowMatch } from '@/shared/types/RowMatch'
import { blankItem } from '@/screens/budget/utils/blankItem'
import type { BudgetRow } from '@/shared/types/BudgetRow'
import type { SubItem } from '@/shared/types/SubItem'
import type { BudgetRowType } from '@/shared/enums/BudgetRowType'
import type { BudgetRowSource } from '@/shared/enums/BudgetRowSource'
import { itemsTotal } from '@/shared/utils/itemsTotal'

type AddRowModalProps = {
  // start from spending picked elsewhere, like a Not budgeted line
  initial?: { match: RowMatch; section: BudgetRowSource }
  onAdd: (row: Omit<BudgetRow, 'id'>) => void
  onClose: () => void
}

export function AddRowModal({ initial, onAdd, onClose }: AddRowModalProps) {
  const [name, setName] = useState(() => (initial ? matchLabel(initial.match) : ''))
  const [amount, setAmount] = useState(() => {
    const usual = initial ? matchUsualAmount(initial.match, initial.section) : 0
    return usual > 0 ? String(usual) : ''
  })
  const [type, setType] = useState<BudgetRowType>('simple') // simple | breakdown
  const [items, setItems] = useState<SubItem[]>(() => [blankItem()])
  const [section, setSection] = useState<BudgetRowSource>(initial?.section ?? 'manual') // manual | subscription
  const [match, setMatch] = useState<RowMatch | null | undefined>(initial?.match)
  // once you type a name or an amount yourself, picking spending no longer overwrites it
  const [nameEdited, setNameEdited] = useState(false)
  const [amountEdited, setAmountEdited] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    nameRef.current?.focus()
  }, [])

  const stack = type === 'breakdown'
  // picking what the row counts suggests its name and its usual amount, unless you typed your own
  const onPick = (patch: Partial<BudgetRow>) => {
    if (!('match' in patch)) return
    const next = patch.match
    setMatch(next)
    if (next === undefined) return
    if (!nameEdited) setName(matchLabel(next))
    if (!amountEdited && !stack) {
      // a subscription is billed the same each time, so it takes its latest charge. Other spending takes a usual month.
      const usual = matchUsualAmount(next, section)
      setAmount(usual > 0 ? String(usual) : '')
    }
  }
  const submit = () => {
    if (!name.trim()) return
    onAdd({
      name: name.trim(),
      amount: stack ? itemsTotal(items) : parseFloat(amount) || 0,
      source: stack ? 'manual' : section,
      type,
      ...(stack ? { items } : {}),
      ...(match !== undefined ? { match } : {}),
    })
    onClose()
  }

  return (
    <Modal onClose={() => onClose()} title="Add expense" className={cn('show-spinners max-h-[90vh] overflow-y-auto p-5', 'max-w-[540px]')}>
        <Label className="mt-4 block text-[12px] text-[var(--text-muted)]">
          Type
        </Label>
        <Tabs value={type} onValueChange={(v) => setType(v as BudgetRowType)} className="mt-1.5">
          <TabsList className="w-full">
            <TabsTrigger value="simple" className="py-1.5 text-[13px]">Simple</TabsTrigger>
            <TabsTrigger value="breakdown" className="py-1.5 text-[13px]">Stack with sub items</TabsTrigger>
          </TabsList>
        </Tabs>
        <p className="mt-1.5 text-[12px] text-[var(--text-muted)]">
          {stack ? 'A row built from sub items, like each thing you buy. The amount is their sum.' : 'Choose what it counts and it fills in the name and amount. You can change both.'}
        </p>

        {!stack && (
          <>
            <Label className="mt-4 block text-[12px] text-[var(--text-muted)]">
              Section
            </Label>
            <Tabs value={section} onValueChange={(v) => setSection(v as BudgetRowSource)} className="mt-1.5">
              <TabsList className="w-full">
                <TabsTrigger value="manual" className="py-1.5 text-[13px]">Expenses</TabsTrigger>
                <TabsTrigger value="subscription" className="py-1.5 text-[13px]">Subscriptions</TabsTrigger>
              </TabsList>
            </Tabs>
          </>
        )}

        <div className="mt-4">
            <CountsTowardPicker
              row={{ id: 'new', name: name.trim(), amount: 0, type: 'simple', source: stack ? 'manual' : section, ...(match !== undefined ? { match } : {}) }}
              onChange={onPick}
            />
          </div>

        <Label className="mt-4 block text-[12px] text-[var(--text-muted)]">
          Name
        </Label>
        <Input
          ref={nameRef}
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setNameEdited(e.target.value !== '')
          }}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="e.g. Gym membership"
          className="mt-1.5"
        />

        {stack && (
          <div className="mt-4">
            <SubItemsEditor items={items} setItems={setItems} />
          </div>
        )}

        {!stack && (
          <>
            <Label className="mt-4 block text-[12px] text-[var(--text-muted)]">
              Amount / month
            </Label>
            <Input
              type="number"
              step="1"
              min="0"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value)
                setAmountEdited(e.target.value !== '')
              }}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              placeholder="0.00"
              className="mt-1.5 tnum"
            />
          </>
        )}

        <div className="mt-5 flex items-end justify-between gap-2">
          {stack ? (
            <div>
              <div className="text-[12px] text-[var(--text-secondary)]">{items.length} sub {items.length === 1 ? 'item' : 'items'}</div>
              <div className="text-[22px] font-bold tracking-tight tnum">
                {fmt0(itemsTotal(items))}
                <span className="ml-1.5 text-[13px] font-medium text-[var(--text-secondary)]">a month</span>
              </div>
            </div>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button onClick={submit} disabled={!name.trim()}>Add</Button>
          </div>
        </div>
    </Modal>
  )
}
