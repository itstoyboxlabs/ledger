import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/primitives/tabs'
import { Input } from '@/shared/ui/primitives/input'
import { fmt0 } from '@/shared/utils/fmt0'
import { getSubscriptions } from '@/shared/utils/getSubscriptions'
import { liveSubAmount } from '@/shared/utils/liveSubAmount'
import { subOverrideActive } from '@/shared/utils/subOverrideActive'
import type { BudgetRow } from '@/shared/types/BudgetRow'

type SubAmountEditorProps = { row: BudgetRow; onChange: (patch: Partial<BudgetRow>) => void }

const dayLabel = (ymd: string) => new Date(`${ymd}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

// A subscription's monthly amount: automatic (the latest charge on your statements) or one you type for now.
export function SubAmountEditor({ row, onChange }: SubAmountEditorProps) {
  const sub = getSubscriptions().find((s) => s.name === row.name)
  const auto = liveSubAmount({ ...row, override: undefined })
  const own = subOverrideActive(row, sub)
  const after = sub?.lastSeen ?? ''
  return (
    <div>
      <div className="text-[13px] font-medium">Amount a month</div>
      <Tabs
        value={own ? 'own' : 'auto'}
        onValueChange={(v) => onChange({ override: v === 'own' ? { amount: row.override?.amount ?? auto, after } : undefined })}
        className="mt-2"
      >
        <TabsList className="w-full">
          <TabsTrigger value="auto" className="py-1.5 text-[13px]">Automatic</TabsTrigger>
          <TabsTrigger value="own" className="py-1.5 text-[13px]">My own amount</TabsTrigger>
        </TabsList>
      </Tabs>
      {own ? (
        <Input
          type="number"
          min="0"
          step="1"
          aria-label="Your amount a month"
          value={row.override?.amount ?? ''}
          onChange={(e) => onChange({ override: { amount: parseFloat(e.target.value) || 0, after } })}
          className="mt-2 tnum"
        />
      ) : (
        <div className="mt-2 text-[22px] font-bold tracking-tight tnum">{fmt0(auto)}</div>
      )}
      <p className="mt-1.5 text-[12px] text-[var(--text-muted)]">
        {own
          ? 'Used until a newer charge shows up on a statement, then it goes back to automatic on its own.'
          : `Follows the latest charge on your statements${sub ? ` (last seen ${dayLabel(sub.lastSeen)})` : ''}. If the price changes, it updates by itself once the new charge is on a statement. To plan for a change before it bills, use your own amount.`}
      </p>
    </div>
  )
}
