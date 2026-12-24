import { useState } from 'react'
import { EditorContent, useEditor, useEditorState } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import CharacterCount from '@tiptap/extension-character-count'
import { Bold, Italic, Link2, List, ListOrdered } from 'lucide-react'
import { Button } from '@/shared/ui/primitives/button'
import { Input } from '@/shared/ui/primitives/input'
import { NOTE_MAX_CHARS } from '@/screens/notes/constants/NOTE_MAX_CHARS'
import { cn } from '@/shared/utils/cn'

type NoteEditorProps = {
  initialHtml?: string
  submitLabel: string
  onSave: (text: string, html: string) => void
  onCancel?: () => void
}

// The box a note is written in: bold, italic, lists and links, and a counter that stops at the limit.
export function NoteEditor({ initialHtml = '', submitLabel, onSave, onCancel }: NoteEditorProps) {
  const [linkOpen, setLinkOpen] = useState(false)
  const [href, setHref] = useState('')
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: false, blockquote: false, codeBlock: false, code: false, horizontalRule: false, strike: false, underline: false, link: { openOnClick: false, autolink: true } }),
      CharacterCount.configure({ limit: NOTE_MAX_CHARS }),
    ],
    content: initialHtml,
    editorProps: { attributes: { 'aria-label': 'Note', class: 'note-content min-h-[84px] rounded-lg bg-[var(--surface-1)] px-3 py-2 text-[13px] outline-none ring-1 ring-[var(--ring)] focus-visible:ring-2' } },
  })
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      chars: e?.storage.characterCount.characters() ?? 0,
      bold: !!e?.isActive('bold'),
      italic: !!e?.isActive('italic'),
      bullet: !!e?.isActive('bulletList'),
      ordered: !!e?.isActive('orderedList'),
      link: !!e?.isActive('link'),
    }),
  })
  if (!editor) return null
  const tool = (label: string, active: boolean, run: () => void, icon: React.ReactNode) => (
    <Button type="button" variant="ghost" size="icon-xs" aria-label={label} aria-pressed={active} onClick={run} className={cn('text-[var(--text-secondary)] hover:text-white', active && 'bg-[var(--surface-2)] text-white')}>
      {icon}
    </Button>
  )
  const applyLink = () => {
    const url = href.trim()
    if (url) editor.chain().focus().extendMarkRange('link').setLink({ href: /^[a-z]+:/i.test(url) ? url : `https://${url}` }).run()
    else editor.chain().focus().extendMarkRange('link').unsetLink().run()
    setLinkOpen(false)
    setHref('')
  }
  const empty = editor.getText().trim() === ''
  return (
    <div>
      <div className="mb-2 flex items-center gap-1">
        {tool('Bold', state.bold, () => editor.chain().focus().toggleBold().run(), <Bold className="size-3.5" />)}
        {tool('Italic', state.italic, () => editor.chain().focus().toggleItalic().run(), <Italic className="size-3.5" />)}
        {tool('Bulleted list', state.bullet, () => editor.chain().focus().toggleBulletList().run(), <List className="size-3.5" />)}
        {tool('Numbered list', state.ordered, () => editor.chain().focus().toggleOrderedList().run(), <ListOrdered className="size-3.5" />)}
        {tool('Link', state.link, () => setLinkOpen((o) => !o), <Link2 className="size-3.5" />)}
      </div>
      {linkOpen && (
        <div className="mb-2 flex gap-2">
          <Input autoFocus placeholder="Web address" aria-label="Web address" value={href} onChange={(e) => setHref(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && applyLink()} />
          <Button type="button" variant="outline" size="sm" onClick={applyLink}>Set link</Button>
        </div>
      )}
      <EditorContent editor={editor} />
      <div className="mt-2 flex items-center justify-between gap-2">
        <span className={cn('text-[12px] tnum', state.chars >= NOTE_MAX_CHARS ? 'text-[var(--bad)]' : 'text-[var(--text-muted)]')}>
          {state.chars} / {NOTE_MAX_CHARS}
        </span>
        <div className="flex gap-2">
          {onCancel && <Button variant="outline" size="sm" onClick={onCancel}>Cancel</Button>}
          <Button
            size="sm"
            disabled={empty}
            onClick={() => {
              onSave(editor.getText().trim(), editor.getHTML())
              if (!onCancel) editor.commands.clearContent()
            }}
          >
            {submitLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
