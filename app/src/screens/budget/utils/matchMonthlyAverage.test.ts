import { applyData } from '@/shared/utils/applyData'
import { matchMonthlyAverage } from './matchMonthlyAverage'

const t = (id: string, date: string, amount: number) => ({ id, date, account: 'a', statement: 's', desc: 'x', merchant: 'Cava', amount, kind: 'expense', cat: 'Food', sub: 'Eats' })

beforeEach(() => {
  applyData({
    accounts: { a: { name: 'A', bank: 'B', type: 'checking', last4: '1' } },
    periods: { s: { account: 'a', start: '2026-08-01', end: '2026-11-30' } },
    subscriptions: [],
    merchants: {},
    transactions: [t('1', '2026-09-10', 100), t('2', '2026-10-10', 200), t('3', '2026-11-10', 300)],
  } as never)
})

describe('matchMonthlyAverage', () => {
  it('averages the last full months', () => {
    expect(matchMonthlyAverage({ merchants: ['Cava'] })).toBe(200)
  })
  it('is 0 for no match', () => {
    expect(matchMonthlyAverage(null)).toBe(0)
  })
})
