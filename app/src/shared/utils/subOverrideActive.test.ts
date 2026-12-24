import { subOverrideActive } from './subOverrideActive'

describe('subOverrideActive', () => {
  const row = { override: { amount: 200, after: '2026-11-22' } }
  it('is off when nothing was typed', () => {
    expect(subOverrideActive({}, { lastSeen: '2026-11-22' })).toBe(false)
  })
  it('stays on while no newer charge has shown up', () => {
    expect(subOverrideActive(row, { lastSeen: '2026-11-22' })).toBe(true)
    expect(subOverrideActive(row, { lastSeen: '2026-11-14' })).toBe(true)
  })
  it('turns off once a newer charge shows up', () => {
    expect(subOverrideActive(row, { lastSeen: '2026-12-14' })).toBe(false)
  })
  it('stays on for a subscription the statements do not list', () => {
    expect(subOverrideActive(row, undefined)).toBe(true)
  })
})
