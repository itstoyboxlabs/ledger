import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { applyData } from '@/shared/utils/applyData'
import { SubAmountEditor } from './SubAmountEditor'
import type { BudgetRow } from '@/shared/types/BudgetRow'

beforeEach(() => {
  applyData({
    accounts: { a: { name: 'A', bank: 'B', type: 'checking', last4: '1' } },
    periods: { s: { account: 'a', start: '2026-10-01', end: '2026-12-11' } },
    subscriptions: [{ name: 'Claude', account: 'a', cadence: 'monthly', amount: 109, lastSeen: '2026-11-22' }],
    merchants: {},
    transactions: [],
  } as never)
})

const row = (override?: BudgetRow['override']): BudgetRow => ({ id: 'c', name: 'Claude', amount: 0, type: 'simple', source: 'subscription', ...(override ? { override } : {}) })

describe('SubAmountEditor', () => {
  it('shows the automatic amount and says it updates by itself', () => {
    render(<SubAmountEditor row={row()} onChange={() => {}} />)
    expect(screen.getByText('$109')).toBeInTheDocument()
    expect(screen.getByText(/updates by itself once the new charge is on a statement/)).toBeInTheDocument()
  })
  it('switching to your own amount saves it with the latest charge date', async () => {
    const onChange = vi.fn()
    render(<SubAmountEditor row={row()} onChange={onChange} />)
    await userEvent.click(screen.getByRole('tab', { name: 'My own amount' }))
    expect(onChange).toHaveBeenCalledWith({ override: { amount: 109, after: '2026-11-22' } })
  })
  it('shows your amount while it holds and lets you go back to automatic', async () => {
    const onChange = vi.fn()
    render(<SubAmountEditor row={row({ amount: 200, after: '2026-11-22' })} onChange={onChange} />)
    expect(screen.getByLabelText('Your amount a month')).toHaveValue(200)
    await userEvent.click(screen.getByRole('tab', { name: 'Automatic' }))
    expect(onChange).toHaveBeenCalledWith({ override: undefined })
  })
  it('is automatic again once a newer charge is on a statement', () => {
    render(<SubAmountEditor row={row({ amount: 200, after: '2026-10-01' })} onChange={() => {}} />)
    expect(screen.queryByLabelText('Your amount a month')).toBeNull()
  })
})
