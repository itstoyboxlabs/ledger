import { pickToMatch } from './pickToMatch'

describe('pickToMatch', () => {
  it('is null when nothing is picked', () => {
    expect(pickToMatch({ cats: [], merchants: [] })).toBeNull()
  })
  it('keeps only what was picked', () => {
    expect(pickToMatch({ cats: [], merchants: ['A'] })).toEqual({ merchants: ['A'] })
    expect(pickToMatch({ cats: [{ cat: 'F' }], merchants: [] })).toEqual({ cats: [{ cat: 'F' }] })
    expect(pickToMatch({ cats: [{ cat: 'F' }], merchants: ['A'] })).toEqual({ merchants: ['A'], cats: [{ cat: 'F' }] })
  })
})
