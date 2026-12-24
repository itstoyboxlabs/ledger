import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '@/test-utils/renderApp'
import { seedStorage } from '@/test-utils/seedStorage'
import { getNotes } from '@/shared/utils/getNotes'
import { useNotes } from './useNotes'

function Probe() {
  const { notes, add, remove, update, togglePin } = useNotes()
  if (!notes) return <span>loading</span>
  return (
    <div>
      <span>count {notes.length}</span>
      <button onClick={() => add('new', '<p>new</p>')}>add</button>
      <button onClick={() => notes[0] && remove(notes[0].id)}>remove</button>
      <button onClick={() => notes[0] && update(notes[0].id, 'changed', '<p>changed</p>')}>update</button>
      <button onClick={() => notes[0] && togglePin(notes[0].id)}>pin</button>
    </div>
  )
}

beforeEach(async () => {
  localStorage.clear()
  await seedStorage({ notes: { notes: [{ id: 'a', text: 'one', createdAt: 1, pinned: false }] } })
})

describe('useNotes', () => {
  it('loads, adds and saves', async () => {
    renderApp(<Probe />)
    expect(await screen.findByText('count 1')).toBeInTheDocument()
    await userEvent.click(screen.getByText('add'))
    expect(await screen.findByText('count 2')).toBeInTheDocument()
    await waitFor(async () => expect((await getNotes()).notes).toHaveLength(2))
  })
  it('removes, updates and pins', async () => {
    renderApp(<Probe />)
    await screen.findByText('count 1')
    await userEvent.click(screen.getByText('update'))
    await userEvent.click(screen.getByText('pin'))
    await waitFor(async () => expect((await getNotes()).notes[0]).toMatchObject({ text: 'changed', pinned: true }))
    await userEvent.click(screen.getByText('remove'))
    await waitFor(async () => expect((await getNotes()).notes).toHaveLength(0))
  })
})
