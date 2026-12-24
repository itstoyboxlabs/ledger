import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { applyData } from '@/shared/utils/applyData'
import { CountsTowardPicker } from './CountsTowardPicker'
import type { BudgetRow } from '@/shared/types/BudgetRow'

const t = (merchant: string, cat: string, sub: string, amount: number, date = '2026-11-02') => ({ id: merchant + amount + date, date, account: 'a', statement: 's', desc: merchant, merchant, amount, kind: 'expense', cat, sub })

beforeEach(() => {
  applyData({
    accounts: { a: { name: 'A', bank: 'B', type: 'checking', last4: '1' } },
    periods: { s: { account: 'a', start: '2026-11-01', end: '2026-11-30' } },
    subscriptions: [],
    merchants: {},
    transactions: [t('Uber Eats', 'Food', 'Uber Eats', 40), t('Cava', 'Food', 'Restaurants', 25), t('Rent Co', 'Housing', 'Rent', 900)],
  } as never)
})

const row = (match?: BudgetRow['match']): BudgetRow => ({ id: 'r1', name: 'Eating out', amount: 100, type: 'simple', source: 'manual', ...(match !== undefined ? { match } : {}) })

describe('CountsTowardPicker', () => {
  it('ticks a subcategory and saves it as the match', async () => {
    const onChange = vi.fn()
    render(<CountsTowardPicker row={row()} onChange={onChange} />)
    await userEvent.click(screen.getByRole('button', { name: 'Expand Food' }))
    await userEvent.click(screen.getByRole('checkbox', { name: 'Uber Eats' }))
    expect(onChange).toHaveBeenCalledWith({ match: { cats: [{ cat: 'Food', sub: 'Uber Eats' }] } })
  })
  it('shows what an existing match covers and what it counted', async () => {
    render(<CountsTowardPicker row={row({ cats: [{ cat: 'Food' }] })} onChange={() => {}} />)
    expect(screen.getByRole('checkbox', { name: 'Food' })).toBeChecked()
    expect(screen.getByText(/Nov \$65/)).toBeInTheDocument()
  })
  it('warns when nothing counts', () => {
    render(<CountsTowardPicker row={row(null)} onChange={() => {}} />)
    expect(screen.getByText(/Nothing counts toward this row yet/)).toBeInTheDocument()
  })
  it('goes back to automatic', async () => {
    const onChange = vi.fn()
    render(<CountsTowardPicker row={row({ merchants: ['Cava'] })} onChange={onChange} />)
    await userEvent.click(screen.getByRole('button', { name: 'Back to automatic' }))
    expect(onChange).toHaveBeenCalledWith({ match: undefined })
  })
  it('finds a merchant by search', async () => {
    render(<CountsTowardPicker row={row()} onChange={() => {}} />)
    await userEvent.type(screen.getByLabelText('Find a category or merchant'), 'cava')
    expect(screen.getByRole('checkbox', { name: 'Cava' })).toBeInTheDocument()
    expect(screen.queryByRole('checkbox', { name: 'Housing' })).toBeNull()
  })
})
