import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AssignMenu } from './AssignMenu'
import type { BudgetRow } from '@/shared/types/BudgetRow'

const rows: BudgetRow[] = [
  { id: 'a', name: 'Unexpected', amount: 150, type: 'simple', source: 'manual' },
  { id: 'b', name: 'Netflix', amount: 10, type: 'simple', source: 'subscription' },
]

describe('AssignMenu', () => {
  it('sends a line to an existing row', async () => {
    const onChoose = vi.fn()
    render(<AssignMenu rows={rows} what="Exxon" onChoose={onChoose} />)
    await userEvent.click(screen.getByRole('button', { name: 'Assign Exxon' }))
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Unexpected' }))
    expect(onChoose).toHaveBeenCalledWith({ rowId: 'a' })
  })
  it('lists subscriptions too', async () => {
    const onChoose = vi.fn()
    render(<AssignMenu rows={rows} what="Exxon" onChoose={onChoose} />)
    await userEvent.click(screen.getByRole('button', { name: 'Assign Exxon' }))
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Netflix' }))
    expect(onChoose).toHaveBeenCalledWith({ rowId: 'b' })
  })
  it('starts a new expense or subscription', async () => {
    const onChoose = vi.fn()
    render(<AssignMenu rows={rows} what="Exxon" onChoose={onChoose} />)
    await userEvent.click(screen.getByRole('button', { name: 'Assign Exxon' }))
    await userEvent.click(await screen.findByRole('menuitem', { name: /New subscription/ }))
    expect(onChoose).toHaveBeenCalledWith({ newRow: 'subscription' })
  })
})
