import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NoteCard } from './NoteCard'
import type { Note } from '@/shared/types/Note'

const note: Note = { id: 'a', text: 'Call Dana', html: '<p>Call <strong>Dana</strong></p>', createdAt: 0, pinned: false }
const setup = (over: Partial<Note> = {}) => {
  const fns = { onUpdate: vi.fn(), onRemove: vi.fn(), onTogglePin: vi.fn() }
  render(<NoteCard note={{ ...note, ...over }} {...fns} />)
  return fns
}

describe('NoteCard', () => {
  it('shows the formatted note', () => {
    setup()
    expect(document.querySelector('.note-content strong')?.textContent).toBe('Dana')
  })
  it('shows an old plain note as text', () => {
    setup({ html: undefined, text: 'Plain <b>text</b>' })
    expect(document.querySelector('.note-content')?.textContent).toBe('Plain <b>text</b>')
  })
  it('pins and deletes', async () => {
    const { onTogglePin, onRemove } = setup()
    await userEvent.click(screen.getByRole('button', { name: 'Pin note' }))
    await userEvent.click(screen.getByRole('button', { name: 'Delete note' }))
    expect(onTogglePin).toHaveBeenCalledWith('a')
    expect(onRemove).toHaveBeenCalledWith('a')
  })
  it('edits and saves', async () => {
    const { onUpdate } = setup()
    await userEvent.click(screen.getByRole('button', { name: 'Edit note' }))
    act(() => {
      ;(screen.getByLabelText('Note') as HTMLElement & { editor: { commands: { insertContent: (t: string) => void } } }).editor.commands.insertContent(' now')
    })
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(onUpdate).toHaveBeenCalledWith('a', expect.stringContaining('now'), expect.stringContaining('now'))
  })
})
