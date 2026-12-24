import { togglePick } from './togglePick'

const empty = { cats: [], merchants: [] }

describe('togglePick', () => {
  it('ticks and unticks a merchant', () => {
    const on = togglePick(empty, { cat: 'F', sub: 'S', merchant: 'M' })
    expect(on.merchants).toEqual(['M'])
    expect(togglePick(on, { cat: 'F', sub: 'S', merchant: 'M' }).merchants).toEqual([])
  })
  it('ticks and unticks a subcategory', () => {
    const on = togglePick(empty, { cat: 'F', sub: 'S' })
    expect(on.cats).toEqual([{ cat: 'F', sub: 'S' }])
    expect(togglePick(on, { cat: 'F', sub: 'S' }).cats).toEqual([])
  })
  it('a whole category replaces the single subcategories of it', () => {
    const subs = { cats: [{ cat: 'F', sub: 'S' }, { cat: 'G', sub: 'T' }], merchants: [] }
    expect(togglePick(subs, { cat: 'F' }).cats).toEqual([{ cat: 'G', sub: 'T' }, { cat: 'F' }])
  })
})
