import { matchLabel } from './matchLabel'

describe('matchLabel', () => {
  it('is empty for nothing', () => {
    expect(matchLabel(null)).toBe('')
    expect(matchLabel(undefined)).toBe('')
  })
  it('names one thing by its own name', () => {
    expect(matchLabel({ cats: [{ cat: 'Food', sub: 'Uber Eats' }] })).toBe('Uber Eats')
    expect(matchLabel({ cats: [{ cat: 'Food' }] })).toBe('Food')
    expect(matchLabel({ merchants: ['Cava'] })).toBe('Cava')
  })
  it('joins two and counts more than two', () => {
    expect(matchLabel({ cats: [{ cat: 'Food', sub: 'Uber Eats' }], merchants: ['Cava'] })).toBe('Uber Eats + Cava')
    expect(matchLabel({ cats: [{ cat: 'A' }, { cat: 'B' }], merchants: ['C'] })).toBe('A + 2 more')
  })
})
