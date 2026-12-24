import { moveRow } from './moveRow'
import type { BudgetRow } from '@/shared/types/BudgetRow'

const r = (id: string): BudgetRow => ({ id, name: id, amount: 1, type: 'simple', source: 'manual' })
const ids = (rows: BudgetRow[]) => rows.map((x) => x.id).join('')

describe('moveRow', () => {
  const rows = ['a', 'b', 'c', 'd'].map(r)
  it('dragged down lands after the target', () => {
    expect(ids(moveRow(rows, 'a', 'c'))).toBe('bcad')
  })
  it('dragged up lands before the target', () => {
    expect(ids(moveRow(rows, 'd', 'b'))).toBe('adbc')
  })
  it('leaves the list alone for the same or an unknown row', () => {
    expect(moveRow(rows, 'a', 'a')).toBe(rows)
    expect(moveRow(rows, 'a', 'zzz')).toBe(rows)
  })
})
