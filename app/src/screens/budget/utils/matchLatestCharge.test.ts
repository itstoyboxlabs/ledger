import { applyData } from '@/shared/utils/applyData'
import { matchLatestCharge } from './matchLatestCharge'

const t = (id: string, merchant: string, date: string, amount: number) => ({ id, date, account: 'a', statement: 's', desc: merchant, merchant, amount, kind: 'expense', cat: 'Subs', sub: 'Streaming' })

beforeEach(() => {
  applyData({
    accounts: { a: { name: 'A', bank: 'B', type: 'checking', last4: '1' } },
    periods: { s: { account: 'a', start: '2026-08-01', end: '2026-11-30' } },
    subscriptions: [],
    merchants: {},
    transactions: [t('1', 'Prime', '2026-08-13', 9.99), t('2', 'Prime', '2026-11-13', 7.99), t('3', 'Netflix', '2026-11-06', 9.84)],
  } as never)
})

describe('matchLatestCharge', () => {
  it('uses the newest charge of a merchant', () => {
    expect(matchLatestCharge({ merchants: ['Prime'] })).toBe(7.99)
  })
  it('adds the newest charge of each merchant a category covers', () => {
    expect(matchLatestCharge({ cats: [{ cat: 'Subs' }] })).toBe(17.83)
  })
  it('is 0 for no match', () => {
    expect(matchLatestCharge(null)).toBe(0)
  })
})
