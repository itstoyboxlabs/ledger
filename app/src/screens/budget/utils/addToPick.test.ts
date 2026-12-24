import { addToPick } from './addToPick'

const empty = { cats: [], merchants: [] }

describe('addToPick', () => {
  it('adds a merchant once', () => {
    const p = addToPick(empty, { cat: 'F', sub: 'S', merchant: 'M' })
    expect(p.merchants).toEqual(['M'])
    expect(addToPick(p, { cat: 'F', sub: 'S', merchant: 'M' })).toBe(p)
  })
  it('adds a subcategory once and not under a category that is already counted', () => {
    const p = addToPick(empty, { cat: 'F', sub: 'S' })
    expect(p.cats).toEqual([{ cat: 'F', sub: 'S' }])
    expect(addToPick(p, { cat: 'F', sub: 'S' })).toBe(p)
    const whole = { cats: [{ cat: 'F' }], merchants: [] }
    expect(addToPick(whole, { cat: 'F', sub: 'S' })).toBe(whole)
  })
  it('a whole category replaces its single subcategories', () => {
    const p = { cats: [{ cat: 'F', sub: 'S' }, { cat: 'G', sub: 'T' }], merchants: [] }
    expect(addToPick(p, { cat: 'F' }).cats).toEqual([{ cat: 'G', sub: 'T' }, { cat: 'F' }])
  })
})
