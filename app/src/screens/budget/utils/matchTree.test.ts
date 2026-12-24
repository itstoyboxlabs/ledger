import { applyData } from '@/shared/utils/applyData'
import { matchTree } from './matchTree'

const t = (merchant: string, cat: string, sub: string, amount: number) => ({ id: merchant + amount, date: '2026-11-02', account: 'a', statement: 's', desc: merchant, merchant, amount, kind: 'expense', cat, sub })

beforeEach(() => {
  applyData({
    accounts: { a: { name: 'A', bank: 'B', type: 'checking', last4: '1' } },
    periods: { s: { account: 'a', start: '2026-11-01', end: '2026-11-30' } },
    subscriptions: [],
    merchants: {},
    transactions: [t('Small', 'Food', 'Eats', 5), t('Big', 'Food', 'Eats', 50), t('Z', 'Food', 'Coffee', 3), t('Rent Co', 'Housing', 'Rent', 900)],
  } as never)
})

describe('matchTree', () => {
  it('lists categories and subcategories alphabetically with the biggest merchants first', () => {
    const tree = matchTree()
    expect(tree.map((c) => c.cat)).toEqual(['Food', 'Housing'])
    expect(tree[0].subs.map((s) => s.sub)).toEqual(['Coffee', 'Eats'])
    expect(tree[0].subs[1].merchants).toEqual(['Big', 'Small'])
  })
})
