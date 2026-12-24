import { matchToPick } from './matchToPick'

describe('matchToPick', () => {
  it('ignores a blank merchant', () => {
    expect(matchToPick({ merchant: '' })).toEqual({ cats: [], merchants: [] })
  })
  it('is empty for no match', () => {
    expect(matchToPick(null)).toEqual({ cats: [], merchants: [] })
    expect(matchToPick(undefined)).toEqual({ cats: [], merchants: [] })
  })
  it('reads a single merchant and merchants together', () => {
    expect(matchToPick({ merchant: 'A', merchants: ['A', 'B'] })).toEqual({ cats: [], merchants: ['A', 'B'] })
  })
  it('reads a category, a subcategory and a list', () => {
    expect(matchToPick({ cat: 'Food' })).toEqual({ cats: [{ cat: 'Food' }], merchants: [] })
    expect(matchToPick({ cat: 'Food', sub: 'Groceries' })).toEqual({ cats: [{ cat: 'Food', sub: 'Groceries' }], merchants: [] })
    expect(matchToPick({ cats: [{ cat: 'A' }, { cat: 'B', sub: 'x' }] }).cats).toHaveLength(2)
  })
})
