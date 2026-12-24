import { useState } from 'react'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Pin, Pencil, X } from 'lucide-react'
import { Button } from '@/shared/ui/primitives/button'
import { Card } from '@/shared/ui/Card'
import { NoteEditor } from '@/screens/notes/ui/NoteEditor'
import { cn } from '@/shared/utils/cn'
import type { Note } from '@/shared/types/Note'

type NoteCardProps = {
  note: Note
  onUpdate: (id: string, text: string, html: string) => void
  onRemove: (id: string) => void
  onTogglePin: (id: string) => void
}

const when = (t: number) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

// One saved note. The text is read back through the editor's own rules, so only plain formatting shows.
export function NoteCard({ note, onUpdate, onRemove, onTogglePin }: NoteCardProps) {
  const [editing, setEditing] = useState(false)
  const view = useEditor({
    editable: false,
    extensions: [StarterKit.configure({ heading: false, blockquote: false, codeBlock: false, code: false, horizontalRule: false, strike: false, underline: false, link: { openOnClick: true } })],
    content: note.html ?? `<p>${note.text.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c] as string)}</p>`,
    editorProps: { attributes: { class: 'note-content text-[13px]' } },
  }, [note.html, note.text])
  if (editing) {
    return (
      <Card className="p-4">
        <NoteEditor
          initialHtml={note.html ?? view?.getHTML() ?? ''}
          submitLabel="Save"
          onSave={(text, html) => {
            onUpdate(note.id, text, html)
            setEditing(false)
          }}
          onCancel={() => setEditing(false)}
        />
      </Card>
    )
  }
  return (
    <Card className="group p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <EditorContent editor={view} />
          <div className="mt-2 text-[11px] text-[var(--text-muted)]">{when(note.createdAt)}</div>
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          <Button variant="ghost" size="icon-xs" aria-label={note.pinned ? 'Unpin note' : 'Pin note'} aria-pressed={note.pinned} onClick={() => onTogglePin(note.id)} className={cn('text-[var(--text-muted)] hover:text-white', note.pinned && 'text-white')}>
            <Pin className="size-3.5" />
          </Button>
          <Button variant="ghost" size="icon-xs" aria-label="Edit note" onClick={() => setEditing(true)} className="text-[var(--text-muted)] hover:text-white">
            <Pencil className="size-3.5" />
          </Button>
          <Button variant="ghost" size="icon-xs" aria-label="Delete note" onClick={() => onRemove(note.id)} className="text-[var(--text-muted)] hover:text-[var(--bad)]">
            <X className="size-3.5" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
