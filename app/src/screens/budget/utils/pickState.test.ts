import { pickState } from './pickState'

const tree = [{ cat: 'F', subs: [{ sub: 'S', merchants: ['M', 'N'] }, { sub: 'T', merchants: ['O'] }] }]

describe('pickState', () => {
  it('is off when nothing is picked', () => {
    expect(pickState({ cats: [], merchants: [] }, { cat: 'F' }, tree)).toBe('off')
  })
  it('is on below a ticked category', () => {
    const p = { cats: [{ cat: 'F' }], merchants: [] }
    expect(pickState(p, { cat: 'F', sub: 'S' }, tree)).toBe('on')
    expect(pickState(p, { cat: 'F', sub: 'S', merchant: 'M' }, tree)).toBe('on')
  })
  it('is on below a ticked subcategory and partly on above it', () => {
    const p = { cats: [{ cat: 'F', sub: 'S' }], merchants: [] }
    expect(pickState(p, { cat: 'F', sub: 'S', merchant: 'N' }, tree)).toBe('on')
    expect(pickState(p, { cat: 'F', sub: 'T', merchant: 'O' }, tree)).toBe('off')
    expect(pickState(p, { cat: 'F' }, tree)).toBe('some')
  })
  it('is partly on above a ticked merchant', () => {
    const p = { cats: [], merchants: ['O'] }
    expect(pickState(p, { cat: 'F', sub: 'T' }, tree)).toBe('some')
    expect(pickState(p, { cat: 'F' }, tree)).toBe('some')
    expect(pickState(p, { cat: 'F', sub: 'T', merchant: 'O' }, tree)).toBe('on')
  })
})
