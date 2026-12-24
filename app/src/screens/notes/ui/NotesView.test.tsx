import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '@/test-utils/renderApp'
import { seedStorage } from '@/test-utils/seedStorage'
import { NotesView } from './NotesView'

beforeEach(async () => {
  localStorage.clear()
  await seedStorage({
    notes: {
      notes: [
        { id: 'a', text: 'Older note', createdAt: 1, pinned: false },
        { id: 'b', text: 'Pinned note', html: '<p><strong>Pinned</strong> note</p>', createdAt: 2, pinned: true },
      ],
    },
  })
})

describe('NotesView', () => {
  it('shows saved notes with the pinned one first', async () => {
    renderApp(<NotesView />)
    const items = await screen.findAllByRole('button', { name: /Edit note/ })
    expect(items).toHaveLength(2)
    const cards = document.querySelectorAll('.note-content')
    expect(cards[1].textContent).toContain('Pinned note')
  })
  it('deletes a note', async () => {
    renderApp(<NotesView />)
    await screen.findAllByRole('button', { name: 'Delete note' })
    await userEvent.click(screen.getAllByRole('button', { name: 'Delete note' })[0])
    await waitFor(() => expect(screen.getAllByRole('button', { name: 'Delete note' })).toHaveLength(1))
  })
  it('pins a note', async () => {
    renderApp(<NotesView />)
    await userEvent.click((await screen.findAllByRole('button', { name: 'Pin note' }))[0])
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Pin note' })).toBeNull())
  })
})
