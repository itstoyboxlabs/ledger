import { applyData } from '@/shared/utils/applyData'
import { matchUsualAmount } from './matchUsualAmount'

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

describe('matchUsualAmount', () => {
  it('is the latest charge for a subscription', () => {
    expect(matchUsualAmount({ merchants: ['Cava'] }, 'subscription')).toBe(300)
  })
  it('is a usual month for other spending', () => {
    expect(matchUsualAmount({ merchants: ['Cava'] }, 'manual')).toBe(200)
  })
})
