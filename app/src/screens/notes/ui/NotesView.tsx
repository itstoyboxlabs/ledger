import { Card } from '@/shared/ui/Card'
import { Button } from '@/shared/ui/primitives/button'
import { NoteCard } from '@/screens/notes/ui/NoteCard'
import { NoteEditor } from '@/screens/notes/ui/NoteEditor'
import { useNotes } from '@/screens/notes/hooks/useNotes'
import { sortNotes } from '@/screens/notes/utils/sortNotes'

// Short notes to yourself. Each one is at most 500 characters, with bold, italic, lists and links.
export function NotesView() {
  const { notes, error, add, update, remove, togglePin } = useNotes()
  if (error && !notes) {
    return (
      <Card className="mt-6 flex items-center justify-between gap-3 p-5 text-[13px]">
        <span className="text-[var(--bad)]">Could not load your notes.</span>
        <Button variant="outline" size="sm" onClick={() => window.location.reload()}>Retry</Button>
      </Card>
    )
  }
  if (!notes) return <Card className="mt-6 p-5 text-[13px] text-[var(--text-muted)]">Loading…</Card>
  return (
    <div className="mt-6 flex max-w-3xl flex-col gap-4">
      <Card className="p-4">
        <NoteEditor submitLabel="Add note" onSave={add} />
      </Card>
      {notes.length === 0 ? (
        <div className="py-6 text-center text-[13px] text-[var(--text-muted)]">No notes yet. Write one above.</div>
      ) : (
        sortNotes(notes).map((n) => <NoteCard key={n.id} note={n} onUpdate={update} onRemove={remove} onTogglePin={togglePin} />)
      )}
    </div>
  )
}
