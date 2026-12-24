import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NoteEditor } from './NoteEditor'

// jsdom cannot type into a rich text box, so the text goes in through the editor itself
const write = (text: string) =>
  act(() => {
    ;(screen.getByLabelText('Note') as HTMLElement & { editor: { commands: { insertContent: (t: string) => void } } }).editor.commands.insertContent(text)
  })

describe('NoteEditor', () => {
  it('keeps the save button off until there is text', async () => {
    render(<NoteEditor submitLabel="Add note" onSave={() => {}} />)
    expect(screen.getByRole('button', { name: 'Add note' })).toBeDisabled()
    await write('hi')
    expect(screen.getByRole('button', { name: 'Add note' })).toBeEnabled()
  })
  it('counts characters and saves the text and the formatted version', async () => {
    const onSave = vi.fn()
    render(<NoteEditor submitLabel="Add note" onSave={onSave} />)
    await write('hello')
    expect(screen.getByText('5 / 500')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Add note' }))
    expect(onSave).toHaveBeenCalledWith('hello', '<p>hello</p>')
  })
  it('stops at 500 characters', async () => {
    render(<NoteEditor submitLabel="Add note" onSave={() => {}} />)
    await write('x'.repeat(500))
    await write('more')
    expect(screen.getByText('500 / 500')).toBeInTheDocument()
  })
  it('has Cancel only when editing an existing note', () => {
    const { rerender } = render(<NoteEditor submitLabel="Add note" onSave={() => {}} />)
    expect(screen.queryByRole('button', { name: 'Cancel' })).toBeNull()
    rerender(<NoteEditor submitLabel="Save" onSave={() => {}} onCancel={() => {}} />)
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument()
  })
})
